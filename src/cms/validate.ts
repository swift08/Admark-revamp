/**
 * What may go live. A draft can be half-finished; publishing may not be.
 * `limitProblems` runs on every save (the database rejects oversized lists),
 * `publishProblems` runs only when publishing.
 */
import { SERVICE_PAGES } from "@/data/service-pages";
import { CMS_LIST_LIMITS, cmsKeyTitle, type CmsKey, type CmsSnapshot } from "@/cms/types";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const blank = (value: string | undefined | null) => !value || !value.trim();

/** A service whose page is written in code. Its URL is fixed and it cannot be deleted. */
export function isBuiltInServiceSlug(slug: string): boolean {
  return SERVICE_PAGES.some((page) => page.slug === slug);
}

export function limitProblems(patch: Partial<CmsSnapshot>): string[] {
  const problems: string[] = [];
  for (const key of Object.keys(patch) as CmsKey[]) {
    const limit = CMS_LIST_LIMITS[key];
    const value = patch[key];
    if (limit && Array.isArray(value) && value.length > limit) {
      problems.push(
        `${cmsKeyTitle(key)} can hold at most ${limit} items (it has ${value.length}).`,
      );
    }
  }
  return problems;
}

function slugProblems(
  label: string,
  items: readonly { name: string; slug?: string | undefined }[],
): string[] {
  const problems: string[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const who = `${label} "${item.name.trim() || "untitled"}"`;
    const slug = (item.slug ?? "").trim();
    if (!slug) problems.push(`${who} needs a URL slug.`);
    else if (!SLUG.test(slug)) {
      problems.push(
        `${who}: the slug "${slug}" can only use lowercase letters, numbers and hyphens.`,
      );
    } else if (seen.has(slug)) problems.push(`${who}: the slug "${slug}" is used twice.`);
    seen.add(slug);
  }
  return problems;
}

export function publishProblems(patch: Partial<CmsSnapshot>): string[] {
  const problems: string[] = [];
  const need = (who: string, field: string, value: string | undefined | null) => {
    if (blank(value)) problems.push(`${who} needs ${field}.`);
  };

  if (patch.services) {
    problems.push(
      ...slugProblems(
        "Service",
        patch.services.map((s) => ({ name: s.name, slug: s.slug })),
      ),
    );
    for (const s of patch.services) {
      const who = `Service "${s.name.trim() || "untitled"}"`;
      need(who, "a name", s.name);
      // Built-in pages fall back to their written copy; a service made in the CMS has nothing else.
      if (s.published && !isBuiltInServiceSlug(s.slug)) {
        need(who, "a short line", s.shortLine);
        need(who, "a promise", s.promise);
        need(who, "a meta title", s.metaTitle);
        need(who, "a meta description", s.metaDescription);
        if (!s.whatItIs?.length) problems.push(`${who} needs at least one "What it is" paragraph.`);
      }
    }
  }

  if (patch.founders) {
    problems.push(
      ...slugProblems(
        "Founder",
        patch.founders.map((f) => ({ name: f.name, slug: f.slug })),
      ),
    );
    for (const f of patch.founders) {
      const who = `Founder "${f.name.trim() || "untitled"}"`;
      need(who, "a name", f.name);
      if (f.published) {
        need(who, "a designation", f.designation);
        need(who, "a summary", f.summary);
      }
    }
  }

  if (patch.researchArticles) {
    problems.push(
      ...slugProblems(
        "Article",
        patch.researchArticles.map((a) => ({ name: a.title, slug: a.slug })),
      ),
    );
    for (const a of patch.researchArticles) {
      if (!a.published) continue;
      const who = `Article "${a.title.trim() || "untitled"}"`;
      need(who, "a title", a.title);
      need(who, "a summary", a.summary);
      need(who, "a meta title", a.metaTitle);
      need(who, "a meta description", a.metaDescription);
      if (!a.body.length) problems.push(`${who} needs body text.`);
    }
  }

  if (patch.careers) {
    for (const o of patch.careers.openings) {
      if (!o.published) continue;
      const who = `Opening "${o.role.trim() || "untitled"}"`;
      need(who, "a role title", o.role);
      need(who, "a description", o.description);
    }
  }

  if (patch.publications) {
    for (const p of patch.publications) {
      if (!p.published) continue;
      const who = `Publication "${p.title.trim() || "untitled"}"`;
      need(who, "a title", p.title);
      need(who, "authors", p.authors);
      need(who, "a link", p.href);
    }
  }

  if (patch.logos) {
    for (const l of patch.logos) {
      if (!l.published) continue;
      const who = `Logo "${l.name.trim() || "untitled"}"`;
      need(who, "a name", l.name);
      need(who, "an image path", l.src);
    }
  }

  if (patch.testimonials) {
    for (const story of patch.testimonials) {
      if (!story.published) continue;
      const who = `Testimonial "${story.name.trim() || "untitled"}"`;
      need(who, "a name", story.name);
      need(who, "a quote", story.quote);
      if (!Number.isFinite(story.fx) || story.fx < 0 || story.fx > 1) {
        problems.push(`${who}: horizontal position must be between 0 and 100.`);
      }
      if (!Number.isFinite(story.fy) || story.fy < 0 || story.fy > 1) {
        problems.push(`${who}: vertical position must be between 0 and 100.`);
      }
    }
  }

  if (patch.kpis) {
    for (const k of patch.kpis) {
      if (!k.published) continue;
      const who = `Stat "${`${k.value} ${k.label}`.trim() || "untitled"}"`;
      need(who, "a value", k.value);
      need(who, "a label", k.label);
    }
  }

  if (patch.instagram) {
    for (const i of patch.instagram) {
      if (!i.published) continue;
      const who = `Instagram tile "${i.alt.trim() || "untitled"}"`;
      need(who, "an image path", i.imageSrc);
      need(who, "alt text", i.alt);
      need(who, "an Instagram link", i.href);
    }
  }

  return problems;
}
