import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PerformanceDashboard } from "@/components/cms/PerformanceDashboard";
import { isFirebaseConfigured } from "@/cms/firebase";
import {
  discardCmsDrafts,
  importSeedToFirestore,
  publishCmsDrafts,
  resetCmsSnapshot,
} from "@/cms/store";
import { useDraftKeys } from "@/cms/use-drafts";
import { SEED_CONFIRM } from "@/components/cms/AdminShell";
import {
  CMS_MODULES,
  CMS_MODULE_GROUPS,
  CMS_MODULE_KEY,
  cmsKeyTitle,
  type CmsKey,
  type CmsModuleGroupId,
} from "@/cms/types";
import {
  TagLegend,
  chipActiveClass,
  chipClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  panelClass,
} from "@/components/cms/fields";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/")({
  component: AdminHome,
});

type FilterId = "all" | CmsModuleGroupId;

function AdminHome() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterId>("all");
  const [msg, setMsg] = useState<string | null>(null);
  const draftKeys = useDraftKeys();
  const [draftBusy, setDraftBusy] = useState(false);
  const [draftError, setDraftError] = useState<string | null>(null);

  async function runDraftAction(action: () => Promise<void>) {
    setDraftBusy(true);
    setDraftError(null);
    try {
      await action();
    } catch (error) {
      setDraftError(error instanceof Error ? error.message : "That did not work.");
    } finally {
      setDraftBusy(false);
    }
  }

  function publishKeys(keys: readonly CmsKey[]) {
    void runDraftAction(() => publishCmsDrafts(keys));
  }

  function discardKeys(keys: readonly CmsKey[]) {
    const names = keys.map(cmsKeyTitle).join(", ");
    if (
      !window.confirm(
        `Discard the unpublished changes in ${names}?\n\nThose sections go back to what is live now. This cannot be undone.`,
      )
    ) {
      return;
    }
    void runDraftAction(() => discardCmsDrafts(keys));
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CMS_MODULES.filter((mod) => {
      if (filter !== "all" && mod.group !== filter) return false;
      if (!q) return true;
      return (
        mod.title.toLowerCase().includes(q) ||
        mod.blurb.toLowerCase().includes(q) ||
        mod.id.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div className={pageStackClass}>
      <header>
        <h1 className={pageTitleClass}>Overview</h1>
        <p className={pageLeadClass}>
          Choose what to edit. Tagged fields matter for search and AI answers.
          {isFirebaseConfigured()
            ? " Save a draft to keep work private, then Publish to put it on the live site."
            : " Local saves until Firebase is connected."}
        </p>
      </header>

      <PerformanceDashboard />

      {draftKeys.length > 0 ? (
        <section className={panelClass} aria-label="Unpublished changes">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[15px] font-semibold text-[var(--cms-ink)]">Unpublished changes</p>
              <p className="mt-0.5 text-[13px] text-[var(--cms-muted)]">
                Saved as drafts. Visitors don&apos;t see them until you publish.
              </p>
            </div>
            {draftKeys.length > 1 ? (
              <button
                type="button"
                disabled={draftBusy}
                onClick={() => publishKeys(draftKeys)}
                className="inline-flex h-9 items-center rounded-full bg-[var(--cms-blue)] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[var(--cms-blue-press)] disabled:opacity-60"
              >
                Publish all
              </button>
            ) : null}
          </div>
          <ul className="divide-y divide-[var(--cms-line-soft)]">
            {draftKeys.map((key) => {
              const mod = CMS_MODULES.find((m) => CMS_MODULE_KEY[m.id] === key);
              return (
                <li key={key} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  {mod ? (
                    <Link to={mod.path} className="text-[14px] font-medium text-[var(--cms-blue)]">
                      {mod.title}
                    </Link>
                  ) : (
                    <span className="text-[14px] font-medium">{cmsKeyTitle(key)}</span>
                  )}
                  <span className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={draftBusy}
                      onClick={() => discardKeys([key])}
                      className="text-[13px] text-[var(--cms-muted)] hover:text-[var(--cms-danger)] disabled:opacity-60"
                    >
                      Discard
                    </button>
                    <button
                      type="button"
                      disabled={draftBusy}
                      onClick={() => publishKeys([key])}
                      className="inline-flex h-8 items-center rounded-full bg-white px-3.5 text-[13px] font-medium text-[var(--cms-ink)] ring-1 ring-[var(--cms-line)] transition-colors hover:bg-[var(--cms-bg)] disabled:opacity-60"
                    >
                      Publish
                    </button>
                  </span>
                </li>
              );
            })}
          </ul>
          {draftError ? (
            <p role="alert" className="text-[13px] font-medium text-[var(--cms-danger)]">
              {draftError}
            </p>
          ) : null}
        </section>
      ) : null}

      <TagLegend />

      <section className={panelClass} aria-label="Filter modules">
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[var(--cms-faint)]"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter modules"
            className="h-10 w-full rounded-[var(--cms-radius-sm)] border border-[var(--cms-line)] bg-[var(--cms-bg)] pr-3 pl-9 text-[15px] text-[var(--cms-ink)] outline-none placeholder:text-[var(--cms-faint)] focus-visible:border-[var(--cms-blue)] focus-visible:shadow-[0_0_0_3px_var(--cms-blue-soft)]"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className={cn(filter === "all" ? chipActiveClass : chipClass)}
          >
            All
          </button>
          {CMS_MODULE_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => setFilter(group.id)}
              className={cn(filter === group.id ? chipActiveClass : chipClass)}
            >
              {group.label}
            </button>
          ))}
        </div>
      </section>

      <ul className="overflow-hidden rounded-[var(--cms-radius)] bg-[var(--cms-surface)] shadow-[var(--cms-shadow)]">
        {filtered.length === 0 ? (
          <li className="px-4 py-8 text-center text-[14px] text-[var(--cms-faint)]">
            No modules match.
          </li>
        ) : (
          filtered.map((mod, index) => (
            <li key={mod.id}>
              <Link
                to={mod.path}
                className={cn(
                  "flex items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-black/[0.03]",
                  index > 0 && "border-t border-[var(--cms-line-soft)]",
                )}
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-[15px] font-medium text-[var(--cms-ink)]">
                    {mod.title}
                    {draftKeys.includes(CMS_MODULE_KEY[mod.id]) ? (
                      <span className="rounded-full bg-[#fff1d6] px-1.5 text-[10px] font-semibold text-[#8a5a00]">
                        Draft
                      </span>
                    ) : null}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-[var(--cms-muted)]">
                    {mod.blurb}
                  </span>
                </span>
                <span className="shrink-0 text-[18px] text-[var(--cms-faint)]" aria-hidden>
                  ›
                </span>
              </Link>
            </li>
          ))
        )}
      </ul>

      <section className={panelClass}>
        <p className="text-[15px] font-semibold text-[var(--cms-ink)]">Seed</p>
        <p className="mt-1 text-[13px] text-[var(--cms-muted)]">
          Reset local cache or push the TypeScript seed to Firestore.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className="inline-flex h-9 items-center rounded-full bg-white px-3.5 text-[13px] font-medium text-[var(--cms-ink)] ring-1 ring-[var(--cms-line)] transition-colors hover:bg-[var(--cms-bg)]"
            onClick={() => {
              resetCmsSnapshot();
              setMsg("Local cache reset.");
              window.location.reload();
            }}
          >
            Reset local
          </button>
          {isFirebaseConfigured() ? (
            <button
              type="button"
              className="inline-flex h-9 items-center rounded-full bg-white px-3.5 text-[13px] font-medium text-[var(--cms-ink)] ring-1 ring-[var(--cms-line)] transition-colors hover:bg-[var(--cms-bg)]"
              onClick={() => {
                if (!window.confirm(SEED_CONFIRM)) return;
                void (async () => {
                  try {
                    await importSeedToFirestore();
                    setMsg("Seed written to Firestore.");
                  } catch (error) {
                    setMsg(error instanceof Error ? error.message : "Import failed.");
                  }
                })();
              }}
            >
              Push to Firestore
            </button>
          ) : null}
        </div>
        {msg ? <p className="mt-2 text-[12px] text-[var(--cms-faint)]">{msg}</p> : null}
      </section>
    </div>
  );
}
