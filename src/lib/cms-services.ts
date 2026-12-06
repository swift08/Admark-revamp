import { getCmsCache } from "@/cms/cache";
import type { CmsServiceSummary } from "@/cms/types";
import {
  SERVICE_PAGES,
  SERVICE_PILLARS,
  type ServicePageItem,
  type ServicePillarId,
} from "@/data/service-pages";

function mergeSummary(page: ServicePageItem, summary: CmsServiceSummary): ServicePageItem {
  return {
    ...page,
    name: summary.name || page.name,
    shortLine: summary.shortLine || page.shortLine,
    metaTitle: summary.metaTitle || page.metaTitle,
    metaDescription: summary.metaDescription || page.metaDescription,
    promise: summary.promise || page.promise,
    pillar: summary.pillar || page.pillar,
    indexable: summary.published,
    whatItIs: summary.whatItIs?.length ? summary.whatItIs : page.whatItIs,
    whoNeedsIt: summary.whoNeedsIt?.length ? summary.whoNeedsIt : page.whoNeedsIt,
    faqs: summary.faqs?.length ? summary.faqs : page.faqs,
    h1:
      summary.h1Text || summary.h1Accent
        ? {
            text: summary.h1Text || page.h1?.text || page.name,
            accent: summary.h1Accent || page.h1?.accent || "",
          }
        : page.h1,
  };
}

/** A service created in the CMS has no code-written page: it shows only what the CMS holds. */
function pageFromSummary(summary: CmsServiceSummary): ServicePageItem {
  const pillar = SERVICE_PILLARS.find((item) => item.id === summary.pillar) ?? SERVICE_PILLARS[0]!;
  return {
    slug: summary.slug,
    pillar: pillar.id,
    category: pillar.name,
    name: summary.name,
    shortLine: summary.shortLine,
    promise: summary.promise,
    metaTitle: summary.metaTitle,
    metaDescription: summary.metaDescription,
    whatItIs: summary.whatItIs ?? [],
    whoNeedsIt: summary.whoNeedsIt ?? [],
    howItWorks: [],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: summary.faqs ?? [],
    h1:
      summary.h1Text || summary.h1Accent
        ? { text: summary.h1Text || summary.name, accent: summary.h1Accent || "" }
        : undefined,
    indexable: true,
  };
}

/**
 * Merge the CMS service rows (SEO + promise + short line + short sections) onto the long-form
 * TypeScript pages, and add services that exist only in the CMS.
 * The CMS decides visibility: a row that is not published hides the page from listings,
 * the sitemap and its own URL. A built-in page with no CMS row yet shows unless it is a hidden stub.
 */
export function getMergedServicePages(): ServicePageItem[] {
  const all = getCmsCache().services;
  const bySlug = new Map(all.map((item) => [item.slug, item]));
  const codeSlugs = new Set(SERVICE_PAGES.map((page) => page.slug));

  const fromCode = SERVICE_PAGES.filter((page) => {
    const summary = bySlug.get(page.slug);
    if (summary) return summary.published;
    return all.length === 0 || page.indexable !== false;
  }).map((page) => {
    const summary = bySlug.get(page.slug);
    return summary ? mergeSummary(page, summary) : page;
  });

  const cmsOnly = all
    .filter((item) => item.published && item.slug && item.name && !codeSlugs.has(item.slug))
    .map(pageFromSummary);

  return [...fromCode, ...cmsOnly];
}

export function getMergedServiceBySlug(slug: string): ServicePageItem | undefined {
  return getMergedServicePages().find((page) => page.slug === slug);
}

export type ServicePickerCategory = {
  id: ServicePillarId;
  label: string;
  intentLine: string;
  summary: string;
  services: readonly {
    slug: string;
    name: string;
    href: string;
    description: string;
    featured?: boolean;
  }[];
};

const PILLAR_INTENT: Record<ServicePillarId, string> = {
  build: "I need a new website, app, platform, or digital system.",
  automate: "I want to remove repetitive manual work.",
  operate: "I need better systems for managing my business.",
  intelligence: "I want AI and data to improve decisions.",
  connect: "I need my systems to work together.",
};

/** Build /services picker categories from pillars + merged service pages. */
export function buildServicePickerCategories(): ServicePickerCategory[] {
  const pages = getMergedServicePages();
  return SERVICE_PILLARS.map((pillar) => {
    const services = pages
      .filter((page) => page.pillar === pillar.id)
      .map((page, index) => ({
        slug: page.slug,
        name: page.name,
        href: `/services/${page.slug}`,
        description: page.shortLine,
        featured: index === 0,
      }));
    return {
      id: pillar.id,
      label: pillar.name,
      intentLine: PILLAR_INTENT[pillar.id],
      summary: pillar.summary,
      services,
    };
  }).filter((category) => category.services.length > 0);
}
