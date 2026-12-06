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
import type { CmsResearchArticle, CmsResearchBlock } from "@/cms/types";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/research")({
  component: ResearchAdmin,
});

function bodyBlocksToText(body: CmsResearchBlock[]): string {
  return body
    .map((block) => {
      if (block.type === "p") return block.text;
      return block.items.map((item) => `- ${item}`).join("\n");
    })
    .join("\n\n");
}

function textToBodyBlocks(text: string): CmsResearchBlock[] {
  return text
    .split(/\n\n+/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => ({ type: "p" as const, text: part }));
}

function ResearchAdmin() {
  const snap = useMemo(() => loadCmsSnapshot(), []);
  const initialArticles = useMemo(
    () => bySortOrder(snap.researchArticles),
    [snap.researchArticles],
  );
  const serviceSlugs = useMemo(() => snap.services.map((s) => s.slug), [snap.services]);

  const [articles, setArticles] = useState<CmsResearchArticle[]>(initialArticles);
  const [activeId, setActiveId] = useState(initialArticles[0]?.id ?? "");
  const [dirty, setDirty] = useState(false);

  const active = articles.find((a) => a.id === activeId) ?? articles[0];

  function update(patch: Partial<CmsResearchArticle>) {
    if (!active) return;
    setArticles((list) => list.map((a) => (a.id === active.id ? { ...a, ...patch } : a)));
    setDirty(true);
  }

  function addArticle() {
    const id = `article-${Date.now()}`;
    const slug = `new-article-${Date.now()}`;
    const next: CmsResearchArticle = {
      id,
      slug,
      title: "New article",
      accent: "",
      metaTitle: "",
      metaDescription: "",
      category: "R&D note",
      date: new Date().toISOString().slice(0, 10),
      summary: "",
      body: [],
      ctaHeading: "",
      ctaAccent: "",
      ctaKind: "contact",
      ctaLabel: "Get in touch",
      published: false,
      sortOrder: nextSortOrder(articles),
    };
    setArticles((list) => [...list, next]);
    setActiveId(id);
    setDirty(true);
  }

  function removeActive() {
    if (!active) return;
    if (
      !confirmDelete(
        `the article "${active.title || active.slug}"`,
        active.published
          ? `Its page /research/${active.slug} will stop existing once published.`
          : undefined,
      )
    ) {
      return;
    }
    const rest = articles.filter((a) => a.id !== active.id);
    setArticles(rest);
    setActiveId(rest[0]?.id ?? "");
    setDirty(true);
  }

  function moveActive(by: -1 | 1) {
    if (!active) return;
    setArticles((list) =>
      moveItem(
        list,
        list.findIndex((a) => a.id === active.id),
        by,
      ),
    );
    setDirty(true);
  }

  async function save(mode: SaveMode) {
    await saveCmsModules({ researchArticles: articles }, mode);
    setDirty(false);
  }

  const bodyText = active ? bodyBlocksToText(active.body) : "";

  return (
    <div className={pageStackClass}>
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className={pageTitleClass}>Research & blogs</h1>
          <p className={pageLeadClass}>
            Slug, title, meta, and summary first — body is the long-form AEO asset.
          </p>
        </div>
        <button type="button" className={ghostBtnClass} onClick={addArticle}>
          Add article
        </button>
      </div>

      <TagLegend />

      <div className="flex max-h-28 flex-wrap gap-1.5 overflow-y-auto">
        {articles.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={() => setActiveId(article.id)}
            className={cn(article.id === active?.id ? chipActiveClass : chipClass)}
          >
            {article.title || article.slug}
            {!article.published ? " · hidden" : ""}
          </button>
        ))}
      </div>

      {active ? (
        <>
          <EditorPanel title="Article" hint="SEO fields + summary card copy.">
            <div className="mb-2 flex items-center justify-end gap-2">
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
                index={articles.findIndex((a) => a.id === active.id)}
                count={articles.length}
                onMove={moveActive}
                onDelete={removeActive}
                deleteLabel="Delete article"
              />
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Slug" tag="seo" help="URL: /research/your-slug — keep stable.">
                <input
                  className={inputClass}
                  value={active.slug}
                  onChange={(e) => update({ slug: e.target.value })}
                />
              </Field>
              <Field label="Title" tag="both">
                <input
                  className={inputClass}
                  value={active.title}
                  onChange={(e) => update({ title: e.target.value })}
                />
              </Field>
              <Field label="Accent phrase">
                <input
                  className={inputClass}
                  value={active.accent}
                  onChange={(e) => update({ accent: e.target.value })}
                />
              </Field>
              <Field label="Category" tag="aeo">
                <input
                  className={inputClass}
                  value={active.category}
                  onChange={(e) => update({ category: e.target.value })}
                />
              </Field>
              <Field label="Date" tag="seo">
                <input
                  type="date"
                  className={inputClass}
                  value={active.date}
                  onChange={(e) => update({ date: e.target.value })}
                />
              </Field>
              <Field label="Meta title" tag="seo">
                <input
                  className={inputClass}
                  value={active.metaTitle}
                  onChange={(e) => update({ metaTitle: e.target.value })}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Meta description" tag="seo">
                  <textarea
                    className={`${textareaClass} min-h-16`}
                    value={active.metaDescription}
                    onChange={(e) => update({ metaDescription: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field
                  label="Summary (listing card)"
                  tag="both"
                  help="Also used as a short abstract — keep concrete."
                >
                  <textarea
                    className={`${textareaClass} min-h-20`}
                    value={active.summary}
                    onChange={(e) => update({ summary: e.target.value })}
                  />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field
                  label="Body"
                  tag="aeo"
                  help="One paragraph per blank line. Lead with the answer, then detail."
                >
                  <textarea
                    className={`${textareaClass} min-h-48`}
                    value={bodyText}
                    onChange={(e) => update({ body: textToBodyBlocks(e.target.value) })}
                  />
                </Field>
              </div>
            </div>
          </EditorPanel>

          <EditorPanel title="End-of-article CTA" defaultOpen={false}>
            <div className="grid gap-2 sm:grid-cols-2">
              <Field label="Heading">
                <input
                  className={inputClass}
                  value={active.ctaHeading}
                  onChange={(e) => update({ ctaHeading: e.target.value })}
                />
              </Field>
              <Field label="Accent">
                <input
                  className={inputClass}
                  value={active.ctaAccent}
                  onChange={(e) => update({ ctaAccent: e.target.value })}
                />
              </Field>
              <Field label="CTA kind">
                <select
                  className={inputClass}
                  value={active.ctaKind}
                  onChange={(e) =>
                    update({
                      ctaKind: e.target.value as CmsResearchArticle["ctaKind"],
                      ctaServiceSlug:
                        e.target.value === "service" ? active.ctaServiceSlug : undefined,
                    })
                  }
                >
                  <option value="contact">Contact</option>
                  <option value="service">Service page</option>
                </select>
              </Field>
              <Field label="CTA label">
                <input
                  className={inputClass}
                  value={active.ctaLabel}
                  onChange={(e) => update({ ctaLabel: e.target.value })}
                />
              </Field>
              {active.ctaKind === "service" ? (
                <Field label="Service slug">
                  <select
                    className={inputClass}
                    value={active.ctaServiceSlug ?? ""}
                    onChange={(e) => update({ ctaServiceSlug: e.target.value || undefined })}
                  >
                    <option value="">Select service</option>
                    {serviceSlugs.map((slug) => (
                      <option key={slug} value={slug}>
                        {slug}
                      </option>
                    ))}
                  </select>
                </Field>
              ) : null}
            </div>
          </EditorPanel>
        </>
      ) : null}

      <SaveBar dirty={dirty} onSave={save} keys={["researchArticles"]} />
    </div>
  );
}
