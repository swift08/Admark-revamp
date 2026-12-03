/**
 * Typed data for the individual service pages (/services/$slug) following the 9-section
 * Product_service_page_template wireframe:
 *   1. Title + Promise
 *   2. What it is
 *   3. Who needs it
 *   4. How it works
 *   5. Built for (client logos + case links)
 *   6. Results (numbers + client outcomes)
 *   7. Testimonials (this service only)
 *   8. Image examples (real screens)
 *   9. FAQ + CTA
 *
 * All claims, client names, and numbers come strictly from existing site content.
 * Anything not yet on file is left empty with a TODO comment rather than invented.
 */

import { EXTENDED_SERVICE_PAGES } from "./service-pages-extended";

export type ServicePillarId = "build" | "automate" | "operate" | "intelligence" | "connect";

export type ServiceCategory = "Build" | "Automate" | "Operate" | "Intelligence" | "Connect";

export type ServicePillarMeta = {
  id: ServicePillarId;
  number: string;
  name: ServiceCategory;
  heading: string;
  accent: string;
  summary: string;
  tone: "tint" | "light" | "dark";
};

export const SERVICE_PILLARS: readonly ServicePillarMeta[] = [
  {
    id: "build",
    number: "01",
    name: "Build",
    heading: "Presence to complete platforms.",
    accent: "complete platforms.",
    summary:
      "Consulting, websites, and mobile apps, each built for that business.",
    tone: "tint",
  },
  {
    id: "automate",
    number: "02",
    name: "Automate",
    heading: "Connected workflows and customer channels.",
    accent: "customer channels.",
    summary:
      "Turn fragmented leads, manual approvals, documents, WhatsApp chats, and high call volumes into governed automated flows.",
    tone: "light",
  },
  {
    id: "operate",
    number: "03",
    name: "Operate",
    heading: "Systems that run the business.",
    accent: "run the business.",
    summary:
      "One operating layer across sales, finance, billing, inventory, field teams, and fleets — replacing disconnected spreadsheets.",
    tone: "dark",
  },
  {
    id: "intelligence",
    number: "04",
    name: "Intelligence",
    heading: "See, predict, and decide with AI and data.",
    accent: "AI and data.",
    summary:
      "Make business systems capable of seeing, predicting, and responding across documents, dashboards, inventory, CCTV, and production lines.",
    tone: "tint",
  },
  {
    id: "connect",
    number: "05",
    name: "Connect",
    heading: "Make disconnected systems work together.",
    accent: "work together.",
    summary:
      "Value comes from how systems work together — unifying Meta, Website, WhatsApp, CRM, ERP, payments, accounting, AI, IoT, and GPS.",
    tone: "light",
  },
];

export type ProblemSolutionLink = {
  problem: string;
  solution: string;
  slug: string;
};

/** Slide 3 — Problems -> Products mapping, each linking directly to its /services/$slug page. */
export const PROBLEM_SOLUTION_MAP: readonly ProblemSolutionLink[] = [
  { problem: "Scattered leads", solution: "CRM", slug: "crm" },
  { problem: "Forgotten follow-ups", solution: "CRM + WhatsApp", slug: "whatsapp-automation" },
  { problem: "Manual work", solution: "Consulting & Process Automation", slug: "consulting" },
  { problem: "Disconnected data", solution: "Business Intelligence", slug: "business-intelligence" },
  { problem: "Inventory uncertainty", solution: "AI Inventory", slug: "ai-inventory" },
  { problem: "Manual inspection", solution: "Computer Vision", slug: "quality-inspection" },
  { problem: "Uncoordinated field", solution: "FieldOps", slug: "fieldops" },
  { problem: "High call volume", solution: "Voice AI", slug: "voice-ai" },
  { problem: "Disconnected software", solution: "Integration Layer", slug: "system-integration" },
];

export type ServiceStep = {
  title: string;
  line: string;
  /** Optional real screenshot for this step. */
  image?: string;
  imageAlt?: string;
};

export type ServiceClientRef = {
  name: string;
  logoSrc?: string;
  logoW?: number;
  logoH?: number;
  caseHref?: string;
  note?: string;
};

export type ServiceResult = {
  number: string;
  label: string;
  client: string;
};

