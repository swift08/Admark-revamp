/**
 * One source for the link lists that appear in both the footer and the HTML sitemap, so the two
 * cannot drift apart again. Add a page here and it shows up in both.
 */

import { SERVICE_PAGES } from "./service-pages";

export type ServiceLink =
  | { label: string; slug: string; to?: undefined }
  /** A service area with no page of its own: it points at the Services overview. */
  | { label: string; to: "/services"; slug?: undefined };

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

/** Owner-worded service areas that are covered on the Services page rather than a page each. */
const SERVICE_AREAS_WITHOUT_PAGE: readonly ServiceLink[] = [
  { label: "Custom Software Development", to: "/services" },
  { label: "AI & Business Automation", to: "/services" },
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
