export type Faq = { q: string; a: string };

/**
 * Built-in questions for the FAQ on /contact. Editable in the CMS (Site settings).
 * Plain text only: the answers are also used as-is in the page's structured data for search.
 */
export const CONTACT_FAQS: readonly Faq[] = [
  {
    q: "How long does a typical project take?",
    a: "Timelines depend on scope, features and integrations. Marketing websites and smaller builds move faster, while custom ERP, CRM and SaaS systems are scoped and delivered in milestones after discovery. We share a clear timeline once we review your requirements.",
  },
  {
    q: "Do you build custom ERP systems from scratch?",
    a: "Yes. We architect bespoke ERP and internal tooling: inventory, logistics, billing, dashboards, designed around your specific operational workflow, not a templated SaaS shell.",
  },
  {
    q: "Is SEO included in every build?",
    a: "Every project ships with technical SEO baked into the architecture: semantic markup, structured data, Core Web Vitals tuning, sitemaps and metadata. Content and ongoing SEO operations are scoped separately.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. We retain most clients on monthly or quarterly maintenance agreements covering performance monitoring, security patches, infrastructure scaling and iterative feature work.",
  },
  {
    q: "How soon do you reply to an enquiry?",
    a: "We reply within one business day. The form on this page opens WhatsApp with your message ready to send.",
  },
];