export type ServiceTestimonial = {
  quote: string;
  author: string;
  role: string;
};

export type ServiceScreen = {
  src: string;
  alt: string;
  caption: string;
};

export type ServiceFaq = {
  q: string;
  a: string;
};

export type ServicePageItem = {
  slug: string;
  pillar: ServicePillarId;
  category: ServiceCategory;
  name: string;
  shortLine: string;
  promise: string;
  metaTitle: string;
  metaDescription: string;
  /** Section 1: Hero screenshot (optional; falls back to clean visual frame when omitted). */
  heroImage?: string;
  heroImageAlt?: string;
  /** Section 2: What it is */
  whatItIs: string[];
  /** Section 3: Who needs it (4 business types) */
  whoNeedsIt: readonly { title: string; line: string }[];
  /** Section 4: How it works (4 steps) */
  howItWorks: readonly ServiceStep[];
  /** Section 5: Who we have built it for */
  builtFor: readonly ServiceClientRef[];
  /** Section 6: Results (3 stat blocks — leave empty until verified numbers are on file) */
  results: readonly ServiceResult[];
  /** Optional heading for Section 6. Use when results are not yet live outcomes (e.g. apps in testing). */
  resultsTitle?: { text: string; accent: string };
  /** Section 7: Testimonials (this service only — leave empty if no real quote is on file) */
  testimonials: readonly ServiceTestimonial[];
  /** Section 8: Real screens (up to 3 screenshots) */
  screens: readonly ServiceScreen[];
  /** Section 9: FAQ */
  faqs: readonly ServiceFaq[];
};

