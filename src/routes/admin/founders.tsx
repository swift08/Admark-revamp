import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Field,
  SaveBar,
  TagLegend,
  checkLabelClass,
  chipActiveClass,
  chipClass,
  ghostBtnClass,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  panelClass,
  textareaClass,
} from "@/components/cms/fields";
import {
  ItemTools,
  bySortOrder,
  confirmDelete,
  moveItem,
  moveRow,
  nextSortOrder,
} from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsFounder, CmsFounderPublication } from "@/cms/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/founders")({
  component: FoundersAdmin,
});

function FoundersAdmin() {
  const initial = useMemo(() => bySortOrder(loadCmsSnapshot().founders), []);
  const [founders, setFounders] = useState<CmsFounder[]>(initial);
  const [activeId, setActiveId] = useState(initial[0]?.id ?? "");
  const [dirty, setDirty] = useState(false);

  const active = founders.find((f) => f.id === activeId) ?? founders[0];
  const activeIndex = active ? founders.findIndex((f) => f.id === active.id) : -1;

  function update(patch: Partial<CmsFounder>) {
    if (!active) return;
    setFounders((list) => list.map((f) => (f.id === active.id ? { ...f, ...patch } : f)));
    setDirty(true);
  }

  function updatePublication(index: number, patch: Partial<CmsFounderPublication>) {
    if (!active) return;
    const publications = active.publications.map((pub, i) =>
      i === index ? { ...pub, ...patch } : pub,
    );
    update({ publications });
  }

  function addPublication() {
    if (!active) return;
    update({
      publications: [
        ...active.publications,
        { title: "", venue: "", year: new Date().getFullYear(), publisher: "", url: "" },
      ],
    });
  }

  function removePublication(index: number) {
    if (!active) return;
    const pub = active.publications[index];
    if (!pub || !confirmDelete(`the publication "${pub.title || "untitled"}"`)) return;
    update({ publications: active.publications.filter((_, i) => i !== index) });
  }

  function movePublication(index: number, by: -1 | 1) {
    if (!active) return;
    update({ publications: moveRow(active.publications, index, by) });
  }

  function addFounder() {
    const id = `founder-${Date.now()}`;
    setFounders((list) => [
      ...list,
      {
        id,
        slug: "",
        name: "",
        designation: "",
        shortTitle: "",
        initials: "",
        summary: "",
        bio: [],
        areas: [],
        education: "",
        publications: [],
        linkedin: "",
        published: false,
        sortOrder: nextSortOrder(list),
      },
    ]);
    setActiveId(id);
    setDirty(true);
  }

  function removeFounder() {
    if (!active) return;
    if (
      !confirmDelete(
        `the founder "${active.name || "untitled"}"`,
        active.published && active.slug
          ? `Their page /scan/${active.slug} will stop existing once published.`
          : undefined,
      )
    ) {
      return;
    }
    const rest = founders.filter((f) => f.id !== active.id);
    setFounders(rest);
    setActiveId(rest[0]?.id ?? "");
    setDirty(true);
  }

  function moveFounder(by: -1 | 1) {
    setFounders((list) => moveItem(list, activeIndex, by));
    setDirty(true);
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ founders }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Founder profiles</h1>
          <p className={pageLeadClass}>
            Name, role, bio, and publications are entity facts. Prioritise the tagged fields.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addFounder}>
          Add founder
        </button>
      </div>

      <TagLegend />

      <div className="flex flex-wrap gap-1.5">
        {founders.map((founder) => (
          <button
            key={founder.id}
            type="button"
            onClick={() => setActiveId(founder.id)}
            className={cn(founder.id === active?.id ? chipActiveClass : chipClass)}
          >
            {founder.shortTitle || founder.name || "New founder"}
            {!founder.published ? " · hidden" : ""}
          </button>
        ))}
      </div>

      {active ? (
        <div className={`${panelClass} !space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-medium text-tone-fg">{active.name || "New founder"}</p>
            <div className="flex items-center gap-2">
              <label className={checkLabelClass}>
                <input
                  type="checkbox"
                  className="ds-check"
                  checked={active.published}
                  onChange={(e) => update({ published: e.target.checked })}
                />
                Show on the site
              </label>
              <ItemTools
                index={activeIndex}
                count={founders.length}
                onMove={moveFounder}
                onDelete={removeFounder}
                deleteLabel="Delete founder"
              />
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <Field label="Name" tag="both">
              <input
                className={inputClass}
                value={active.name}
                onChange={(e) => update({ name: e.target.value })}
              />
            </Field>
            <Field label="Slug" tag="seo">
              <input
                className={inputClass}
                value={active.slug}
                onChange={(e) => update({ slug: e.target.value })}
              />
            </Field>
            <Field label="Designation" tag="aeo">
              <input
                className={inputClass}
                value={active.designation}
                onChange={(e) => update({ designation: e.target.value })}
              />
            </Field>
            <Field label="Short title">
              <input
                className={inputClass}
                value={active.shortTitle}
                onChange={(e) => update({ shortTitle: e.target.value })}
              />
            </Field>
            <Field label="Initials">
              <input
                className={inputClass}
                value={active.initials}
                onChange={(e) => update({ initials: e.target.value })}
              />
            </Field>
            <Field label="Education" tag="aeo">
              <input
                className={inputClass}
                value={active.education}
                onChange={(e) => update({ education: e.target.value })}
              />
            </Field>
            <Field label="Experience (optional)">
              <input
                className={inputClass}
                value={active.experience ?? ""}
                onChange={(e) => update({ experience: e.target.value || undefined })}
              />
            </Field>
            <Field label="LinkedIn URL" tag="aeo">
              <input
                className={inputClass}
                value={active.linkedin}
                onChange={(e) => update({ linkedin: e.target.value })}
              />
            </Field>
            <Field
              label="Photo path / URL"
              help="A path to a file in the site's public folder (for example /founders/name.webp) or a full image URL. New photos are added to the site files, not uploaded here."
            >
              <input
                className={inputClass}
                value={active.image ?? ""}
                onChange={(e) => update({ image: e.target.value || undefined })}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Summary" tag="both">
                <textarea
                  className={`${textareaClass} min-h-16`}
                  value={active.summary}
                  onChange={(e) => update({ summary: e.target.value })}
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Bio (one paragraph per blank line)" tag="aeo">
                <textarea
                  className={`${textareaClass} min-h-24`}
                  value={active.bio.join("\n\n")}
                  onChange={(e) =>
                    update({
                      bio: e.target.value
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Areas (comma-separated)" tag="aeo">
                <input
                  className={inputClass}
                  value={active.areas.join(", ")}
                  onChange={(e) =>
                    update({
                      areas: e.target.value
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                />
              </Field>
            </div>
          </div>

          <div className="space-y-2 border-t border-tone-line pt-2.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[var(--cms-blue)]">Publications</p>
              <button
                type="button"
                onClick={addPublication}
                className="text-[11px] text-tone-muted underline-offset-4 hover:text-tone-fg hover:underline"
              >
                Add publication
              </button>
            </div>
            {active.publications.map((pub, index) => (
              <div
                key={index}
                className="grid gap-2 rounded-lg border border-tone-line p-2.5 sm:grid-cols-2"
              >
                <div className="flex items-center justify-between sm:col-span-2">
                  <span className="text-[12px] font-medium text-[var(--cms-faint)]">
                    Publication {index + 1}
                  </span>
                  <ItemTools
                    index={index}
                    count={active.publications.length}
                    onMove={(by) => movePublication(index, by)}
                    onDelete={() => removePublication(index)}
                    deleteLabel="Delete publication"
                  />
                </div>
                <Field label="Title" tag="both">
                  <input
                    className={inputClass}
                    value={pub.title}
                    onChange={(e) => updatePublication(index, { title: e.target.value })}
                  />
                </Field>
                <Field label="Venue" tag="aeo">
                  <input
                    className={inputClass}
                    value={pub.venue}
                    onChange={(e) => updatePublication(index, { venue: e.target.value })}
                  />
                </Field>
                <Field label="Year" tag="aeo">
                  <input
                    type="number"
                    className={inputClass}
                    value={pub.year}
                    onChange={(e) => updatePublication(index, { year: Number(e.target.value) })}
                  />
                </Field>
                <Field label="Publisher">
                  <input
                    className={inputClass}
                    value={pub.publisher}
                    onChange={(e) => updatePublication(index, { publisher: e.target.value })}
                  />
                </Field>
                <Field label="URL" tag="seo">
                  <input
                    className={inputClass}
                    value={pub.url}
                    onChange={(e) => updatePublication(index, { url: e.target.value })}
                  />
                </Field>
                <Field label="Date label (optional)">
                  <input
                    className={inputClass}
                    value={pub.date ?? ""}
                    onChange={(e) =>
                      updatePublication(index, { date: e.target.value || undefined })
                    }
                  />
                </Field>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <SaveBar dirty={dirty} onSave={save} keys={["founders"]} />
    </div>
  );
}
