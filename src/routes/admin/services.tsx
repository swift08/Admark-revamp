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
import { ItemTools, confirmDelete, moveRow } from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsServiceSummary } from "@/cms/types";
import { isBuiltInServiceSlug } from "@/cms/validate";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/services")({
  component: ServicesAdmin,
});

const PILLARS = ["build", "automate", "operate", "intelligence", "connect"] as const;

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function ServicesAdmin() {
  const initial = useMemo(() => loadCmsSnapshot().services, []);
  const [services, setServices] = useState<CmsServiceSummary[]>(initial);
  const [activeId, setActiveId] = useState(initial[0]?.id ?? "");
  const [dirty, setDirty] = useState(false);

  const active = services.find((s) => s.id === activeId) ?? services[0];
  // Built-in services have their page written in code: fixed URL, cannot be deleted, only hidden.
  const builtIn = active ? isBuiltInServiceSlug(active.slug) : false;

  function update(patch: Partial<CmsServiceSummary>) {
    if (!active) return;
    setServices((list) =>
      list.map((s) =>
        s.id === active.id
          ? {
              ...s,
              whatItIs: s.whatItIs ?? [],
              whoNeedsIt: s.whoNeedsIt ?? [],
              faqs: s.faqs ?? [],
              ...patch,
            }
          : s,
      ),
    );
    setDirty(true);
  }

  function updateNeed(index: number, field: "title" | "line", value: string) {
    if (!active) return;
    const whoNeedsIt = (active.whoNeedsIt ?? []).map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    update({ whoNeedsIt });
  }

  function addNeed() {
    if (!active) return;
    update({ whoNeedsIt: [...(active.whoNeedsIt ?? []), { title: "", line: "" }] });
  }

  function removeNeed(index: number) {
    if (!active) return;
    const need = (active.whoNeedsIt ?? [])[index];
    if (!need || !confirmDelete(`the row "${need.title || `number ${index + 1}`}"`)) return;
    update({ whoNeedsIt: (active.whoNeedsIt ?? []).filter((_, i) => i !== index) });
  }

  function removeFaq(index: number) {
    if (!active) return;
    const faq = (active.faqs ?? [])[index];
    if (!faq || !confirmDelete(`the FAQ "${faq.q || `number ${index + 1}`}"`)) return;
    update({ faqs: (active.faqs ?? []).filter((_, i) => i !== index) });
  }

  function addService() {
    const id = `service-${Date.now()}`;
    setServices((list) => [
      ...list,
      {
        id,
        slug: "",
        pillar: "build",
        name: "",
        shortLine: "",
        metaTitle: "",
        metaDescription: "",
        published: false,
        promise: "",
        whatItIs: [],
        whoNeedsIt: [],
        faqs: [],
      },
    ]);
    setActiveId(id);
    setDirty(true);
  }

  function removeService() {
    if (!active || builtIn) return;
    if (
      !confirmDelete(
        `the service "${active.name || "untitled"}"`,
        active.published && active.slug
          ? `Its page /services/${active.slug} will stop existing once published.`
          : undefined,
      )
    ) {
      return;
    }
    const rest = services.filter((s) => s.id !== active.id);
    setServices(rest);
    setActiveId(rest[0]?.id ?? "");
    setDirty(true);
  }

  function updateFaq(index: number, field: "q" | "a", value: string) {
    if (!active) return;
    const faqs = (active.faqs ?? []).map((item, i) =>
      i === index ? { ...item, [field]: value } : item,
    );
    update({ faqs });
  }

  function addFaq() {
    if (!active) return;
    update({ faqs: [...(active.faqs ?? []), { q: "", a: "" }] });
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ services }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Service pages</h1>
          <p className={pageLeadClass}>
            Pick a service, then edit the tagged fields first. They drive rankings and AI answers.
            Built-in services keep their longer sections (how it works, results, screens).
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addService}>
          Add service
        </button>
      </div>

      <TagLegend />

      <div className="flex max-h-28 flex-wrap gap-1.5 overflow-y-auto">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => setActiveId(service.id)}
            className={cn(service.id === active?.id ? chipActiveClass : chipClass)}
          >
            {service.name || "New service"}
            {!service.published ? " · hidden" : ""}
          </button>
        ))}
      </div>

      {active ? (
        <>
          <EditorPanel title="Identity & SEO" hint="Slug + meta are pure SEO. Name/H1 do both.">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[12px] text-[var(--cms-faint)]">
                {builtIn
                  ? "Built-in page: its URL is fixed and it can't be deleted. Untick Show on the site to hide it."
                  : "Created in the CMS: shows only the sections below."}
              </p>
              <ItemTools
                index={0}
                count={1}
                onDelete={builtIn ? undefined : removeService}
                deleteLabel="Delete service"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Name" tag="both" help="Appears in nav, cards, and often the H1.">
                <input
                  className={inputClass}
                  value={active.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    const followName =
                      !builtIn && (!active.slug || active.slug === slugify(active.name));
                    update(followName ? { name, slug: slugify(name) } : { name });
                  }}
                />
              </Field>
              <Field
                label="Slug"
                tag="seo"
                help={
                  builtIn
                    ? "Fixed for built-in pages."
                    : "URL: /services/your-slug. Lowercase letters, numbers and hyphens. Keep it stable once live."
                }
              >
                <input
                  className={inputClass}
                  value={active.slug}
                  disabled={builtIn}
                  onChange={(e) => update({ slug: e.target.value })}
                />
              </Field>
              <Field label="Pillar">
                <select
                  className={inputClass}
                  value={active.pillar}
                  onChange={(e) =>
                    update({ pillar: e.target.value as CmsServiceSummary["pillar"] })
                  }
                >
                  {PILLARS.map((pillar) => (
                    <option key={pillar} value={pillar}>
                      {pillar}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Show on the site"
                tag="seo"
                help="Unticked pages leave the Services list, the sitemap and search."
              >
                <label className={checkLabelClass}>
                  <input
                    type="checkbox"
                    className="ds-check"
                    checked={active.published}
                    onChange={(e) => update({ published: e.target.checked })}
                  />
                  Listed and indexable
                </label>
              </Field>
              <Field
                label="Short line"
                tag="aeo"
                help="One-line definition for cards and snippets."
              >
                <input
                  className={inputClass}
                  value={active.shortLine}
                  onChange={(e) => update({ shortLine: e.target.value })}
                />
              </Field>
              <Field label="Meta title" tag="seo" help="~50–60 chars. Include the service name.">
                <input
                  className={inputClass}
                  value={active.metaTitle}
                  onChange={(e) => update({ metaTitle: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field
                  label="Meta description"
                  tag="seo"
                  help="~150–160 chars for search snippets."
                >
                  <textarea
                    className={`${textareaClass} min-h-16`}
                    value={active.metaDescription}
                    onChange={(e) => update({ metaDescription: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="H1 text" tag="seo" help="Optional override for the page H1.">
                <input
                  className={inputClass}
                  value={active.h1Text ?? ""}
                  onChange={(e) => update({ h1Text: e.target.value || undefined })}
                />
              </Field>
              <Field label="H1 accent" help="Phrase shown in brand red inside the H1.">
                <input
                  className={inputClass}
                  value={active.h1Accent ?? ""}
                  onChange={(e) => update({ h1Accent: e.target.value || undefined })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Promise" tag="aeo" help="Outcome-focused claim AI tools can quote.">
                  <textarea
                    className={`${textareaClass} min-h-16`}
                    value={active.promise}
                    onChange={(e) => update({ promise: e.target.value })}
                  />
                </Field>
              </div>
            </div>
          </EditorPanel>

          <EditorPanel
            title="What it is"
            hint="Definition paragraphs — highest AEO priority on the page."
          >
            <Field
              label="Paragraphs"
              tag="both"
              help="Separate with a blank line. Lead with a plain definition of the service."
            >
              <textarea
                className={`${textareaClass} min-h-32`}
                value={(active.whatItIs ?? []).join("\n\n")}
                onChange={(e) =>
                  update({
                    whatItIs: e.target.value
                      .split(/\n\n+/)
                      .map((p) => p.trim())
                      .filter(Boolean),
                  })
                }
              />
            </Field>
          </EditorPanel>

          <EditorPanel
            title="Who needs it"
            defaultOpen={false}
            hint="Audience fit — helps AEO ‘who is this for?’"
          >
            <div className="mb-2 flex justify-end">
              <button type="button" className={ghostBtnClass} onClick={addNeed}>
                Add row
              </button>
            </div>
            <ul className="space-y-2">
              {(active.whoNeedsIt ?? []).map((need, index) => (
                <li
                  key={index}
                  className="grid gap-2 border-t border-tone-line pt-2 sm:grid-cols-2"
                >
                  <div className="flex justify-end sm:col-span-2">
                    <ItemTools
                      index={index}
                      count={(active.whoNeedsIt ?? []).length}
                      onMove={(by) =>
                        update({ whoNeedsIt: moveRow(active.whoNeedsIt ?? [], index, by) })
                      }
                      onDelete={() => removeNeed(index)}
                      deleteLabel="Delete row"
                    />
                  </div>
                  <Field label="Title" tag="aeo">
                    <input
                      className={inputClass}
                      value={need.title}
                      onChange={(e) => updateNeed(index, "title", e.target.value)}
                    />
                  </Field>
                  <Field label="Line" tag="aeo">
                    <input
                      className={inputClass}
                      value={need.line}
                      onChange={(e) => updateNeed(index, "line", e.target.value)}
                    />
                  </Field>
                </li>
              ))}
            </ul>
          </EditorPanel>

          <EditorPanel
            title="FAQs"
            defaultOpen={false}
            hint="Q&A is prime AEO — write real questions people ask."
          >
            <div className="mb-2 flex justify-end">
              <button type="button" className={ghostBtnClass} onClick={addFaq}>
                Add FAQ
              </button>
            </div>
            <ul className="space-y-2.5">
              {(active.faqs ?? []).map((faq, index) => (
                <li key={index} className="space-y-2 border-t border-tone-line pt-2">
                  <div className="flex justify-end">
                    <ItemTools
                      index={index}
                      count={(active.faqs ?? []).length}
                      onMove={(by) => update({ faqs: moveRow(active.faqs ?? [], index, by) })}
                      onDelete={() => removeFaq(index)}
                      deleteLabel="Delete FAQ"
                    />
                  </div>
                  <Field label="Question" tag="both">
                    <input
                      className={inputClass}
                      value={faq.q}
                      onChange={(e) => updateFaq(index, "q", e.target.value)}
                    />
                  </Field>
                  <Field label="Answer" tag="aeo">
                    <textarea
                      className={`${textareaClass} min-h-16`}
                      value={faq.a}
                      onChange={(e) => updateFaq(index, "a", e.target.value)}
                    />
                  </Field>
                </li>
              ))}
            </ul>
          </EditorPanel>
        </>
      ) : null}

      <SaveBar dirty={dirty} onSave={save} keys={["services"]} />
    </div>
  );
}
