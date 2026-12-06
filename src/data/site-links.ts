/**
 * One source for the link lists that appear in both the footer and the HTML sitemap, so the two
 * cannot drift apart again. Add a page here and it shows up in both.
 */

import { SERVICE_PILLARS } from "./service-pages";

/** Footer / sitemap Services column: the five pillars on /services, not every leaf page. */
export const SITE_SERVICE_LINKS = SERVICE_PILLARS.map((pillar) => ({
  label: pillar.name,
  to: "/services" as const,
  hash: pillar.id,
}));

export const SITE_PRODUCT_LINKS = [
  { label: "REXU", hash: "rexu" },
  { label: "Recon", hash: "recon" },
  { label: "Rasoi", hash: "rasoi" },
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
