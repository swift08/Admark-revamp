import { useEffect, useMemo, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  Field,
  ghostBtnClass,
  inputClass,
  panelClass,
} from "@/components/cms/fields";
import {
  loadPerformanceReports,
  MAX_PERFORMANCE_REPORTS,
  savePerformanceReports,
  type LeadSourceReport,
  type PerformanceReport,
  type SearchQueryReport,
} from "@/cms/performance";

const numberFields = [
  { key: "searchClicks", label: "Search clicks" },
  { key: "searchImpressions", label: "Search impressions" },
  { key: "searchCtr", label: "Search CTR (%)" },
  { key: "averagePosition", label: "Average search position" },
  { key: "indexedPages", label: "Indexed pages" },
  { key: "sessions", label: "All sessions" },
  { key: "organicSessions", label: "Organic sessions" },
  { key: "paidSpend", label: "Paid ad spend (₹)" },
  { key: "paidLeads", label: "Paid leads" },
  { key: "qualifiedPaidLeads", label: "Qualified paid leads" },
  { key: "whatsappHandoffs", label: "WhatsApp handoffs" },
  { key: "phoneClicks", label: "Phone clicks" },
  { key: "emailClicks", label: "Email clicks" },
  { key: "formSubmissions", label: "Form submissions" },
  { key: "qualifiedLeads", label: "Qualified leads" },
] as const;

type NumericReportKey = (typeof numberFields)[number]["key"];

function currentMonth() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function blankReport(period = currentMonth()): PerformanceReport {
  return {
    period,
    searchClicks: 0,
    searchImpressions: 0,
    searchCtr: 0,
    averagePosition: 0,
    indexedPages: 0,
    sessions: 0,
    organicSessions: 0,
    paidSpend: 0,
    paidLeads: 0,
    qualifiedPaidLeads: 0,
    whatsappHandoffs: 0,
    phoneClicks: 0,
    emailClicks: 0,
    formSubmissions: 0,
    qualifiedLeads: 0,
    leadSources: [],
    searchQueries: [],
  };
}

function displayNumber(value: number, decimals = 0) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(value);
}

function changeText(current?: number, previous?: number, decimals = 0) {
  if (current === undefined || previous === undefined) return "No previous month";
  const difference = current - previous;
  const sign = difference > 0 ? "+" : "";
  return `${sign}${displayNumber(difference, decimals)} vs previous month`;
}

function MetricCard({
  label,
  value,
  change,
}: {
  label: string;
  value?: number;
  change?: string;
}) {
  return (
    <div className="rounded-[12px] border border-[var(--cms-line-soft)] bg-white p-3.5">
      <p className="text-[12px] text-[var(--cms-muted)]">{label}</p>
      <p className="mt-1 text-[24px] font-semibold tracking-[-0.03em] text-[var(--cms-ink)]">
        {value === undefined ? "—" : displayNumber(value, label.includes("CTR") || label.includes("position") ? 2 : 0)}
      </p>
      {change ? <p className="mt-1 text-[11px] text-[var(--cms-faint)]">{change}</p> : null}
    </div>
  );
}

