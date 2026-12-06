/**
 * Shared Open Graph / Twitter image helpers.
 * Today every page uses /og-image.png. When unique assets exist, point the keys in
 * OG_IMAGE at /og/<page>.png (1200×630) without touching every route.
 */

export const SITE_ORIGIN = "https://www.admarkdigitals.com";

/** Date the public site content was last reviewed. Used in the sitemap and page schema. */
export const SITE_UPDATED = "2026-12-06";

export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
export const DEFAULT_OG_ALT = "Admark Digitals: Business Technology Consultancy";

/**
 * Per-page image URLs. Swap a value when that asset is ready; until then they all
 * resolve to the default so every share card still gets an image.
 */
export const OG_IMAGE = {
  default: DEFAULT_OG_IMAGE,
  home: DEFAULT_OG_IMAGE,
  services: DEFAULT_OG_IMAGE,
  work: DEFAULT_OG_IMAGE,
  about: DEFAULT_OG_IMAGE,
  contact: DEFAULT_OG_IMAGE,
  products: DEFAULT_OG_IMAGE,
  erp: DEFAULT_OG_IMAGE,
  crm: DEFAULT_OG_IMAGE,
  whatsapp: DEFAULT_OG_IMAGE,
  websites: DEFAULT_OG_IMAGE,
} as const;

export type OgImageKey = keyof typeof OG_IMAGE;

/** Meta tags for og:image + twitter:image. Safe to spread into a route's head.meta. */
export function ogImageTags(
  alt: string = DEFAULT_OG_ALT,
  image: string = DEFAULT_OG_IMAGE,
): Array<{ property?: string; name?: string; content: string }> {
  return [
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:image", content: image },
  ];
}
