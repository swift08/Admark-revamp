/**
 * One source for the link lists that appear in both the footer and the HTML sitemap, so the two
 * cannot drift apart again. Add a page here and it shows up in both.
 */

import { SERVICE_PAGES } from "./service-pages";

export type ServiceLink =
  | { label: string; slug: string; to?: undefined; hash?: undefined }
  /**
   * Owner-worded service areas with no dedicated URL. They stay overview links into
   * `/services` (with an optional pillar hash) instead of thin duplicate pages.
   */
  | { label: string; to: "/services"; hash?: string; slug?: undefined };

/** The owner's footer wording (Q81, Q82) for pages that have it. Other pages use their own name. */
const SERVICE_LABEL_OVERRIDES: Record<string, string> = {
  erp: "ERP Solutions",
  crm: "CRM Solutions",
  "billing-accounting": "Billing & Invoicing",
  websites: "Website Development",
  "mobile-apps": "Mobile App Development",
  "whatsapp-automation": "WhatsApp Automation",
  consulting: "Business Technology Consulting",
};

/**
 * Keep as overview links (not separate thin pages): Custom Software → Build pillar,
 * AI & Business Automation → Automate pillar on /services.
 */
const SERVICE_AREAS_WITHOUT_PAGE: readonly ServiceLink[] = [
  { label: "Custom Software Development", to: "/services", hash: "build" },
  { label: "AI & Business Automation", to: "/services", hash: "automate" },
];

/** Every service page that exists, plus the two owner-worded areas, in one list. */
export const SITE_SERVICE_LINKS: readonly ServiceLink[] = [
  ...SERVICE_PAGES.map((page) => ({
    label: SERVICE_LABEL_OVERRIDES[page.slug] ?? page.name,
    slug: page.slug,
  })),
  ...SERVICE_AREAS_WITHOUT_PAGE,
];

export const SITE_PRODUCT_LINKS = [
  { label: "REXU", hash: "rexu" },
  { label: "Recon by Admark", hash: "recon" },
  { label: "Rasoi by Admark", hash: "rasoi" },
] as const;

export const SITE_COMPANY_LINKS = [
  { label: "About Admark", to: "/about" },
  { label: "Our Work", to: "/work" },
  { label: "Contact", to: "/contact" },
  { label: "Careers", to: "/careers" },
  { label: "Research & Innovation", to: "/research" },
] as const;

export const SITE_LEGAL_LINKS = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Website Terms of Use", to: "/terms" },
  { label: "HTML Sitemap", to: "/sitemap" },
] as const;
