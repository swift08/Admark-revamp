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
import type { CmsInstagramItem } from "@/cms/types";

export const Route = createFileRoute("/admin/instagram")({
  component: InstagramAdmin,
});

function InstagramAdmin() {
  const initial = useMemo(() => bySortOrder(loadCmsSnapshot().instagram), []);
  const [items, setItems] = useState<CmsInstagramItem[]>(initial);
  const [dirty, setDirty] = useState(false);

  function change(next: CmsInstagramItem[]) {
    setItems(next);
    setDirty(true);
  }

  function update(id: string, patch: Partial<CmsInstagramItem>) {
    change(items.map((item) => (item.id === id ? { ...item, ...patch } : item)));
  }

  function addItem() {
    change([
      ...items,
      {
        id: `ig-${Date.now()}`,
        imageSrc: "",
        alt: "",
        href: "https://www.instagram.com/admarkdigitals/",
        type: "post",
        published: false,
        sortOrder: nextSortOrder(items),
      },
    ]);
  }

  function removeItem(item: CmsInstagramItem) {
    if (!confirmDelete(`the tile "${item.alt || "untitled"}"`)) return;
    change(items.filter((entry) => entry.id !== item.id));
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ instagram: items }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Instagram strip</h1>
          <p className={pageLeadClass}>
            Homepage tiles. The strip shows the first five tiles marked Show on the site. Alt text
            is the SEO piece.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addItem}>
          Add tile
        </button>
      </div>
      <TagLegend />
      <ul className="space-y-2.5">
        {items.map((item, index) => (
          <li key={item.id} className={panelClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="max-w-[55%] truncate text-sm font-medium text-tone-fg">
                {item.alt || "Untitled tile"}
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
                  count={items.length}
                  onMove={(by) => change(moveItem(items, index, by))}
                  onDelete={() => removeItem(item)}
                  deleteLabel="Delete tile"
                />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Image path / URL">
                <input
                  className={inputClass}
                  value={item.imageSrc}
                  onChange={(e) => update(item.id, { imageSrc: e.target.value })}
                />
              </Field>
              <Field label="Instagram URL">
                <input
                  className={inputClass}
                  value={item.href}
                  onChange={(e) => update(item.id, { href: e.target.value })}
                />
              </Field>
              <Field
                label="Alt text"
                tag="seo"
                help="Describe the image for search + accessibility."
              >
                <input
                  className={inputClass}
                  value={item.alt}
                  onChange={(e) => update(item.id, { alt: e.target.value })}
                />
              </Field>
              <Field label="Type">
                <select
                  className={inputClass}
                  value={item.type}
                  onChange={(e) => update(item.id, { type: e.target.value as "post" | "reel" })}
                >
                  <option value="post">Post</option>
                  <option value="reel">Reel</option>
                </select>
              </Field>
            </div>
          </li>
        ))}
      </ul>
      <SaveBar dirty={dirty} onSave={save} keys={["instagram"]} />
    </div>
  );
}
