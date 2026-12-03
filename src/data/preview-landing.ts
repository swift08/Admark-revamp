/** Copy and links for the homepage. */

export const PREVIEW_TITLE = "AdMark Digitals | Software for Mysuru businesses";
export const PREVIEW_DESCRIPTION =
  "AdMark Digitals in Mysuru replaces spreadsheets with ERP, CRM, billing, websites, apps and WhatsApp automation.";

export const PREVIEW_AEO_LEAD =
  "AdMark Digitals is a software company in Mysuru that builds ERP, CRM, billing software, WhatsApp automation, websites and apps for logistics, healthcare, real estate and events.";
export const PREVIEW_AEO_HIGHLIGHT = "56+ projects delivered.";
export const PREVIEW_AEO = `${PREVIEW_AEO_LEAD} ${PREVIEW_AEO_HIGHLIGHT}`;

/**
 * Client logos for the hero marquee: tightly cropped WebP files in /public/clients, all 80px
 * tall (2x of the 40px display height). `w` and `h` are the file's real size, so the browser
 * can reserve the space before the image loads. The originals stay next to them as PNG.
 */
export const PREVIEW_LOGOS = [
  { name: "Atharva Associates", src: "/clients/atharva.webp", w: 146, h: 80 },
  { name: "Tahrad", src: "/clients/tahrad.webp", w: 359, h: 80 },
  { name: "REXU", src: "/clients/rexu.webp", w: 389, h: 80 },
  { name: "The Royal Passage Mysuru", src: "/clients/royal-passage.webp", w: 69, h: 80 },
  { name: "Srivatsanka", src: "/clients/srivatsanka.webp", w: 126, h: 80 },
  { name: "Reliable Logistics Solutions", src: "/clients/reliable.webp", w: 262, h: 80 },
  { name: "Avighna Speciality Ingredients", src: "/clients/avighna.webp", w: 103, h: 80 },
  { name: "Asian Apex & Co.", src: "/clients/asian-apex.webp", w: 97, h: 80 },
  { name: "Visit Mysuru", src: "/clients/visit-mysuru.webp", w: 80, h: 80 },
  { name: "Alliance Square Properties", src: "/clients/alliance-square.webp", w: 296, h: 80 },
  { name: "Kapila Riverfront", src: "/clients/kapila.webp", w: 206, h: 80 },
  { name: "Spicetrip", src: "/clients/spicetrip.webp", w: 219, h: 80 },
  { name: "Ganesh Inc.", src: "/clients/ganesh.webp", w: 91, h: 80 },
  { name: "Safe Wheels Group of Companies", src: "/clients/safe-wheels.webp", w: 125, h: 80 },
  { name: "Open Jeep Tours", src: "/clients/open-jeep.webp", w: 71, h: 80 },
  { name: "BLX Realty", src: "/clients/blx.webp", w: 118, h: 80 },
] as const;

/** Hero nav logo, 2x of its 48px display height. */
export const PREVIEW_NAV_LOGO = { src: "/preview/admark-logo-nav.webp", w: 336, h: 96 } as const;

/** Same logo with a near-black wordmark, for the white bar shown over dark sections. */
export const PREVIEW_NAV_LOGO_INK = {
  src: "/preview/admark-logo-nav-ink.webp",
  w: 336,
  h: 96,
} as const;

/** Hero wallpaper layers (inline SVG, about 11 KB in total). Preloaded by the home route. */
export const PREVIEW_WALLPAPER_LAYERS = [
  "/figma/scarlet-silver/frame.svg",
  "/figma/scarlet-silver/silver-surface.svg",
  "/figma/scarlet-silver/red-fold.svg",
  "/figma/scarlet-silver/deep-crease.svg",
  "/figma/scarlet-silver/highlights.svg",
] as const;

export const PREVIEW_TOOLS_URL = "https://print.admarkdigitals.com";

