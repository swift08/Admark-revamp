import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CASE_STUDY_QUESTIONS, answersToCaseDisplay } from "@/cms/case-study-questionnaire";
import {
  EditorPanel,
  Field,
  SaveBar,
  TagLegend,
  checkLabelClass,
  chipActiveClass,
  chipClass,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  panelClass,
  textareaClass,
  type ContentTag,
  ghostBtnClass,
} from "@/components/cms/fields";
import { ItemTools, confirmDelete } from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsCaseStudy } from "@/cms/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/case-studies")({
  component: CaseStudiesAdmin,
});

function emptyAnswers(): Record<string, string | number | boolean> {
  return {
    clientName: "",
    canNameClient: true,
    industry: "",
    slug: "",
    status: "draft",
    metricsVerified: false,
    problem: "",
    built: "",
    result: "",
    stat1Value: 0,
    stat1Prefix: "",
    stat1Suffix: "",
    stat1Label: "",
    stat2Value: 0,
    stat2Prefix: "",
    stat2Suffix: "",
    stat2Label: "",
  };
}

function questionTag(id: string): ContentTag | undefined {
  if (id === "slug") return "seo";
  if (id === "clientName" || id === "industry") return "both";
  if (id === "problem" || id === "built" || id === "result") return "aeo";
  if (id.startsWith("stat") && (id.endsWith("Value") || id.endsWith("Label"))) return "aeo";
  return undefined;
}

