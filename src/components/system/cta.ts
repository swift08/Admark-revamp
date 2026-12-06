/**
 * Call-to-action language. One primary label, one secondary label, everywhere.
 * Every section contains or ends with a path to the project enquiry on the Contact page.
 *
 * The only deliberate exception is the homepage hero button, which keeps "Get a Quote"
 * (content brief Q41). It points to the same destination.
 */
export const CONTACT_PROJECT_ID = "start-a-project";
export const CONTACT_HREF = `/contact#${CONTACT_PROJECT_ID}`;

export const CTA = {
  primary: { label: "Book a Free Consultation", href: CONTACT_HREF },
  secondary: { label: "See Our Work", to: "/work" },
} as const;
