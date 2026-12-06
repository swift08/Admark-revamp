import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import {
  EditorPanel,
  Field,
  SaveBar,
  TagLegend,
  chipActiveClass,
  chipClass,
  ghostBtnClass,
  inputClass,
  pageLeadClass,
  pageStackClass,
  pageTitleClass,
  textareaClass,
} from "@/components/cms/fields";
import { ItemTools, confirmDelete, moveRow } from "@/components/cms/list-tools";
import { loadCmsSnapshot, saveCmsModules, type SaveMode } from "@/cms/store";
import type { CmsSiteSettings } from "@/cms/types";
import { PAGE_SEO_DEFAULTS, PAGE_SEO_PAGES, type PageSeoId } from "@/data/page-seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/site")({
  component: SiteSettingsAdmin,
});

const TITLE_MAX = 60;
const DESCRIPTION_MAX = 160;

function Counter({ value, max }: { value: string; max: number }) {
  const over = value.length > max;
  return (
    <span
      className={cn("text-[12px]", over ? "text-[var(--cms-danger)]" : "text-[var(--cms-faint)]")}
    >
      {value.length}/{max}
      {over ? " — may be cut off in Google" : ""}
    </span>
  );
}

function SiteSettingsAdmin() {
  const initial = useMemo(() => loadCmsSnapshot().site, []);
  const [site, setSite] = useState<CmsSiteSettings>(initial);
  const [pageId, setPageId] = useState<PageSeoId>("home");
  const [dirty, setDirty] = useState(false);

  const page = PAGE_SEO_PAGES.find((p) => p.id === pageId)!;
  const seo = site.seo[pageId] ?? PAGE_SEO_DEFAULTS[pageId];

  function patchSeo(patch: Partial<{ title: string; description: string }>) {
    setSite((prev) => ({
      ...prev,
      seo: {
        ...prev.seo,
        [pageId]: { ...(prev.seo[pageId] ?? PAGE_SEO_DEFAULTS[pageId]), ...patch },
      },
    }));
    setDirty(true);
  }

  function setFaqs(
    update: (faqs: CmsSiteSettings["contactFaqs"]) => CmsSiteSettings["contactFaqs"],
  ) {
    setSite((prev) => ({ ...prev, contactFaqs: update(prev.contactFaqs) }));
    setDirty(true);
  }

  function moveFaq(index: number, by: -1 | 1) {
    setFaqs((faqs) => moveRow(faqs, index, by));
  }

  function removeFaq(index: number) {
    const faq = site.contactFaqs[index];
    if (!faq || !confirmDelete(`the question "${faq.q || `number ${index + 1}`}"`)) return;
    setFaqs((faqs) => faqs.filter((_, i) => i !== index));
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ site }, mode);
    setDirty(false);
  }

  return (
    <div className={pageStackClass}>
      <div>
        <h1 className={pageTitleClass}>Site settings</h1>
        <p className={pageLeadClass}>
          How main pages appear in Google and link previews, and the questions on the Contact page.
        </p>
      </div>

      <TagLegend />

      <EditorPanel
        title="Search title and description"
        hint="Pick a page, then edit what Google shows."
      >
        <div className="flex flex-wrap gap-1.5">
          {PAGE_SEO_PAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPageId(p.id)}
              className={cn(p.id === pageId ? chipActiveClass : chipClass)}
            >
              {p.label}
            </button>
          ))}
        </div>
        <Field label="Title" tag="seo">
          <input
            className={inputClass}
            value={seo.title}
            placeholder={PAGE_SEO_DEFAULTS[pageId].title}
            onChange={(e) => patchSeo({ title: e.target.value })}
          />
        </Field>
        <Counter value={seo.title} max={TITLE_MAX} />
        <Field label="Description" tag="both">
          <textarea
            className={`${textareaClass} min-h-20`}
            value={seo.description}
            placeholder={PAGE_SEO_DEFAULTS[pageId].description}
            onChange={(e) => patchSeo({ description: e.target.value })}
          />
        </Field>
        <Counter value={seo.description} max={DESCRIPTION_MAX} />
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={page.path}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--cms-blue)]"
          >
            View {page.label} page <ExternalLink className="size-3.5" aria-hidden />
          </a>
          <button
            type="button"
            className="text-[13px] text-[var(--cms-muted)] hover:text-[var(--cms-ink)]"
            onClick={() => patchSeo({ ...PAGE_SEO_DEFAULTS[pageId] })}
          >
            Restore default
          </button>
        </div>
      </EditorPanel>

      <EditorPanel
        title="Contact page FAQs"
        hint="Shown on /contact and given to Google as FAQ data."
      >
        <ul className="space-y-3">
          {site.contactFaqs.map((faq, index) => (
            <li
              key={index}
              className="space-y-2 rounded-[10px] border border-[var(--cms-line-soft)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[var(--cms-faint)]">
                  Question {index + 1}
                </span>
                <ItemTools
                  index={index}
                  count={site.contactFaqs.length}
                  onMove={(by) => moveFaq(index, by)}
                  onDelete={() => removeFaq(index)}
                  deleteLabel="Delete question"
                />
              </div>
              <Field label="Question" tag="aeo">
                <input
                  className={inputClass}
                  value={faq.q}
                  onChange={(e) =>
                    setFaqs((faqs) =>
                      faqs.map((f, i) => (i === index ? { ...f, q: e.target.value } : f)),
                    )
                  }
                />
              </Field>
              <Field
                label="Answer"
                tag="aeo"
                help="Plain text. Google and AI tools may quote it word for word."
              >
                <textarea
                  className={`${textareaClass} min-h-20`}
                  value={faq.a}
                  onChange={(e) =>
                    setFaqs((faqs) =>
                      faqs.map((f, i) => (i === index ? { ...f, a: e.target.value } : f)),
                    )
                  }
                />
              </Field>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={ghostBtnClass}
          onClick={() => setFaqs((faqs) => [...faqs, { q: "", a: "" }])}
        >
          Add question
        </button>
      </EditorPanel>

      <SaveBar dirty={dirty} onSave={save} keys={["site"]} />
    </div>
  );
}
