import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Field,
  SaveBar,
  TagLegend,
  checkLabelClass,
  ghostBtnClass,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  panelClass,
} from "@/components/cms/fields";
import {
  ItemTools,
  bySortOrder,
  confirmDelete,
  moveItem,
  nextSortOrder,
} from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsLogo } from "@/cms/types";

export const Route = createFileRoute("/admin/logos")({
  component: LogosAdmin,
});

function LogosAdmin() {
  const initial = useMemo(() => bySortOrder(loadCmsSnapshot().logos), []);
  const [logos, setLogos] = useState<CmsLogo[]>(initial);
  const [dirty, setDirty] = useState(false);

  function change(next: CmsLogo[]) {
    setLogos(next);
    setDirty(true);
  }

  function update(id: string, patch: Partial<CmsLogo>) {
    change(logos.map((logo) => (logo.id === id ? { ...logo, ...patch } : logo)));
  }

  function addLogo() {
    change([
      ...logos,
      {
        id: `logo-${Date.now()}`,
        name: "",
        src: "",
        w: 120,
        h: 40,
        published: false,
        sortOrder: nextSortOrder(logos),
      },
    ]);
  }

  function removeLogo(logo: CmsLogo) {
    if (!confirmDelete(`the logo "${logo.name || "untitled"}"`)) return;
    change(logos.filter((item) => item.id !== logo.id));
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ logos }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Company logos</h1>
          <p className={pageLeadClass}>
            Trusted-by marquee. Accurate client names help entity trust. Logo files live in the
            site&apos;s public folder.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addLogo}>
          Add logo
        </button>
      </div>
      <TagLegend />
      <ul className="space-y-2.5">
        {logos.map((logo, index) => (
          <li key={logo.id} className={panelClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-tone-fg">{logo.name || "Untitled logo"}</p>
              <div className="flex items-center gap-2">
                <label className={checkLabelClass}>
                  <input
                    type="checkbox"
                    className="ds-check"
                    checked={logo.published}
                    onChange={(e) => update(logo.id, { published: e.target.checked })}
                  />
                  Show on the site
                </label>
                <ItemTools
                  index={index}
                  count={logos.length}
                  onMove={(by) => change(moveItem(logos, index, by))}
                  onDelete={() => removeLogo(logo)}
                  deleteLabel="Delete logo"
                />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Name" tag="aeo">
                <input
                  className={inputClass}
                  value={logo.name}
                  onChange={(e) => update(logo.id, { name: e.target.value })}
                />
              </Field>
              <Field label="Image path / URL" help="e.g. /clients/tahrad.webp">
                <input
                  className={inputClass}
                  value={logo.src}
                  onChange={(e) => update(logo.id, { src: e.target.value })}
                />
              </Field>
              <Field label="Width (px)" help="Natural width of the image file.">
                <input
                  type="number"
                  min={1}
                  className={inputClass}
                  value={logo.w}
                  onChange={(e) => update(logo.id, { w: Number(e.target.value) })}
                />
              </Field>
              <Field label="Height (px)" help="Natural height of the image file.">
                <input
                  type="number"
                  min={1}
                  className={inputClass}
                  value={logo.h}
                  onChange={(e) => update(logo.id, { h: Number(e.target.value) })}
                />
              </Field>
            </div>
          </li>
        ))}
      </ul>
      <SaveBar
        dirty={dirty}
        onSave={save}
        keys={["logos"]}
        note="Logos marked Show on the site feed the Trusted-by marquee."
      />
    </div>
  );
}