function CaseStudiesAdmin() {
  const initial = useMemo(() => loadCmsSnapshot().caseStudies, []);
  const [cases, setCases] = useState<CmsCaseStudy[]>(initial);
  const [activeId, setActiveId] = useState(initial[0]?.id ?? "");
  const [dirty, setDirty] = useState(false);

  const active = cases.find((item) => item.id === activeId) ?? cases[0];

  function setAnswer(questionId: string, value: string | number | boolean) {
    if (!active) return;
    setCases((list) =>
      list.map((item) => {
        if (item.id !== active.id) return item;
        const answers = { ...item.answers, [questionId]: value };
        let status: "draft" | "published" = answers.status === "published" ? "published" : "draft";
        if (status === "published" && answers.metricsVerified !== true) {
          status = "draft";
          answers.status = "draft";
        }
        return {
          ...item,
          answers,
          status,
          slug: String(answers.slug || "") || undefined,
          display: answersToCaseDisplay(answers),
          updatedAt: new Date().toISOString(),
        };
      }),
    );
    setDirty(true);
  }

  function addCase() {
    const id = `case-${Date.now()}`;
    const answers = emptyAnswers();
    const next: CmsCaseStudy = {
      id,
      status: "draft",
      answers,
      display: answersToCaseDisplay(answers),
      updatedAt: new Date().toISOString(),
    };
    setCases((list) => [...list, next]);
    setActiveId(id);
    setDirty(true);
  }

  function removeActive() {
    if (!active) return;
    if (
      !confirmDelete(
        `the case study "${active.display.name || "untitled"}"`,
        active.status === "published"
          ? "It is published, so it also leaves the homepage slider once you publish."
          : undefined,
      )
    ) {
      return;
    }
    const rest = cases.filter((item) => item.id !== active.id);
    setCases(rest);
    setActiveId(rest[0]?.id ?? "");
    setDirty(true);
  }

  async function save(mode: SaveMode) {
    const normalized = cases.map((item) => {
      if (item.status === "published" && item.answers.metricsVerified !== true) {
        return {
          ...item,
          status: "draft" as const,
          answers: { ...item.answers, status: "draft" },
        };
      }
      return item;
    });
    await saveCmsModules({ caseStudies: normalized }, mode);
    setCases(normalized);
    setDirty(false);
  }

  const sections = [...new Set(CASE_STUDY_QUESTIONS.map((q) => q.section))];

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Case studies</h1>
          <p className={pageLeadClass}>
            Slug + problem/result + verified stats matter most. Keep drafts unpublished.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addCase}>
          New case study
        </button>
      </div>

      <TagLegend />

      <div className="flex flex-wrap gap-1.5">
        {cases.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={cn(item.id === active?.id ? chipActiveClass : chipClass)}
          >
            {item.display.name || item.id}
            {item.status === "draft" ? " · hidden" : ""}
          </button>
        ))}
      </div>

      {active ? (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-medium text-tone-fg">
              {active.display.name || "Untitled case study"}
            </p>
            <ItemTools
              index={0}
              count={1}
              onDelete={removeActive}
              deleteLabel="Delete case study"
            />
          </div>
          {sections.map((section, sectionIndex) => (
            <EditorPanel key={section} title={section} defaultOpen={sectionIndex === 0}>
              <div className="grid gap-2 sm:grid-cols-2">
                {CASE_STUDY_QUESTIONS.filter((q) => q.section === section).map((question) => {
                  const value = active.answers[question.id];
                  const tag = questionTag(question.id);
                  if (question.type === "boolean") {
                    return (
                      <Field
                        key={question.id}
                        label={question.label}
                        help={question.help}
                        tag={tag}
                      >
                        <label className={checkLabelClass}>
                          <input
                            type="checkbox"
                            className="ds-check"
                            checked={Boolean(value)}
                            onChange={(e) => setAnswer(question.id, e.target.checked)}
                          />
                          Yes
                        </label>
                      </Field>
                    );
                  }
                  if (question.type === "select") {
                    return (
                      <Field
                        key={question.id}
                        label={question.label}
                        help={question.help}
                        tag={tag}
                      >
                        <select
                          className={inputClass}
                          value={String(value ?? "")}
                          onChange={(e) => setAnswer(question.id, e.target.value)}
                        >
                          {(question.options ?? []).map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </Field>
                    );
                  }
                  if (question.type === "textarea") {
                    return (
                      <div key={question.id} className="sm:col-span-2">
                        <Field label={question.label} help={question.help} tag={tag}>
                          <textarea
                            className={`${textareaClass} min-h-20`}
                            value={String(value ?? "")}
                            onChange={(e) => setAnswer(question.id, e.target.value)}
                          />
                        </Field>
                      </div>
                    );
                  }
                  return (
                    <Field key={question.id} label={question.label} help={question.help} tag={tag}>
                      <input
                        type={question.type === "number" ? "number" : "text"}
                        className={inputClass}
                        value={value === undefined || value === null ? "" : String(value)}
                        onChange={(e) =>
                          setAnswer(
                            question.id,
                            question.type === "number" ? Number(e.target.value) : e.target.value,
                          )
                        }
                      />
                    </Field>
                  );
                })}
              </div>
            </EditorPanel>
          ))}

          <section className={`${panelClass} border-dashed`}>
            <p className="text-[11px] font-semibold text-[var(--cms-blue)]">
              Live preview (derived)
            </p>
            <p className="mt-1.5 font-display text-lg font-semibold text-tone-fg">
              {active.display.name}
            </p>
            <dl className="mt-2 grid gap-2 text-sm text-tone-muted sm:grid-cols-2">
              <div>
                <dt className="text-[11px] text-tone-muted">Problem</dt>
                <dd className="mt-0.5 text-tone-fg">{active.display.problem || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-tone-muted">Built</dt>
                <dd className="mt-0.5 text-tone-fg">{active.display.built || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-tone-muted">Result</dt>
                <dd className="mt-0.5 text-tone-fg">{active.display.result || "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-tone-muted">Stats</dt>
                <dd className="mt-0.5 text-tone-fg">
                  {active.display.stats
                    .map((s) => `${s.prefix ?? ""}${s.to}${s.suffix ?? ""} ${s.label}`)
                    .join(" · ") || "—"}
                </dd>
              </div>
            </dl>
          </section>
        </div>
      ) : null}

      <SaveBar
        dirty={dirty}
        onSave={save}
        keys={["caseStudies"]}
        note="Only cases marked published with verified metrics appear on the homepage slider."
      />
    </div>
  );
}