export function PerformanceDashboard() {
  const [reports, setReports] = useState<PerformanceReport[]>([]);
  const [form, setForm] = useState<PerformanceReport>(() => blankReport());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadPerformanceReports()
      .then((loaded) => {
        if (cancelled) return;
        setReports(loaded);
        if (loaded.length > 0) setForm(loaded[loaded.length - 1]!);
      })
      .catch((reason) => {
        if (!cancelled) setError(reason instanceof Error ? reason.message : "Could not load reports.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const latest = reports[reports.length - 1];
  const previous = reports.length > 1 ? reports[reports.length - 2] : undefined;
  const savedActionCount = latest
    ? latest.whatsappHandoffs + latest.phoneClicks + latest.emailClicks + latest.formSubmissions
    : undefined;
  const previousActionCount = previous
    ? previous.whatsappHandoffs + previous.phoneClicks + previous.emailClicks + previous.formSubmissions
    : undefined;
  const paidCostPerQualifiedLead = latest && latest.qualifiedPaidLeads > 0
    ? latest.paidSpend / latest.qualifiedPaidLeads
    : undefined;
  const previousPaidCostPerQualifiedLead = previous && previous.qualifiedPaidLeads > 0
    ? previous.paidSpend / previous.qualifiedPaidLeads
    : undefined;
  const periodReports = useMemo(() => [...reports].reverse(), [reports]);

  function changePeriod(period: string) {
    const existing = reports.find((report) => report.period === period);
    setForm(existing ?? blankReport(period));
    setError(null);
    setMessage(null);
  }

  function updateNumber(key: NumericReportKey, value: string) {
    const parsed = value === "" ? 0 : Number(value);
    setForm((current) => ({ ...current, [key]: Number.isFinite(parsed) ? parsed : 0 }));
    setMessage(null);
  }

  function updateLeadSource(index: number, patch: Partial<LeadSourceReport>) {
    setForm((current) => ({
      ...current,
      leadSources: current.leadSources.map((source, sourceIndex) =>
        sourceIndex === index ? { ...source, ...patch } : source,
      ),
    }));
    setMessage(null);
  }

  function updateSearchQuery(index: number, patch: Partial<SearchQueryReport>) {
    setForm((current) => ({
      ...current,
      searchQueries: current.searchQueries.map((query, queryIndex) =>
        queryIndex === index ? { ...query, ...patch } : query,
      ),
    }));
    setMessage(null);
  }

  async function save() {
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(form.period)) {
        throw new Error("Choose a valid report month.");
      }
      const values = numberFields.map(({ key }) => form[key]);
      if (values.some((value) => !Number.isFinite(value) || value < 0)) {
        throw new Error("Metrics must be zero or greater.");
      }
      if (form.searchCtr > 100) throw new Error("Search CTR must be between 0 and 100%.");
      if (form.qualifiedPaidLeads > form.paidLeads) {
        throw new Error("Qualified paid leads cannot exceed paid leads.");
      }
      if (
        form.leadSources.some(
          (source) =>
            !source.source.trim() ||
            source.leads < 0 ||
            source.qualified < 0 ||
            source.qualified > source.leads,
        )
      ) {
        throw new Error("Each lead source needs a name, and qualified leads cannot exceed total leads.");
      }
      if (
        form.searchQueries.length > 20 ||
        form.searchQueries.some(
          (query) => !query.query.trim() || query.clicks < 0 || query.averagePosition < 0,
        )
      ) {
        throw new Error("Search query rows need a query and non-negative metrics (up to 20 rows).");
      }

      const next = [
        ...reports.filter((report) => report.period !== form.period),
        {
          ...form,
          leadSources: form.leadSources
            .filter((source) => source.source.trim())
            .map((source) => ({
              ...source,
              source: source.source.trim(),
              medium: source.medium.trim(),
              campaign: source.campaign.trim(),
            })),
          searchQueries: form.searchQueries
            .filter((query) => query.query.trim())
            .map((query) => ({ ...query, query: query.query.trim(), page: query.page.trim() })),
        },
      ]
        .sort((a, b) => a.period.localeCompare(b.period))
        .slice(-MAX_PERFORMANCE_REPORTS);
      await savePerformanceReports(next);
      setReports(next);
      setForm(next.find((report) => report.period === form.period) ?? form);
      setMessage(`Saved ${form.period}.`);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save this report.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section id="performance-dashboard" className={panelClass} aria-labelledby="performance-title">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 id="performance-title" className="text-[18px] font-semibold text-[var(--cms-ink)]">
            KPI dashboard
          </h2>
          <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-[var(--cms-muted)]">
            Monthly totals entered from GA4 and Search Console. These reports stay private to the CMS team;
            they do not appear on the public website and do not sync automatically.
          </p>
        </div>
        <label className="min-w-[150px] text-[12px] font-medium text-[var(--cms-muted)]">
          Report month
          <input
            type="month"
            value={form.period}
            onChange={(event) => changePeriod(event.target.value)}
            className={`${inputClass} mt-1`}
          />
        </label>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg bg-[#fff0ee] px-3 py-2 text-[13px] text-[var(--cms-danger)]">
          {error}
        </p>
      ) : null}
      {message ? <p className="text-[13px] font-medium text-[var(--cms-blue)]">{message}</p> : null}

      {loading ? (
        <p className="text-[13px] text-[var(--cms-muted)]">Loading reports…</p>
      ) : (
        <>
          <div>
            <p className="mb-2 text-[13px] font-semibold text-[var(--cms-ink)]">
              Latest saved month{latest ? ` · ${latest.period}` : ""}
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              <MetricCard
                label="Search clicks"
                value={latest?.searchClicks}
                change={latest ? changeText(latest.searchClicks, previous?.searchClicks) : undefined}
              />
              <MetricCard
                label="Search impressions"
                value={latest?.searchImpressions}
                change={latest ? changeText(latest.searchImpressions, previous?.searchImpressions) : undefined}
              />
              <MetricCard
                label="Search CTR (%)"
                value={latest?.searchCtr}
                change={latest ? changeText(latest.searchCtr, previous?.searchCtr, 2) : undefined}
              />
              <MetricCard
                label="Organic sessions"
                value={latest?.organicSessions}
                change={latest ? changeText(latest.organicSessions, previous?.organicSessions) : undefined}
              />
              <MetricCard
                label="Contact actions"
                value={savedActionCount}
                change={latest ? changeText(savedActionCount, previousActionCount) : undefined}
              />
              <MetricCard
                label="Qualified leads"
                value={latest?.qualifiedLeads}
                change={latest ? changeText(latest.qualifiedLeads, previous?.qualifiedLeads) : undefined}
              />
              <MetricCard
                label="Paid leads"
                value={latest?.paidLeads}
                change={latest ? changeText(latest.paidLeads, previous?.paidLeads) : undefined}
              />
              <MetricCard
                label="Paid spend (₹)"
                value={latest?.paidSpend}
                change={latest ? changeText(latest.paidSpend, previous?.paidSpend) : undefined}
              />
              <MetricCard
                label="Cost per qualified paid lead (₹)"
                value={paidCostPerQualifiedLead}
                change={
                  paidCostPerQualifiedLead === undefined
                    ? undefined
                    : changeText(paidCostPerQualifiedLead, previousPaidCostPerQualifiedLead, 2)
                }
              />
            </div>
            {latest ? (
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--cms-faint)]">
                Contact actions add WhatsApp handoffs, phone clicks, email clicks, and form submissions; one person
                may trigger more than one action. Average search position: {displayNumber(latest.averagePosition, 2)}.
                Indexed pages: {displayNumber(latest.indexedPages)}. All sessions: {displayNumber(latest.sessions)}.
              </p>
            ) : (
              <p className="mt-2 text-[12px] text-[var(--cms-faint)]">
                Add your first monthly report below to start the comparison.
              </p>
            )}
            {latest?.leadSources.length ? (
              <div className="mt-3 overflow-x-auto rounded-[10px] border border-[var(--cms-line-soft)]">
                <table className="w-full min-w-[430px] text-left text-[12px]">
                  <thead className="bg-[var(--cms-bg)] text-[var(--cms-muted)]">
                    <tr>
                      <th className="px-3 py-2 font-medium">Source / medium / campaign</th>
                      <th className="px-3 py-2 font-medium">Leads</th>
                      <th className="px-3 py-2 font-medium">Qualified</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latest.leadSources.map((source, index) => (
                      <tr key={`${source.source}-${source.medium}-${index}`} className="border-t border-[var(--cms-line-soft)]">
                        <td className="px-3 py-2 text-[var(--cms-ink)]">
                          {source.source}{source.medium ? ` / ${source.medium}` : ""}{source.campaign ? ` / ${source.campaign}` : ""}
                        </td>
                        <td className="px-3 py-2 text-[var(--cms-ink)]">{displayNumber(source.leads)}</td>
                        <td className="px-3 py-2 text-[var(--cms-ink)]">{displayNumber(source.qualified)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            {latest?.searchQueries.length ? (
              <div className="mt-3 overflow-x-auto rounded-[10px] border border-[var(--cms-line-soft)]">
                <table className="w-full min-w-[520px] text-left text-[12px]">
                  <thead className="bg-[var(--cms-bg)] text-[var(--cms-muted)]">
                    <tr>
                      <th className="px-3 py-2 font-medium">Search query</th>
                      <th className="px-3 py-2 font-medium">Landing page</th>
                      <th className="px-3 py-2 font-medium">Clicks</th>
                      <th className="px-3 py-2 font-medium">Avg. position</th>
                    </tr>
                  </thead>
                  <tbody>
                    {latest.searchQueries.map((query, index) => (
                      <tr key={`${query.query}-${index}`} className="border-t border-[var(--cms-line-soft)]">
                        <td className="px-3 py-2 text-[var(--cms-ink)]">{query.query}</td>
                        <td className="max-w-[180px] truncate px-3 py-2 text-[var(--cms-muted)]">{query.page || "—"}</td>
                        <td className="px-3 py-2 text-[var(--cms-ink)]">{displayNumber(query.clicks)}</td>
                        <td className="px-3 py-2 text-[var(--cms-ink)]">{displayNumber(query.averagePosition, 2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
          </div>

          <div className="border-t border-[var(--cms-line-soft)] pt-3">
            <p className="mb-2 text-[13px] font-semibold text-[var(--cms-ink)]">
              {reports.some((report) => report.period === form.period) ? "Edit monthly report" : "Add monthly report"}
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {numberFields.map(({ key, label }) => (
                <Field key={key} label={label}>
                  <input
                    type="number"
                    min="0"
                    step={key === "searchCtr" || key === "averagePosition" || key === "paidSpend" ? "0.01" : "1"}
                    className={inputClass}
                    value={form[key]}
                    onChange={(event) => updateNumber(key, event.target.value)}
                  />
                </Field>
              ))}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-[var(--cms-faint)]">
              WhatsApp handoffs count an attempt to open a WhatsApp enquiry; they do not confirm message delivery.
              Paid spend and leads are optional when you run ads. Do not enter client names, email addresses,
              phone numbers, or other personal data here.
            </p>
          </div>

          <div className="border-t border-[var(--cms-line-soft)] pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[13px] font-semibold text-[var(--cms-ink)]">Qualified leads by source</p>
                <p className="text-[11px] text-[var(--cms-faint)]">Aggregate counts only. Example: google · organic · q1-launch.</p>
              </div>
              <button
                type="button"
                disabled={form.leadSources.length >= 20}
                className={ghostBtnClass}
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    leadSources: [...current.leadSources, { source: "", medium: "", campaign: "", leads: 0, qualified: 0 }],
                  }))
                }
              >
                <Plus className="mr-1 size-4" aria-hidden /> Add source
              </button>
            </div>
            {form.leadSources.length > 0 ? (
              <div className="mt-2 space-y-2">
                {form.leadSources.map((source, index) => (
                  <div key={index} className="grid gap-2 rounded-[10px] border border-[var(--cms-line-soft)] p-2 sm:grid-cols-[1fr_1fr_1fr_0.7fr_0.8fr_auto]">
                    <input
                      aria-label={`Source ${index + 1}`}
                      className={inputClass}
                      placeholder="Source"
                      value={source.source}
                      onChange={(event) => updateLeadSource(index, { source: event.target.value })}
                    />
                    <input
                      aria-label={`Medium ${index + 1}`}
                      className={inputClass}
                      placeholder="Medium"
                      value={source.medium}
                      onChange={(event) => updateLeadSource(index, { medium: event.target.value })}
                    />
                    <input
                      aria-label={`Campaign ${index + 1}`}
                      className={inputClass}
                      placeholder="Campaign"
                      value={source.campaign}
                      onChange={(event) => updateLeadSource(index, { campaign: event.target.value })}
                    />
                    <input
                      aria-label={`Leads ${index + 1}`}
                      className={inputClass}
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Leads"
                      value={source.leads}
                      onChange={(event) => updateLeadSource(index, { leads: Math.max(0, Number(event.target.value) || 0) })}
                    />
                    <input
                      aria-label={`Qualified leads ${index + 1}`}
                      className={inputClass}
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Qualified"
                      value={source.qualified}
                      onChange={(event) => updateLeadSource(index, { qualified: Math.max(0, Number(event.target.value) || 0) })}
                    />
                    <button
                      type="button"
                      aria-label={`Remove source ${index + 1}`}
                      className="inline-flex h-10 items-center justify-center rounded-full px-3 text-[var(--cms-danger)] hover:bg-[#fff0ee]"
                      onClick={() =>
                        setForm((current) => ({
                          ...current,
                          leadSources: current.leadSources.filter((_, sourceIndex) => sourceIndex !== index),
                        }))
                      }
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="border-t border-[var(--cms-line-soft)] pt-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-[13px] font-semibold text-[var(--cms-ink)]">Search queries to watch</p>
                <p className="text-[11px] text-[var(--cms-faint)]">Optional top queries from Search Console, with clicks and average position.</p>
              </div>
              <button
                type="button"
                disabled={form.searchQueries.length >= 20}
                className={ghostBtnClass}
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    searchQueries: [...current.searchQueries, { query: "", page: "", clicks: 0, averagePosition: 0 }],
                  }))
                }
              >
                <Plus className="mr-1 size-4" aria-hidden /> Add query
              </button>
            </div>
            {form.searchQueries.length > 0 ? (
              <div className="mt-2 space-y-2">
                {form.searchQueries.map((query, index) => (
                  <div key={index} className="grid gap-2 rounded-[10px] border border-[var(--cms-line-soft)] p-2 sm:grid-cols-[1.2fr_1.2fr_0.6fr_0.7fr_auto]">
                    <input
                      aria-label={`Search query ${index + 1}`}
                      className={inputClass}
                      placeholder="Query"
                      value={query.query}
                      onChange={(event) => updateSearchQuery(index, { query: event.target.value })}
                    />
                    <input
                      aria-label={`Landing page for query ${index + 1}`}
                      className={inputClass}
                      placeholder="Landing page URL"
                      value={query.page}
                      onChange={(event) => updateSearchQuery(index, { page: event.target.value })}
                    />
                    <input
                      aria-label={`Clicks for query ${index + 1}`}
                      className={inputClass}
                      type="number"
                      min="0"
                      step="1"
                      placeholder="Clicks"
                      value={query.clicks}
                      onChange={(event) => updateSearchQuery(index, { clicks: Math.max(0, Number(event.target.value) || 0) })}
                    />
                    <input
                      aria-label={`Average position for query ${index + 1}`}
                      className={inputClass}
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="Position"
                      value={query.averagePosition}
                      onChange={(event) => updateSearchQuery(index, { averagePosition: Math.max(0, Number(event.target.value) || 0) })}
                    />
                    <button
                      type="button"
                      aria-label={`Remove search query ${index + 1}`}
                      className="inline-flex h-10 items-center justify-center rounded-full px-3 text-[var(--cms-danger)] hover:bg-[#fff0ee]"
                      onClick={() =>
                        setForm((current) => ({
                          ...current,
                          searchQueries: current.searchQueries.filter((_, queryIndex) => queryIndex !== index),
                        }))
                      }
                    >
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--cms-line-soft)] pt-3">
            <p className="text-[11px] text-[var(--cms-faint)]">
              {periodReports.length} of {MAX_PERFORMANCE_REPORTS} monthly reports saved
            </p>
            <button
              type="button"
              disabled={saving}
              className="inline-flex h-9 items-center justify-center rounded-full bg-[var(--cms-blue)] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[var(--cms-blue-press)] disabled:opacity-60"
              onClick={() => void save()}
            >
              <Save className="mr-1.5 size-4" aria-hidden /> {saving ? "Saving…" : "Save report"}
            </button>
          </div>
        </>
      )}
    </section>
  );
}
