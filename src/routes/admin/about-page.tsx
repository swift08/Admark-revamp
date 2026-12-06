import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  EditorPanel,
  Field,
  SaveBar,
  TagLegend,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  textareaClass,
  ghostBtnClass,
} from "@/components/cms/fields";
import { ItemTools, confirmDelete, moveRow } from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsAboutPage } from "@/cms/types";

export const Route = createFileRoute("/admin/about-page")({
  component: AboutPageAdmin,
});

function AboutPageAdmin() {
  const initial = useMemo(() => loadCmsSnapshot().aboutPage, []);
  const [page, setPage] = useState<CmsAboutPage>(initial);
  const [dirty, setDirty] = useState(false);

  function patch(update: Partial<CmsAboutPage>) {
    setPage((prev) => ({ ...prev, ...update }));
    setDirty(true);
  }

  function updateFact(index: number, field: "label" | "value", value: string) {
    const facts = page.facts.map((fact, i) => (i === index ? { ...fact, [field]: value } : fact));
    patch({ facts });
  }

  function addFact() {
    patch({ facts: [...page.facts, { label: "", value: "" }] });
  }

  function removeFact(index: number) {
    const fact = page.facts[index];
    if (!fact || !confirmDelete(`the fact "${fact.label || `number ${index + 1}`}"`)) return;
    patch({ facts: page.facts.filter((_, i) => i !== index) });
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ aboutPage: page }, mode);
    setDirty(false);
  }

  const storyText = page.storyParagraphs.join("\n\n");

  return (
    <div className={pageStackClass}>
      <div className="space-y-3">
        <h1 className={pageTitleClass}>Full /about page</h1>
        <p className={pageLeadClass}>
          Entity page for Admark — meta, positioning, and facts matter most for SEO/AEO.
        </p>
      </div>

      <TagLegend />

      <EditorPanel title="SEO" hint="Browser tab + search snippet for /about.">
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Meta title" tag="seo">
            <input
              className={inputClass}
              value={page.metaTitle}
              onChange={(e) => patch({ metaTitle: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Meta description" tag="seo">
              <textarea
                className={`${textareaClass} min-h-16`}
                value={page.metaDescription}
                onChange={(e) => patch({ metaDescription: e.target.value })}
              />
            </Field>
          </div>
        </div>
      </EditorPanel>

      <EditorPanel title="Hero" hint="H1 + positioning = what AI cites as ‘who is Admark’.">
        <div className="grid gap-2 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Field label="Heading" tag="seo">
              <input
                className={inputClass}
                value={page.heroHeading}
                onChange={(e) => patch({ heroHeading: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Accent phrase" help="Shown in brand red inside the heading.">
            <input
              className={inputClass}
              value={page.heroAccent}
              onChange={(e) => patch({ heroAccent: e.target.value })}
            />
          </Field>
          <Field label="Location line" tag="aeo" help="Entity fact: where you’re based.">
            <input
              className={inputClass}
              value={page.locationLine}
              onChange={(e) => patch({ locationLine: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Positioning (long)" tag="both" help="Clear definition of the company.">
              <textarea
                className={textareaClass}
                value={page.positioning}
                onChange={(e) => patch({ positioning: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Positioning (short)" tag="aeo">
              <textarea
                className={textareaClass}
                value={page.positioningShort}
                onChange={(e) => patch({ positioningShort: e.target.value })}
              />
            </Field>
          </div>
        </div>
      </EditorPanel>

      <EditorPanel title="Story" defaultOpen={false}>
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Eyebrow">
            <input
              className={inputClass}
              value={page.storyEyebrow}
              onChange={(e) => patch({ storyEyebrow: e.target.value })}
            />
          </Field>
          <Field label="Accent phrase">
            <input
              className={inputClass}
              value={page.storyAccent}
              onChange={(e) => patch({ storyAccent: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Heading" tag="seo">
              <input
                className={inputClass}
                value={page.storyHeading}
                onChange={(e) => patch({ storyHeading: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Paragraphs" tag="aeo" help="Separate paragraphs with a blank line.">
              <textarea
                className={`${textareaClass} min-h-36`}
                value={storyText}
                onChange={(e) =>
                  patch({
                    storyParagraphs: e.target.value
                      .split(/\n\n+/)
                      .map((p) => p.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Closing line">
              <input
                className={inputClass}
                value={page.storyClosing}
                onChange={(e) => patch({ storyClosing: e.target.value })}
              />
            </Field>
          </div>
        </div>
      </EditorPanel>

      <EditorPanel title="Founders band" defaultOpen={false}>
        <div className="grid gap-2 sm:grid-cols-2">
          <Field label="Accent phrase">
            <input
              className={inputClass}
              value={page.foundersAccent}
              onChange={(e) => patch({ foundersAccent: e.target.value })}
            />
          </Field>
          <div className="sm:col-span-2">
            <Field label="Heading">
              <input
                className={inputClass}
                value={page.foundersHeading}
                onChange={(e) => patch({ foundersHeading: e.target.value })}
              />
            </Field>
          </div>
          <div className="sm:col-span-2">
            <Field label="Lead" tag="aeo">
              <textarea
                className={textareaClass}
                value={page.foundersLead}
                onChange={(e) => patch({ foundersLead: e.target.value })}
              />
            </Field>
          </div>
        </div>
      </EditorPanel>

      <EditorPanel title="Facts" hint="Label/value pairs AI and search treat as entity attributes.">
        <div className="mb-2 flex justify-end">
          <button type="button" className={ghostBtnClass} onClick={addFact}>
            Add fact
          </button>
        </div>
        <ul className="space-y-2">
          {page.facts.map((fact, index) => (
            <li key={index} className="grid gap-2 border-t border-tone-line pt-2 sm:grid-cols-2">
              <div className="flex justify-end sm:col-span-2">
                <ItemTools
                  index={index}
                  count={page.facts.length}
                  onMove={(by) => patch({ facts: moveRow(page.facts, index, by) })}
                  onDelete={() => removeFact(index)}
                  deleteLabel="Delete fact"
                />
              </div>
              <Field label="Label" tag="aeo">
                <input
                  className={inputClass}
                  value={fact.label}
                  onChange={(e) => updateFact(index, "label", e.target.value)}
                />
              </Field>
              <Field label="Value" tag="aeo">
                <input
                  className={inputClass}
                  value={fact.value}
                  onChange={(e) => updateFact(index, "value", e.target.value)}
                />
              </Field>
            </li>
          ))}
        </ul>
      </EditorPanel>

      <SaveBar dirty={dirty} onSave={save} keys={["aboutPage"]} />
    </div>
  );
}