export const PREVIEW_TOOLS = [
  {
    id: "sticker",
    name: "Sticker Sheet Maker",
    line: "Turn an Excel list into printed address labels. Free, no login.",
    soon: false,
  },
  {
    id: "invoice",
    name: "Invoice Generator",
    line: "Make professional invoices in seconds.",
    soon: true,
  },
  {
    id: "gst",
    name: "GST Calculator",
    line: "Quickly calculate GST, with a clean breakdown.",
    soon: true,
  },
] as const;

export const PREVIEW_KPIS = [
  { value: "56+", label: "Projects delivered", accent: false },
  { value: "30+", label: "Websites", accent: false },
  { value: "15+", label: "Custom SaaS", accent: true },
  { value: "4", label: "Apps", accent: false },
  { value: "11+", label: "API Integrations", accent: true },
] as const;

/** Hero proof line. Built from the figures above, so it can never drift from the About row. */
export const PREVIEW_PROOF = PREVIEW_KPIS.slice(0, 3)
  .map((item) => `${item.value} ${item.label.charAt(0).toLowerCase()}${item.label.slice(1)}`)
  .join(" · ");

export const PREVIEW_PRODUCTS = [
  {
    name: "ERP",
    line: "One system for stock, billing and the work your team does every day.",
    href: "/services/erp",
  },
  {
    name: "CRM",
    line: "Every lead and follow-up in one place, instead of a shared inbox.",
    href: "/services/crm",
  },
  {
    name: "Billing and accounting",
    line: "Invoices, tax and monthly books without a second spreadsheet.",
    href: "/services/billing-accounting",
  },
] as const;

export const PREVIEW_SERVICES = [
  {
    id: "websites",
    name: "Websites",
    line: "Modern, fast and conversion-focused websites for growing businesses.",
    slug: "websites",
    image: "/work/work-saas.webp",
    alt: "Laptop on a dark desk showing a dashboard with charts",
  },
  {
    id: "apps",
    name: "Mobile Apps",
    line: "Custom mobile apps for your business and customers.",
    slug: "mobile-apps",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Automation",
    line: "Automate sales, bookings and customer support on WhatsApp.",
    slug: "whatsapp-automation",
  },
] as const;

export const PREVIEW_CASES = [
  {
    name: "Trust & Hope Radiology",
    outcome: "₹2L+ monthly savings",
    problem: "Manual processes, scattered reports and high operational cost.",
    built: "A custom hospital management system with automation.",
    result: "Saved over ₹2 lakh every month and reduced manual work by 80%.",
  },
  {
    name: "Safe Wheels Group",
    outcome: "Paper dependency removed",
  },
  {
    name: "Srivatsanika Events",
    outcome: "No more lost leads",
  },
] as const;

export const PREVIEW_INSTAGRAM = "https://www.instagram.com/admarkdigitals/";

/** Role and company type already used on the homepage. No names were on file. */
export const PREVIEW_QUOTES = [
  {
    q: "AdMark didn't sell us a website. They sold us a working hypothesis, then proved it on the page.",
    n: "Operations Lead",
    c: "Manufacturing client",
  },
  {
    q: "The ERP they built saved us four hours a day in week one. By month three it had paid for itself.",
    n: "Founder",
    c: "Logistics startup",
  },
  {
    q: "Most agencies talk in deliverables. These guys talk in metrics, and then ship to them.",
    n: "Co-founder",
    c: "Wellness SaaS",
  },
] as const;

/** Published papers. Paper 3 is pending. */
export const PREVIEW_PAPERS: ReadonlyArray<{
  title: string;
  authors: string;
  source: string;
  href: string;
}> = [
  {
    title: "Predicting Stock in News Headlines Using Deep Learning",
    authors: "Tejasvi Jois",
    source: "IEEE Xplore",
    href: "https://ieeexplore.ieee.org/document/11277907",
  },
  {
    title: "Text Classification using RNN",
    authors: "Revanth Kumar S",
    source: "IJERT",
    href: "https://www.ijert.org/text-classification-using-rnn",
  },
];

export const PREVIEW_NEEDS = [
  "ERP",
  "CRM",
  "Billing and accounting",
  "Website",
  "Mobile app",
  "WhatsApp automation",
] as const;
