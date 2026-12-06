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
import type { CmsKpi } from "@/cms/types";

export const Route = createFileRoute("/admin/kpis")({
  component: KpisAdmin,
});

function KpisAdmin() {
  const initial = useMemo(() => bySortOrder(loadCmsSnapshot().kpis), []);
  const [kpis, setKpis] = useState<CmsKpi[]>(initial);
  const [dirty, setDirty] = useState(false);

  function change(next: CmsKpi[]) {
    setKpis(next);
    setDirty(true);
  }

  function update(id: string, patch: Partial<CmsKpi>) {
    change(kpis.map((kpi) => (kpi.id === id ? { ...kpi, ...patch } : kpi)));
  }

  function addKpi() {
    change([
      ...kpis,
      {
        id: `kpi-${Date.now()}`,
        value: "",
        label: "",
        accent: false,
        published: false,
        sortOrder: nextSortOrder(kpis),
      },
    ]);
  }

  function removeKpi(kpi: CmsKpi) {
    if (!confirmDelete(`the stat "${`${kpi.value} ${kpi.label}`.trim() || "untitled"}"`)) return;
    change(kpis.filter((item) => item.id !== kpi.id));
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ kpis }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Homepage stats</h1>
          <p className={pageLeadClass}>
            The first three stats marked Show on the site feed the hero. Keep numbers factual.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addKpi}>
          Add stat
        </button>
      </div>
      <TagLegend />
      <ul className="space-y-2.5">
        {kpis.map((kpi, index) => (
          <li key={kpi.id} className={panelClass}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-tone-fg">
                {`${kpi.value} ${kpi.label}`.trim() || "Untitled stat"}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <label className={checkLabelClass}>
                  <input
                    type="checkbox"
                    className="ds-check"
                    checked={kpi.accent}
                    onChange={(e) => update(kpi.id, { accent: e.target.checked })}
                  />
                  Accent
                </label>
                <label className={checkLabelClass}>
                  <input
                    type="checkbox"
                    className="ds-check"
                    checked={kpi.published}
                    onChange={(e) => update(kpi.id, { published: e.target.checked })}
                  />
                  Show on the site
                </label>
                <ItemTools
                  index={index}
                  count={kpis.length}
                  onMove={(by) => change(moveItem(kpis, index, by))}
                  onDelete={() => removeKpi(kpi)}
                  deleteLabel="Delete stat"
                />
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Value" tag="aeo">
                <input
                  className={inputClass}
                  value={kpi.value}
                  onChange={(e) => update(kpi.id, { value: e.target.value })}
                />
              </Field>
              <Field label="Label" tag="aeo">
                <input
                  className={inputClass}
                  value={kpi.label}
                  onChange={(e) => update(kpi.id, { label: e.target.value })}
                />
              </Field>
            </div>
          </li>
        ))}
      </ul>
      <SaveBar dirty={dirty} onSave={save} keys={["kpis"]} />
    </div>
  );
}