const CORE_SERVICE_PAGES: readonly ServicePageItem[] = [
  {
    slug: "erp",
    pillar: "operate",
    category: "Operate",
    name: "ERP",
    shortLine: "One system for stock, billing and the work your team does every day.",
    promise: "Replace scattered spreadsheets with one ERP built around how your team actually runs.",
    metaTitle: "Custom ERP Software in Mysuru | AdMark Digitals",
    metaDescription:
      "Custom ERP for stock, billing, approvals, and daily operations built for manufacturing, logistics, healthcare, and MSMEs.",
    whatItIs: [
      "An ERP brings inventory, orders, approvals, billing, and daily operations into one place so your team stops copying numbers between Excel files and WhatsApp chats.",
      "We build it around your real workflows, roles, and reports — instead of forcing your staff to bend around a bloated off-the-shelf tool.",
    ],
    whoNeedsIt: [
      { title: "Manufacturing", line: "Shop-floor jobs, raw material stock, and dispatch tracking." },
      { title: "Logistics & Fleet", line: "Trip sheets, vehicle logs, fuel, and branch reconciliation." },
      { title: "Healthcare & Clinics", line: "Patient records, billing, lab reports, and automated follow-ups." },
      { title: "Multi-branch MSMEs", line: "Centralised stock, staff permissions, and owner dashboards." },
    ],
    howItWorks: [
      { title: "Map your daily flow", line: "We sit with your team to trace every sheet, register, and handoff." },
      { title: "Build the core modules", line: "Stock, orders, billing, and role-based access shaped to your business." },
      { title: "Migrate & test with staff", line: "We move existing records cleanly and train the people who use it daily." },
      { title: "Launch & support", line: "Go live with ongoing updates as your team and branches grow." },
    ],
    builtFor: [
      { name: "Trust & Hope Radiology", logoSrc: "/clients/tahrad.webp", logoW: 359, logoH: 80, caseHref: "/#case-studies", note: "Hospital management system" },
      { name: "Safe Wheels Group", logoSrc: "/clients/safe-wheels.webp", logoW: 125, logoH: 80, caseHref: "/#case-studies", note: "Paperless operations" },
      { name: "Reliable Logistics Solutions", logoSrc: "/clients/reliable.webp", logoW: 262, logoH: 80, caseHref: "/work" },
      { name: "Avighna Speciality Ingredients", logoSrc: "/clients/avighna.webp", logoW: 103, logoH: 80, caseHref: "/work" },
      { name: "Spicetrip", logoSrc: "/clients/spicetrip.webp", logoW: 219, logoH: 80, caseHref: "/work" },
    ],
    results: [
      { number: "₹2L+", label: "Monthly operational savings", client: "Trust & Hope Radiology" },
      { number: "80%", label: "Reduction in manual staff work", client: "Trust & Hope Radiology" },
      { number: "0 paper", label: "Daily paper dependency removed", client: "Safe Wheels Group" },
    ],
    testimonials: [
      {
        quote: "The ERP they built saved us four hours a day in week one. By month three it had paid for itself.",
        author: "Founder",
        role: "Logistics startup",
      },
    ],
    // TODO(erp screens): add up to 3 real ERP screenshots in /public/work/ and list them here.
    screens: [],
    faqs: [
      {
        q: "Can we start with one department and expand later?",
        a: "Yes. Most teams start with the biggest bottleneck — usually stock, billing, or approvals — and add modules once staff are comfortable.",
      },
      {
        q: "Can you import our existing Excel data?",
        a: "Yes. We clean and migrate your current customer, inventory, and pricing sheets before launch so your team doesn't start from zero.",
      },
    ],
  },
  {
    slug: "crm",
    pillar: "operate",
    category: "Operate",
    name: "CRM",
    shortLine: "Every lead and follow-up in one place, instead of a shared inbox.",
    promise: "Stop losing enquiries in WhatsApp chats and spreadsheets — track every lead from first call to close.",
    metaTitle: "Custom CRM Software | AdMark Digitals",
    metaDescription:
      "Custom CRM software with lead capture, follow-up reminders, and WhatsApp integration for growing sales teams.",
    whatItIs: [
      "A clean CRM built for how Indian sales teams actually sell — capturing enquiries from your website, ads, phone calls, and WhatsApp in one pipeline.",
      "Every salesperson sees who to call today, and founders see which lead sources actually close.",
    ],
    whoNeedsIt: [
      { title: "Real Estate & Builders", line: "Site visits, broker leads, unit availability, and follow-up reminders." },
      { title: "Events & Hospitality", line: "Enquiry tracking, quote versions, and booking confirmations." },
      { title: "B2B Services", line: "Multi-stage deals, proposals, and renewal reminders." },
      { title: "Distributors & Dealers", line: "Repeat orders, territory accounts, and payment follow-ups." },
    ],
    howItWorks: [
      { title: "Connect lead sources", line: "Meta and Instagram ads, your WhatsApp lead bot, and website forms flow straight in." },
      { title: "Assign & follow up", line: "Each lead gets an owner, status, and next-call reminder." },
      { title: "Send quotes faster", line: "Track proposals and keep every note tied to the client record." },
      { title: "Review conversion", line: "See which campaigns and reps turn enquiries into revenue." },
    ],
    builtFor: [
      { name: "Srivatsanika Events", logoSrc: "/clients/srivatsanka.webp", logoW: 126, logoH: 80, caseHref: "/#case-studies", note: "WhatsApp lead bot into CRM" },
      { name: "Alliance Square Properties", logoSrc: "/clients/alliance-square.webp", logoW: 296, logoH: 80, caseHref: "/work" },
      { name: "BLX Realty", logoSrc: "/clients/blx.webp", logoW: 118, logoH: 80, caseHref: "/work", note: "Meta and Instagram leads into CRM" },
      { name: "Kapila Riverfront", logoSrc: "/clients/kapila.webp", logoW: 206, logoH: 80, caseHref: "/work" },
    ],
    // TODO(crm results): add verified client numbers when approved for publication.
    results: [],
    // TODO(crm testimonials): add product-specific client quotes when approved.
    testimonials: [],
    // TODO(crm screens): add up to 3 real CRM screenshots.
    screens: [],
    faqs: [
      {
        q: "Will our sales team actually use it?",
        a: "We keep screens minimal and mobile-friendly so updating a lead takes two taps instead of ten form fields.",
      },
      {
        q: "Can it connect to WhatsApp and our website forms?",
        a: "Yes. New enquiries from your website, ads, or WhatsApp can create a lead automatically with full source tracking.",
      },
    ],
  },
  {
    slug: "billing-accounting",
    pillar: "operate",
    category: "Operate",
    name: "Billing & Accounting",
    shortLine: "Invoices, tax and monthly books without a second spreadsheet.",
    promise: "Generate GST-ready invoices, track dues, and close monthly books without double entry.",
    metaTitle: "Custom Billing & Accounting Software | AdMark Digitals",
    metaDescription:
      "Custom invoicing, GST billing, rent/subscription ledgers, cash books, and monthly expense tracking built for Indian businesses.",
    whatItIs: [
      "Custom billing and accounting tools built for businesses whose pricing, recurring rent, or multi-owner splits don't fit generic templates.",
      "From automated invoice emails and GST summaries to cash books and bank-statement tracking, everything stays reconciled in one place.",
    ],
    whoNeedsIt: [
      { title: "Property & Rent Management", line: "Multi-owner properties, recurring rent invoices, and monthly bills." },
      { title: "Clinics & Labs", line: "Fast counter billing, daily collections, and doctor payouts." },
      { title: "Service & Retainer Firms", line: "Milestone invoices, payment reminders, and GST reports." },
      { title: "Wholesale & Distribution", line: "Credit limits, party ledgers, and overdue alerts." },
    ],
    howItWorks: [
      { title: "Define billing rules", line: "Taxes, recurring schedules, splits, and invoice templates." },
      { title: "Automate invoices", line: "Issue PDF invoices and email/WhatsApp reminders on time." },
      { title: "Track cash & expenses", line: "Log receipts, bank statements, and monthly expenses in one ledger." },
      { title: "Share clean books", line: "Give your CA or tax accountant dedicated read/export access." },
    ],
    builtFor: [
      { name: "Rent Flow", caseHref: "/work", note: "Multi-owner rent & GST ledger" },
      { name: "Trust & Hope Radiology", logoSrc: "/clients/tahrad.webp", logoW: 359, logoH: 80, caseHref: "/#case-studies" },
      { name: "Atharva Associates", logoSrc: "/clients/atharva.webp", logoW: 146, logoH: 80, caseHref: "/work" },
      { name: "Ganesh Inc.", logoSrc: "/clients/ganesh.webp", logoW: 91, logoH: 80, caseHref: "/work" },
    ],
    // TODO(billing results): add verified numbers when approved.
    results: [],
    // TODO(billing testimonials): add client quotes when approved.
    testimonials: [],
    // TODO(billing screens): add up to 3 real billing screenshots.
    screens: [],
    faqs: [
      {
        q: "Can our CA or accountant get their own login?",
        a: "Yes. We build role-based accounts for GST/tax users so your accountant can pull monthly statements without touching operational data.",
      },
      {
        q: "Does it support recurring invoices and reminders?",
        a: "Yes — scheduled invoices, on-time email/WhatsApp dispatch, and overdue tracking can all be automated.",
      },
    ],
  },
  {
    slug: "websites",
    pillar: "build",
    category: "Build",
    name: "Websites & Digital Platforms",
    shortLine: "Modern, fast and conversion-focused websites for growing businesses.",
    promise: "Fast, conversion-focused websites engineered to turn ad clicks and searches into real enquiries.",
    metaTitle: "Business Websites & Web Development | AdMark Digitals",
    metaDescription:
      "Fast, SEO-ready, conversion-focused business websites engineered for founders, MSMEs, and growing brands.",
    whatItIs: [
      "We design and engineer custom business websites from scratch — focused on speed, mobile readability, search visibility, and clear paths to enquiry.",
      "No bloated page builders or slow templates: clean code that loads fast on Indian mobile networks and converts paid and organic traffic.",
    ],
    whoNeedsIt: [
      { title: "Founders & Startups", line: "Launch-ready positioning that builds credibility from day one." },
      { title: "Real Estate & Infrastructure", line: "Project showcases built to capture site-visit enquiries." },
      { title: "Events, Decor & Hospitality", line: "Visual portfolios that turn browsers into WhatsApp bookings." },
      { title: "B2B & Manufacturing", line: "Clear capability pages that rank in search and win RFQs." },
    ],
    howItWorks: [
      { title: "Structure & messaging", line: "Define what visitors need to see and the exact enquiry path." },
      { title: "Design & prototype", line: "Build a crisp visual direction tailored to your brand." },
      { title: "Engineer for speed & SEO", line: "Clean semantic HTML, metadata, schema, and mobile polish." },
      { title: "Launch & measure", line: "Connect analytics, UTM tracking, and WhatsApp/form lead capture." },
    ],
    builtFor: [
      { name: "Dronark Aerospace", caseHref: "/work", note: "Aerospace brand website" },
      { name: "Vivid Infrastructures", caseHref: "/work", note: "Real estate website" },
      { name: "Naidile", caseHref: "/work", note: "Brand website" },
      { name: "Nandini Decor", caseHref: "/work", note: "Decor portfolio" },
      { name: "Open Jeep Tours", logoSrc: "/clients/open-jeep.webp", logoW: 71, logoH: 80, caseHref: "/work" },
    ],
    results: [
      { number: "30+", label: "Production websites delivered", client: "Across India" },
      { number: "56+", label: "Total digital projects shipped", client: "AdMark Digitals" },
    ],
    testimonials: [
      {
        quote: "Everything was perfect from the first design. The website looks great and the team's follow-up was excellent. We couldn't be happier with the results.",
        author: "Vivid Infrastructures",
        role: "Mysuru",
      },
      {
        quote: "Professional execution with a strong understanding of our brand vision. Clean, modern, and delivered on time.",
        author: "Naidile",
        role: "Client",
      },
    ],
    // TODO(website screens): add real website screenshots when available.
    screens: [],
    faqs: [
      {
        q: "Do you set up SEO and ad tracking on the site?",
        a: "Yes. Every build includes clean metadata, structured data, fast mobile performance, and UTM/analytics wiring for ad campaigns.",
      },
      {
        q: "Will we be able to update text and pages later?",
        a: "Yes. We structure copy and media cleanly so updates are quick, and we offer ongoing support whenever you want new sections.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    pillar: "build",
    category: "Build",
    name: "Mobile Apps",
    shortLine: "Custom mobile apps for your business and customers.",
    promise:
      "Driver and sales apps for fleet management and logistics: check-in, check-out, delivery, and dispatch from the phone.",
    metaTitle: "Fleet & Logistics Mobile Apps | AdMark Digitals",
    metaDescription:
      "Internal mobile apps for fleet management and logistics: driver check-in and check-out, deliveries, dispatch, and field sales, built on our SaaS platform.",
    whatItIs: [
      "Drivers, fieldwork teams, and sales reps do their daily work from their phones. We build the apps that log each check-in, check-out, delivery, and dispatch, and send those updates straight to the management dashboard.",
      "These are internal apps built on our SaaS platform first. Two are in testing with Asian Apex and Safe Wheels, and two are in development for Alliance Square and REXU.",
    ],
    whoNeedsIt: [
      { title: "Sales Representatives", line: "Visits, orders, and follow-ups logged from the phone in the field." },
      { title: "Fieldwork Teams", line: "Check-ins, job updates, and proof captured on site." },
      { title: "Logistics & Fleet Management", line: "Driver check-in, check-out, delivery, and dispatch in one app." },
      { title: "Fleet Owners & Managers", line: "Live view of drivers, trips, and deliveries as they happen." },
    ],
    howItWorks: [
      { title: "Map the daily run", line: "Trace each check-in, check-out, delivery, and dispatch step with the team." },
      { title: "Build the core flows", line: "Driver and sales screens with large tap targets and only the actions used every day." },
      { title: "Test with the team", line: "Run the app with real staff, then refine screens, roles, and rules." },
      { title: "Connect to the dashboard", line: "Send every job, visit, and delivery update straight to management reporting." },
    ],
    builtFor: [
      { name: "REXU", logoSrc: "/clients/rexu.webp", logoW: 389, logoH: 80, caseHref: "/work", note: "Internal fleet app for drivers, in development" },
      { name: "Safe Wheels Group", logoSrc: "/clients/safe-wheels.webp", logoW: 125, logoH: 80, caseHref: "/#case-studies", note: "Internal driver app, in testing" },
      { name: "Asian Apex & Co.", logoSrc: "/clients/asian-apex.webp", logoW: 97, logoH: 80, caseHref: "/work", note: "Internal sales app, in testing" },
      { name: "Alliance Square Properties", logoSrc: "/clients/alliance-square.webp", logoW: 296, logoH: 80, caseHref: "/work", note: "Internal sales app, in development" },
    ],
    // TODO(mobile-apps testimonials): add app-specific client quotes when approved.
    results: [
      { number: "4", label: "Internal mobile apps", client: "Fleet, logistics, and sales teams" },
      { number: "2", label: "In testing", client: "Asian Apex and Safe Wheels" },
      { number: "2", label: "In development", client: "Alliance Square and REXU" },
    ],
    resultsTitle: { text: "Where our internal apps stand today.", accent: "stand today." },
    testimonials: [],
    // TODO(mobile-apps screens): add real driver and sales app screenshots when available.
    screens: [],
    faqs: [
      {
        q: "Will drivers and sales reps need much training?",
        a: "Not much. Screens are built around the few actions people do every day, such as checking in, checking out, logging a delivery, or logging a visit.",
      },
      {
        q: "Can managers see what drivers are doing as it happens?",
        a: "Yes. Check-ins, check-outs, deliveries, and dispatch updates appear on the management dashboard as they are logged.",
      },
    ],
  },
  {
    slug: "whatsapp-automation",
    pillar: "automate",
    category: "Automate",
    name: "WhatsApp Business Automation",
    shortLine: "Automate sales, bookings and customer support on WhatsApp.",
    promise: "Reply in seconds, qualify leads, confirm bookings, and send updates automatically on WhatsApp.",
    metaTitle: "WhatsApp Business Automation | AdMark Digitals",
    metaDescription:
      "Automate lead qualification, appointment bookings, invoices, and customer support on WhatsApp integrated with your CRM or ERP.",
    whatItIs: [
      "Your customers already live on WhatsApp. We connect WhatsApp directly to your CRM, ERP, or booking system so routine replies, confirmations, and reminders run automatically.",
      "Your team steps in only when a real human conversation is needed — with full context already captured.",
    ],
    whoNeedsIt: [
      { title: "Clinics & Hospitals", line: "Appointment booking, report dispatch, and visit reminders." },
      { title: "Real Estate & Events", line: "Instant brochure delivery, lead qualification, and site-visit slots." },
      { title: "Service Businesses", line: "Automated quote intake, status updates, and feedback requests." },
      { title: "E-commerce & Distributors", line: "Order confirmations, dispatch alerts, and invoice PDFs." },
    ],
    howItWorks: [
      { title: "Map the conversation", line: "Identify the repetitive questions, bookings, and alerts to automate." },
      { title: "Connect official API", line: "Wire WhatsApp to your CRM, ERP, or Google Sheets cleanly." },
      { title: "Set human handoff", line: "Route qualified leads or complex queries straight to your staff." },
      { title: "Track & refine", line: "Monitor response times, lead drop-offs, and conversion rates." },
    ],
    builtFor: [
      { name: "Kapila Riverfront", logoSrc: "/clients/kapila.webp", logoW: 206, logoH: 80, caseHref: "/work", note: "Room booking on WhatsApp" },
      { name: "Srivatsanika Events", logoSrc: "/clients/srivatsanka.webp", logoW: 126, logoH: 80, caseHref: "/#case-studies", note: "Event enquiries on WhatsApp" },
      { name: "MTM Mysuru Travel Mart", caseHref: "/work", note: "Event enquiries on WhatsApp" },
    ],
    // TODO(whatsapp results): add verified response-time / conversion metrics when approved.
    results: [],
    // TODO(whatsapp testimonials): add client quotes when approved.
    testimonials: [],
    // TODO(whatsapp screens): add up to 3 real workflow/chat screenshots.
    screens: [],
    faqs: [
      {
        q: "Does this use the official WhatsApp Business API?",
        a: "Yes. We integrate using official API workflows so your business number stays compliant and reliable.",
      },
      {
        q: "Can my team still reply manually whenever needed?",
        a: "Yes. Automation handles the repetitive first steps and hands off smoothly to your team the moment a human reply is needed.",
      },
    ],
  },
];

export const SERVICE_PAGES: readonly ServicePageItem[] = [
  ...CORE_SERVICE_PAGES,
  ...EXTENDED_SERVICE_PAGES,
];

export function getServicePageBySlug(slug: string): ServicePageItem | undefined {
  return SERVICE_PAGES.find((item) => item.slug === slug);
}

export function getServicesByPillar(pillar: ServicePillarId): readonly ServicePageItem[] {
  return SERVICE_PAGES.filter((item) => item.pillar === pillar);
}
