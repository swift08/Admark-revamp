import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Field,
  SaveBar,
  TagLegend,
  checkLabelClass,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  panelClass,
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
import type { CmsPublication } from "@/cms/types";

export const Route = createFileRoute("/admin/publications")({
  component: PublicationsAdmin,
});

function PublicationsAdmin() {
  const initial = useMemo(() => bySortOrder(loadCmsSnapshot().publications), []);
  const [publications, setPublications] = useState<CmsPublication[]>(initial);
  const [dirty, setDirty] = useState(false);

  function change(next: CmsPublication[]) {
    setPublications(next);
    setDirty(true);
  }

  function update(id: string, patch: Partial<CmsPublication>) {
    change(publications.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addPublication() {
    change([
      ...publications,
      {
        id: `pub-${Date.now()}`,
        title: "",
        authors: "",
        source: "",
        href: "",
        published: false,
        sortOrder: nextSortOrder(publications),
      },
    ]);
  }

  function removePublication(item: CmsPublication) {
    if (!confirmDelete(`the paper "${item.title || "untitled"}"`)) return;
    change(publications.filter((entry) => entry.id !== item.id));
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ publications }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>IEEE / journal papers</h1>
          <p className={pageLeadClass}>
            Citations need exact title, authors, venue, and link. All AEO-critical.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addPublication}>
          Add publication
        </button>
      </div>

      <TagLegend />

      <ul className="space-y-2.5">
        {publications.map((item, index) => (
          <li key={item.id} className={panelClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="max-w-[55%] text-sm font-medium text-tone-fg">
                {item.title || "Untitled paper"}
              </p>
              <div className="flex items-center gap-2">
                <label className={checkLabelClass}>
                  <input
                    type="checkbox"
                    className="ds-check"
                    checked={item.published}
                    onChange={(e) => update(item.id, { published: e.target.checked })}
                  />
                  Show on the site
                </label>
                <ItemTools
                  index={index}
                  count={publications.length}
                  onMove={(by) => change(moveItem(publications, index, by))}
                  onDelete={() => removePublication(item)}
                  deleteLabel="Delete paper"
                />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field label="Title" tag="both">
                  <input
                    className={inputClass}
                    value={item.title}
                    onChange={(e) => update(item.id, { title: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Authors" tag="aeo">
                <input
                  className={inputClass}
                  value={item.authors}
                  onChange={(e) => update(item.id, { authors: e.target.value })}
                />
              </Field>
              <Field label="Source / venue" tag="aeo">
                <input
                  className={inputClass}
                  value={item.source}
                  onChange={(e) => update(item.id, { source: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Link (href)" tag="seo" help="Canonical paper URL when possible.">
                  <input
                    className={inputClass}
                    value={item.href}
                    onChange={(e) => update(item.id, { href: e.target.value })}
                  />
                </Field>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <SaveBar dirty={dirty} onSave={save} keys={["publications"]} />
    </div>
  );
}
