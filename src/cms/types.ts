/** CMS content models — map 1:1 to what the public site already displays. */
import type { Faq } from "@/data/contact-faqs";
import type { PageSeo, PageSeoId } from "@/data/page-seo";

export type CmsLogo = {
  id: string;
  name: string;
  /** Public URL or /clients/... path */
  src: string;
  w: number;
  h: number;
  /** Show in Trusted-by marquee */
  published: boolean;
  sortOrder: number;
};

export type CmsKpi = {
  id: string;
  value: string;
  label: string;
  accent: boolean;
  /** Hero / about band use the first three published by sortOrder */
  published: boolean;
  sortOrder: number;
};

export type CmsCaseStat = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

/**
 * Case study as stored after the questionnaire is answered.
 * Display fields are derived from answers so the homepage slider stays in sync.
 */
export type CmsCaseStudy = {
  id: string;
  /** URL slug when a full case page exists */
  slug?: string;
  status: "draft" | "published";
  /** Raw questionnaire answers keyed by question id */
  answers: Record<string, string | number | boolean>;
  /** Derived display payload (filled on save from answers) */
  display: {
    name: string;
    stats: [CmsCaseStat, CmsCaseStat];
    problem: string;
    built: string;
    result: string;
  };
  updatedAt: string;
};

export type CmsServiceFaq = { q: string; a: string };
export type CmsServiceNeed = { title: string; line: string };

export type CmsServiceSummary = {
  id: string;
  slug: string;
  pillar: "build" | "automate" | "operate" | "intelligence" | "connect";
  name: string;
  shortLine: string;
  metaTitle: string;
  metaDescription: string;
  published: boolean;
  promise: string;
  /** Optional H1 override */
  h1Text?: string;
  h1Accent?: string;
  /** Section: What it is (paragraphs) */
  whatItIs: string[];
  /** Section: Who needs it */
  whoNeedsIt: CmsServiceNeed[];
  /** Section: FAQ */
  faqs: CmsServiceFaq[];
};

export type CmsInstagramItem = {
  id: string;
  imageSrc: string;
  alt: string;
  href: string;
  type: "post" | "reel";
  width?: number;
  height?: number;
  objectPosition?: string;
  caption?: string;
  published: boolean;
  sortOrder: number;
};

export type CmsFounderPublication = {
  title: string;
  venue: string;
  year: number;
  date?: string;
  publisher: string;
  url: string;
};

export type CmsFounder = {
  id: string;
  slug: string;
  name: string;
  designation: string;
  shortTitle: string;
  initials: string;
  summary: string;
  bio: string[];
  areas: string[];
  education: string;
  experience?: string;
  publications: CmsFounderPublication[];
  image?: string;
  linkedin: string;
  published: boolean;
  sortOrder: number;
};

export type CmsHomepageStep = { title: string; line: string };
export type CmsHowWeWorkStep = {
  title: string;
  timeframe: string;
  body: string;
  who: string;
};

/** Homepage chrome + About (Studio) + How we work — editable without code. */
export type CmsHomepage = {
  hero: {
    line1: string;
    line2: string;
    accentLine: string;
    subcopy: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    trustedByLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    accent: string;
    lead: string;
    leadShort: string;
    locationLine: string;
    foundedLine: string;
    aboutCtaLabel: string;
    approachCtaLabel: string;
    steps: CmsHomepageStep[];
  };
  howWeWork: {
    eyebrow: string;
    heading: string;
    accent: string;
    intro: string;
    note: string;
    steps: CmsHowWeWorkStep[];
  };
  caseProof: { eyebrow: string; heading: string; accent: string };
  whatWeBuild: { eyebrow: string; heading: string; accent: string };
  foundersStrip: { eyebrow: string; heading: string; accent: string; lead: string };
};

export type CmsAboutPage = {
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  heroAccent: string;
  positioning: string;
  positioningShort: string;
  locationLine: string;
  storyEyebrow: string;
  storyHeading: string;
  storyAccent: string;
  storyParagraphs: string[];
  storyClosing: string;
  foundersHeading: string;
  foundersAccent: string;
  foundersLead: string;
  facts: { label: string; value: string }[];
};

export type CmsCareerOpening = {
  id: string;
  role: string;
  type: string;
  description: string;
  datePosted: string;
  published: boolean;
  sortOrder: number;
};

export type CmsCareersPage = {
  metaTitle: string;
  metaDescription: string;
  heroHeading: string;
  heroAccent: string;
  heroLead: string;
  applyHeading: string;
  applyAccent: string;
  applyCtaLabel: string;
  applyHref: string;
  openings: CmsCareerOpening[];
};

export type CmsResearchBlock = { type: "p"; text: string } | { type: "list"; items: string[] };

export type CmsResearchArticle = {
  id: string;
  slug: string;
  title: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  date: string;
  summary: string;
  body: CmsResearchBlock[];
  ctaHeading: string;
  ctaAccent: string;
  ctaKind: "contact" | "service";
  ctaLabel: string;
  ctaServiceSlug?: string;
  published: boolean;
  sortOrder: number;
};

export type CmsPublication = {
  id: string;
  title: string;
  authors: string;
  source: string;
  href: string;
  published: boolean;
  sortOrder: number;
};

/** Homepage “Real stories” circle. fx and fy are the resting center, from 0 to 1. */
export type CmsTestimonial = {
  id: string;
  name: string;
  role: string;
  quote: string;
  /** Site screenshot. Blank uses the muted page sketch. */
  img?: string;
  fx: number;
  fy: number;
  published: boolean;
  sortOrder: number;
};

