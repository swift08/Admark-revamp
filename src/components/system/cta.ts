/**
 * Call-to-action language. One primary label, one secondary label, everywhere.
 * Every section contains or ends with a path to the contact section.
 */
export const CONTACT_HREF = "/#contact";

export const CTA = {
  primary: { label: "Get a Quote", href: CONTACT_HREF },
  secondary: { label: "See Our Work", to: "/work" },
} as const;
