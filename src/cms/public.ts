/**
 * Published CMS getters for the public site.
 * Always safe: falls back to TypeScript seed via getCmsCache().
 */
import { getCmsCache } from "@/cms/cache";
import type {
  CmsAboutPage,
  CmsCareersPage,
  CmsCaseStudy,
  CmsFounder,
  CmsHomepage,
  CmsInstagramItem,
  CmsKpi,
  CmsLogo,
  CmsPublication,
  CmsResearchArticle,
  CmsTestimonial,
  CmsServiceSummary,
} from "@/cms/types";
import { CONTACT_FAQS, type Faq } from "@/data/contact-faqs";
import { PAGE_SEO_DEFAULTS, type PageSeo, type PageSeoId } from "@/data/page-seo";
import type { Publication, ScanProfile } from "@/data/scan-profiles";
import type { ResearchArticle } from "@/data/research-articles";

export function getPublishedLogos(): CmsLogo[] {
  return getCmsCache()
    .logos.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedKpis(): CmsKpi[] {
  return getCmsCache()
    .kpis.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Hero / about typically use the first three. */
export function getHeroKpis(limit = 3): CmsKpi[] {
  return getPublishedKpis().slice(0, limit);
}

/**
 * Published case studies with verified metrics only.
 * Draft or unverified answers never reach the public slider.
 */
export function getPublishedCaseStudies(): CmsCaseStudy[] {
  return getCmsCache()
    .caseStudies.filter(
      (item) =>
        item.status === "published" &&
        item.answers.metricsVerified === true &&
        item.display.problem &&
        item.display.built &&
        item.display.result,
    )
    .slice()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getPublishedServices(): CmsServiceSummary[] {
  return getCmsCache().services.filter((item) => item.published);
}

export function getPublishedServiceBySlug(slug: string): CmsServiceSummary | undefined {
  return getPublishedServices().find((item) => item.slug === slug);
}

export function getPublishedInstagram(limit = 6): CmsInstagramItem[] {
  return getCmsCache()
    .instagram.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .slice(0, limit);
}

export function getPublishedFounders(): CmsFounder[] {
  return getCmsCache()
    .founders.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedFounderBySlug(slug: string): CmsFounder | undefined {
  return getPublishedFounders().find((item) => item.slug === slug);
}

/** Map CMS founder → ScanProfile shape used by /scan and About. */
export function founderToScanProfile(founder: CmsFounder): ScanProfile {
  return {
    slug: founder.slug,
    name: founder.name,
    designation: founder.designation,
    shortTitle: founder.shortTitle,
    initials: founder.initials,
    summary: founder.summary,
    bio: founder.bio,
    areas: founder.areas,
    education: founder.education,
    experience: founder.experience,
    publications: (founder.publications ?? []) as Publication[],
    image: founder.image,
    linkedin: founder.linkedin,
  };
}

export function getScanProfilesFromCms(): ScanProfile[] {
  return getPublishedFounders().map(founderToScanProfile);
}

export function getScanProfileFromCms(slug: string): ScanProfile | undefined {
  const founder = getPublishedFounderBySlug(slug);
  return founder ? founderToScanProfile(founder) : undefined;
}

export function getHomepage(): CmsHomepage {
  return getCmsCache().homepage;
}

export function getAboutPage(): CmsAboutPage {
  return getCmsCache().aboutPage;
}

export function getCareersPage(): CmsCareersPage {
  return getCmsCache().careers;
}

export function getPublishedCareerOpenings() {
  return getCareersPage()
    .openings.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedResearchArticles(): CmsResearchArticle[] {
  return getCmsCache()
    .researchArticles.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedResearchArticleBySlug(slug: string): CmsResearchArticle | undefined {
  return getPublishedResearchArticles().find((item) => item.slug === slug);
}

/** Adapt CMS article to the ResearchArticle shape used by research routes. */
export function researchArticleFromCms(article: CmsResearchArticle): ResearchArticle {
  const cta =
    article.ctaKind === "service" && article.ctaServiceSlug
      ? {
          heading: article.ctaHeading,
          accent: article.ctaAccent,
          kind: "service" as const,
          label: article.ctaLabel,
          slug: article.ctaServiceSlug,
        }
      : {
          heading: article.ctaHeading,
          accent: article.ctaAccent,
          kind: "contact" as const,
          label: article.ctaLabel,
        };

  return {
    slug: article.slug,
    title: article.title,
    accent: article.accent,
    metaTitle: article.metaTitle,
    metaDescription: article.metaDescription,
    category: article.category,
    date: article.date,
    summary: article.summary,
    body: article.body,
    cta,
  };
}

/** Search title and description for a main page. Blank CMS fields fall back to the built-in text. */
export function getPageSeo(id: PageSeoId): PageSeo {
  const fallback = PAGE_SEO_DEFAULTS[id];
  const cms = getCmsCache().site?.seo?.[id];
  return {
    title: cms?.title?.trim() || fallback.title,
    description: cms?.description?.trim() || fallback.description,
  };
}

export function getContactFaqs(): Faq[] {
  const stored = (getCmsCache().site?.contactFaqs ?? []).filter(
    (faq) => faq.q.trim() && faq.a.trim(),
  );
  if (stored.length === 0) return CONTACT_FAQS.map((faq) => ({ ...faq }));
  // A saved CMS copy from before the fifth question still shows five on the public page.
  if (stored.length >= CONTACT_FAQS.length) return stored;
  const questions = new Set(stored.map((faq) => faq.q.trim()));
  const missing = CONTACT_FAQS.filter((faq) => !questions.has(faq.q));
  return [...stored, ...missing];
}

function unit(value: number, fallback: number) {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback;
}

/** Published homepage stories, in the order set in the CMS. */
export function getPublishedTestimonials(): CmsTestimonial[] {
  return getCmsCache()
    .testimonials.filter((item) => item.published && item.name.trim() && item.quote.trim())
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((item) => ({
      ...item,
      role: item.role.trim() || "Client",
      img: item.img?.trim() || undefined,
      fx: unit(item.fx, 0.5),
      fy: unit(item.fy, 0.2),
    }));
}

export function getPublishedPublications(): CmsPublication[] {
  return getCmsCache()
    .publications.filter((item) => item.published)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}
