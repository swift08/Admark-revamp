import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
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
  textareaClass,
  ghostBtnClass,
} from "@/components/cms/fields";
import {
  ItemTools,
  bySortOrder,
  confirmDelete,
  moveItem,
  nextSortOrder,
} from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsCareerOpening, CmsCareersPage } from "@/cms/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/careers")({
  component: CareersAdmin,
});

function CareersAdmin() {
  const initial = useMemo(() => {
    const page = loadCmsSnapshot().careers;
    return { ...page, openings: bySortOrder(page.openings) };
  }, []);
  const [careers, setCareers] = useState<CmsCareersPage>(initial);
  const [activeOpeningId, setActiveOpeningId] = useState(initial.openings[0]?.id ?? "");
  const [dirty, setDirty] = useState(false);

  const activeOpening =
    careers.openings.find((o) => o.id === activeOpeningId) ?? careers.openings[0];

  function patchPage(update: Partial<CmsCareersPage>) {
    setCareers((prev) => ({ ...prev, ...update }));
    setDirty(true);
  }

  function updateOpening(patch: Partial<CmsCareerOpening>) {
    if (!activeOpening) return;
    setCareers((prev) => ({
      ...prev,
      openings: prev.openings.map((o) => (o.id === activeOpening.id ? { ...o, ...patch } : o)),
    }));
    setDirty(true);
  }

  function addOpening() {
    const id = `opening-${Date.now()}`;
    const next: CmsCareerOpening = {
      id,
      role: "New role",
      type: "Internship",
      description: "",
      datePosted: new Date().toISOString().slice(0, 10),
      published: false,
      sortOrder: nextSortOrder(careers.openings),
    };
    setCareers((prev) => ({ ...prev, openings: [...prev.openings, next] }));
    setActiveOpeningId(id);
    setDirty(true);
  }

  function removeOpening() {
    if (!activeOpening) return;
    if (!confirmDelete(`the opening "${activeOpening.role || "untitled"}"`)) return;
    const rest = careers.openings.filter((o) => o.id !== activeOpening.id);
    setCareers((prev) => ({ ...prev, openings: rest }));
    setActiveOpeningId(rest[0]?.id ?? "");
    setDirty(true);
  }

  function moveOpening(by: -1 | 1) {
    if (!activeOpening) return;
    setCareers((prev) => ({
      ...prev,
      openings: moveItem(
        prev.openings,
        prev.openings.findIndex((o) => o.id === activeOpening.id),
        by,
      ),
    }));
    setDirty(true);
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ careers }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Careers & openings</h1>
          <p className={pageLeadClass}>
            Page SEO first, then role titles/descriptions — jobs content is highly citable.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addOpening}>
          Add opening
        </button>
      </div>

      <TagLegend />

      <EditorPanel title="Page chrome" hint="Meta + hero for /careers.">
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Meta title" tag="seo">
            <input
              className={inputClass}
              value={careers.metaTitle}
              onChange={(e) => patchPage({ metaTitle: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Meta description" tag="seo">
              <textarea
                className={`${textareaClass} min-h-16`}
                value={careers.metaDescription}
                onChange={(e) => patchPage({ metaDescription: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Hero heading" tag="seo">
            <input
              className={inputClass}
              value={careers.heroHeading}
              onChange={(e) => patchPage({ heroHeading: e.target.value })}
            />
          </Field>
          <Field label="Hero accent">
            <input
              className={inputClass}
              value={careers.heroAccent}
              onChange={(e) => patchPage({ heroAccent: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Hero lead" tag="aeo">
              <textarea
                className={textareaClass}
                value={careers.heroLead}
                onChange={(e) => patchPage({ heroLead: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Apply heading">
            <input
              className={inputClass}
              value={careers.applyHeading}
              onChange={(e) => patchPage({ applyHeading: e.target.value })}
            />
          </Field>
          <Field label="Apply accent">
            <input
              className={inputClass}
              value={careers.applyAccent}
              onChange={(e) => patchPage({ applyAccent: e.target.value })}
            />
          </Field>
          <Field label="Apply CTA label">
            <input
              className={inputClass}
              value={careers.applyCtaLabel}
              onChange={(e) => patchPage({ applyCtaLabel: e.target.value })}
            />
          </Field>
          <Field label="Apply link (href)">
            <input
              className={inputClass}
              value={careers.applyHref}
              onChange={(e) => patchPage({ applyHref: e.target.value })}
            />
          </Field>
        </div>
      </EditorPanel>

      <div className="space-y-2">
        <p className="text-[11px] font-semibold text-[var(--cms-blue)]">Openings</p>
        <div className="flex flex-wrap gap-1.5">
          {careers.openings.map((opening) => (
            <button
              key={opening.id}
              type="button"
              onClick={() => setActiveOpeningId(opening.id)}
              className={cn(opening.id === activeOpening?.id ? chipActiveClass : chipClass)}
            >
              {opening.role || opening.id}
              {!opening.published ? " · hidden" : ""}
            </button>
          ))}
        </div>

        {activeOpening ? (
          <EditorPanel
            title="Edit opening"
            hint="Role title + description feed job schema and listings."
          >
            <div className="mb-2 flex items-center justify-end gap-2">
              <label className={checkLabelClass}>
                <input
                  type="checkbox"
                  className="ds-check"
                  checked={activeOpening.published}
                  onChange={(e) => updateOpening({ published: e.target.checked })}
                />
                Show on the site
              </label>
              <ItemTools
                index={careers.openings.findIndex((o) => o.id === activeOpening.id)}
                count={careers.openings.length}
                onMove={moveOpening}
                onDelete={removeOpening}
                deleteLabel="Delete opening"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Role title" tag="both">
                <input
                  className={inputClass}
                  value={activeOpening.role}
                  onChange={(e) => updateOpening({ role: e.target.value })}
                />
              </Field>
              <Field label="Type (e.g. Internship)" tag="aeo">
                <input
                  className={inputClass}
                  value={activeOpening.type}
                  onChange={(e) => updateOpening({ type: e.target.value })}
                />
              </Field>
              <Field label="Date posted" tag="seo">
                <input
                  type="date"
                  className={inputClass}
                  value={activeOpening.datePosted}
                  onChange={(e) => updateOpening({ datePosted: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field
                  label="Description"
                  tag="both"
                  help="Plain duties + requirements — good for AI and job boards."
                >
                  <textarea
                    className={`${textareaClass} min-h-28`}
                    value={activeOpening.description}
                    onChange={(e) => updateOpening({ description: e.target.value })}
                  />
                </Field>
              </div>
            </div>
          </EditorPanel>
        ) : null}
      </div>

      <SaveBar dirty={dirty} onSave={save} keys={["careers"]} />
    </div>
  );
}