/** Sitewide settings: search titles/descriptions for main pages and the /contact FAQ. */
export type CmsSiteSettings = {
  seo: Record<PageSeoId, PageSeo>;
  contactFaqs: Faq[];
};

export type CmsSnapshot = {
  logos: CmsLogo[];
  kpis: CmsKpi[];
  caseStudies: CmsCaseStudy[];
  services: CmsServiceSummary[];
  instagram: CmsInstagramItem[];
  founders: CmsFounder[];
  homepage: CmsHomepage;
  aboutPage: CmsAboutPage;
  careers: CmsCareersPage;
  researchArticles: CmsResearchArticle[];
  publications: CmsPublication[];
  testimonials: CmsTestimonial[];
  site: CmsSiteSettings;
};

export const CMS_MODULE_GROUPS = [
  { id: "pages", label: "Pages" },
  { id: "content", label: "Content" },
  { id: "proof", label: "Proof" },
  { id: "people", label: "People" },
] as const;

export type CmsModuleGroupId = (typeof CMS_MODULE_GROUPS)[number]["id"];

export const CMS_MODULES = [
  {
    id: "site",
    title: "Site settings",
    path: "/admin/site",
    blurb: "Search titles and descriptions for main pages, Contact FAQs.",
    group: "pages",
  },
  {
    id: "homepage",
    title: "Homepage",
    path: "/admin/homepage",
    blurb: "Hero, About band, How we work, section headings.",
    group: "pages",
  },
  {
    id: "about-page",
    title: "About page",
    path: "/admin/about-page",
    blurb: "Positioning, story, facts on /about.",
    group: "pages",
  },
  {
    id: "careers",
    title: "Careers",
    path: "/admin/careers",
    blurb: "Page copy and open roles.",
    group: "pages",
  },
  {
    id: "services",
    title: "Services",
    path: "/admin/services",
    blurb: "SEO, promise, what it is, who needs it, FAQs.",
    group: "content",
  },
  {
    id: "research",
    title: "Research & blogs",
    path: "/admin/research",
    blurb: "Articles under /research.",
    group: "content",
  },
  {
    id: "publications",
    title: "Publications",
    path: "/admin/publications",
    blurb: "IEEE / journal papers on Research.",
    group: "content",
  },
  {
    id: "logos",
    title: "Logos",
    path: "/admin/logos",
    blurb: "Trusted-by marquee logos and order.",
    group: "proof",
  },
  {
    id: "kpis",
    title: "Homepage stats",
    path: "/admin/kpis",
    blurb: "Numbers displayed on the homepage; separate from private performance reports.",
    group: "proof",
  },
  {
    id: "case-studies",
    title: "Case studies",
    path: "/admin/case-studies",
    blurb: "Questionnaire answers that publish to the site.",
    group: "proof",
  },
  {
    id: "testimonials",
    title: "Testimonials",
    path: "/admin/testimonials",
    blurb: "Homepage client stories, names, and circles.",
    group: "proof",
  },
  {
    id: "instagram",
    title: "Instagram",
    path: "/admin/instagram",
    blurb: "Homepage Instagram strip tiles.",
    group: "proof",
  },
  {
    id: "founders",
    title: "Founders",
    path: "/admin/founders",
    blurb: "Profiles, photos, LinkedIn, bios.",
    group: "people",
  },
] as const;

export type CmsModuleId = (typeof CMS_MODULES)[number]["id"];

/** Keys stored as Firestore `{ items: [] }` arrays. */
export const CMS_ARRAY_KEYS = [
  "logos",
  "kpis",
  "caseStudies",
  "services",
  "instagram",
  "founders",
  "researchArticles",
  "publications",
  "testimonials",
] as const satisfies readonly (keyof CmsSnapshot)[];

/** Keys stored as Firestore `{ data: object }` documents. */
export const CMS_OBJECT_KEYS = [
  "homepage",
  "aboutPage",
  "careers",
  "site",
] as const satisfies readonly (keyof CmsSnapshot)[];

/** One editable module = one Firestore document (live in `cms`, unpublished copy in `cmsDrafts`). */
export type CmsKey = (typeof CMS_ARRAY_KEYS)[number] | (typeof CMS_OBJECT_KEYS)[number];

/** Which stored module each admin screen edits. */
export const CMS_MODULE_KEY: Record<CmsModuleId, CmsKey> = {
  site: "site",
  homepage: "homepage",
  "about-page": "aboutPage",
  careers: "careers",
  services: "services",
  research: "researchArticles",
  publications: "publications",
  logos: "logos",
  kpis: "kpis",
  "case-studies": "caseStudies",
  testimonials: "testimonials",
  instagram: "instagram",
  founders: "founders",
};

/** Human name for a stored module, used in messages. */
export function cmsKeyTitle(key: CmsKey): string {
  const id = (Object.keys(CMS_MODULE_KEY) as CmsModuleId[]).find((m) => CMS_MODULE_KEY[m] === key);
  return CMS_MODULES.find((mod) => mod.id === id)?.title ?? key;
}

/** Most items each list may hold. Mirrors arrayLimit() in firestore.rules. */
export const CMS_LIST_LIMITS: Partial<Record<CmsKey, number>> = {
  founders: 24,
  kpis: 40,
  caseStudies: 40,
  services: 40,
  logos: 80,
  instagram: 80,
  researchArticles: 80,
  publications: 80,
  testimonials: 12,
};
