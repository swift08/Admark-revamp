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
    summary: "Consulting, websites, and mobile apps, each built for that business.",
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
  {
    problem: "Disconnected data",
    solution: "Business Intelligence",
    slug: "business-intelligence",
  },
  { problem: "Inventory uncertainty", solution: "AI Inventory", slug: "ai-inventory" },
  { problem: "Manual inspection", solution: "Computer Vision", slug: "quality-inspection" },
  { problem: "Uncoordinated field", solution: "FieldOps", slug: "fieldops" },
  { problem: "High call volume", solution: "Voice AI", slug: "voice-ai" },
  { problem: "Disconnected software", solution: "Integration Layer", slug: "system-integration" },
];

export type ServiceStep = {
  title: string;
  line: string;
  /** Optional bullets for this step (used by ERP, Q103). */
  points?: readonly string[];
  /** Optional: who does this step (used by ERP, Q103). */
  responsible?: string;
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

/** Optional page sections. A page without them simply does not show them. */
export type ServiceProblems = {
  title: string;
  accent: string;
  items: readonly string[];
};

export type ServiceScope = {
  intro: string;
  included: readonly { title: string; items: readonly string[] }[];
  excluded: readonly string[];
  excludedNote: string;
};

export type ServiceModules = {
  /** Optional heading override (CRM uses its own wording). */
  title?: string;
  accent?: string;
  intro: string;
  items: readonly { name: string; availability: string }[];
  note: string;
};

export type ServiceTechnology = {
  tools: readonly string[];
  toolsNote: string;
  integrations: readonly string[];
  integrationsNote: string;
};

export type ServiceDeployment = {
  options: readonly { title: string; points: readonly string[] }[];
  note: string;
};

export type ServicePricing = {
  title: string;
  accent: string;
  intro: string;
  factors: readonly string[];
  timeline: string;
};

export type ServiceSupport = {
  title: string;
  accent: string;
  options: readonly { title: string; body: string }[];
  note: string;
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
  /** Optional sections, shown only when present. */
  problems?: ServiceProblems;
  /** Heading for the "How it works" section when the step count is not four. */
  processHeading?: { text: string; accent: string };
  /** Optional H1 override for the hero. Defaults to "{name}: {shortLine}". */
  h1?: { text: string; accent: string };
  /** Typical decision-makers, shown under "Who it is for". */
  decisionMakers?: string;
  scope?: ServiceScope;
  modules?: ServiceModules;
  technology?: ServiceTechnology;
  deployment?: ServiceDeployment;
  pricing?: ServicePricing;
  support?: ServiceSupport;
  /** Supporting line under the final call to action. */
  ctaSupport?: string;
  /**
   * Shown under the hero when we can build this for a client but have not delivered it yet.
   * Never imply a ready-made product or a live deployment in the page copy when this is set.
   */
  buildStatus?: { label: string; note: string };
  /** Pages this one links to, instead of the automatic list. Only pages that exist. */
  related?: readonly { name: string; slug: string }[];
};

const CORE_SERVICE_PAGES: readonly ServicePageItem[] = [
  {
    slug: "erp",
    pillar: "operate",
    category: "Operate",
    name: "ERP",
    shortLine: "One system for stock, billing and the work your team does every day.",
    promise:
      "Connect your business operations through a custom ERP system designed around the way your business actually works.",
    metaTitle: "Custom ERP Software Mysuru & India | Admark Digitals",
    metaDescription:
      "Custom ERP software for inventory, sales, purchasing, billing, production and dispatch, built in Mysuru for growing businesses across India.",
    whatItIs: [
      "An ERP brings inventory, orders, approvals, billing and daily operations into one place, so your team stops copying numbers between Excel files and WhatsApp chats.",
      "We first understand how your business runs, then build the system around your real workflows, roles and reports. If an ERP is not the right answer, we will say so.",
    ],
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: [
        "We are using different software for every department, and nothing is connected.",
        "We don't have a clear picture of what's happening across the business.",
        "We are still managing important operations through Excel and manual processes.",
        "We cannot properly track inventory, orders, purchases and dispatch in one place.",
        "We spend too much time collecting information and preparing reports.",
        "Our departments don't have a common system to work with.",
      ],
    },
    whoNeedsIt: [
      {
        title: "Manufacturing",
        line: "Production, inventory, procurement and dispatch for small and medium manufacturers.",
      },
      {
        title: "Wholesale & distribution",
        line: "Sales, purchasing, stock, suppliers and deliveries in one system.",
      },
      {
        title: "Logistics & transport",
        line: "Dispatch, operational workflows, vehicles and transactions.",
      },
      {
        title: "Growing MSMEs",
        line: "For businesses outgrowing spreadsheets, disconnected software and manual processes.",
      },
      {
        title: "Multi-department organisations",
        line: "Sales, finance, HR, inventory and operations connected through one system.",
      },
    ],
    decisionMakers:
      "Founders, business owners, Managing Directors, COOs, Operations Managers and Finance Managers.",
    howItWorks: [
      {
        title: "Initial consultation",
        line: "Understand the business and its operational challenges.",
        points: [
          "Understand the business, objectives and current operational challenges.",
          "Identify whether an ERP is the appropriate solution.",
        ],
        responsible: "Admark consulting team and client stakeholders.",
      },
      {
        title: "Business analysis and discovery",
        line: "Study how the work really gets done today.",
        points: [
          "Study existing workflows, departments, processes and systems.",
          "Identify operational bottlenecks and requirements.",
        ],
        responsible: "Admark and relevant client department representatives.",
      },
      {
        title: "Solution planning and proposal",
        line: "Agree the modules, scope and plan in writing.",
        points: [
          "Define modules, features, integrations, deliverables and project scope.",
          "Prepare the technical approach, quotation and implementation plan.",
        ],
        responsible: "Admark.",
      },
      {
        title: "Design and development",
        line: "Build the system around the approved workflows.",
        points: [
          "Design the system around approved workflows.",
          "Develop modules, dashboards, permissions and integrations.",
        ],
        responsible: "Admark engineering team.",
      },
      {
        title: "Testing and client review",
        line: "Check that it works the way your team works.",
        points: [
          "Test workflows and validate system functionality.",
          "Review the implementation with the client's designated users.",
          "Resolve identified issues before deployment.",
        ],
        responsible: "Admark and client representatives.",
      },
      {
        title: "Deployment and handover",
        line: "Go live, with access, training and documentation.",
        points: [
          "Deploy the approved system to the agreed cloud or on-premise environment.",
          "Configure access and provide agreed training and documentation.",
        ],
        responsible: "Admark.",
      },
      {
        title: "Post-launch support",
        line: "Support as agreed in the project.",
        points: ["Provide the agreed support and maintenance arrangement."],
        responsible: "Admark support and engineering team.",
      },
    ],
    processHeading: {
      text: "From first contact to launch, in seven steps.",
      accent: "seven steps.",
    },
    scope: {
      intro:
        "Admark develops custom ERP systems based on each client's operational requirements. Depending on the approved project scope, an implementation can include:",
      included: [
        {
          title: "Business analysis and planning",
          items: [
            "Business process discovery and workflow mapping.",
            "Requirements gathering and ERP architecture.",
            "Module planning and implementation strategy.",
          ],
        },
        {
          title: "ERP development",
          items: [
            "Custom ERP application development.",
            "Centralised administration and role-based access.",
            "Department-specific modules.",
            "Operational dashboards and reports.",
            "Custom workflows and business rules.",
          ],
        },
        {
          title: "Integrations and implementation",
          items: [
            "Third-party API integrations.",
            "Data migration, where technically feasible and included in the scope.",
            "Testing and deployment.",
            "User training and documentation.",
            "System handover.",
          ],
        },
      ],
      excluded: [
        "Third-party software subscription fees and API charges.",
        "Hosting, domain and infrastructure expenses.",
        "Hardware procurement and installation.",
        "External accounting, tax or regulatory certification.",
        "Data migration from unsupported or inaccessible systems.",
        "Features outside the approved project scope.",
        "Major changes requested after scope approval.",
        "Ongoing maintenance beyond the agreed support arrangement.",
      ],
      excludedNote:
        "Unless explicitly included in the project agreement. Additional requirements can be evaluated and quoted separately. The exact modules, integrations, reports, training and implementation responsibilities are agreed before development.",
    },
    modules: {
      intro:
        "Admark can develop these modules as part of a custom ERP project. Modules are chosen for each client and are not automatically included in every implementation.",
      items: [
        { name: "Inventory management", availability: "Available" },
        { name: "Sales and order management", availability: "Available" },
        { name: "Purchase and procurement", availability: "Available" },
        { name: "Billing and invoicing", availability: "Available" },
        { name: "GST workflows", availability: "Not a standard module. Assessed separately." },
        { name: "Production management", availability: "Available" },
        { name: "HR and employee management", availability: "Available" },
        { name: "Dispatch and logistics", availability: "Available" },
        { name: "Reports and dashboards", availability: "Available" },
      ],
      note: "Available means Admark can develop the module as part of a scoped custom ERP project. It does not mean every module is a ready-made product or included in the base price.",
    },
    technology: {
      tools: [
        "React and Next.js for web interfaces",
        "Node.js for backend development",
        "PostgreSQL and Supabase for database and backend infrastructure",
        "MongoDB and Firebase where appropriate",
        "APIs and integration services for connecting external systems",
      ],
      toolsNote:
        "The final stack is chosen for each project. Not every ERP project uses all of these.",
      integrations: [
        "Accounting and financial software",
        "CRM platforms",
        "Payment gateways",
        "Websites and booking platforms",
        "WhatsApp and communication services",
        "Inventory and operational systems",
        "Other business applications with accessible APIs",
      ],
      integrationsNote:
        "Each integration is evaluated individually. An integration is not ready-made or officially supported unless it has been implemented and tested.",
    },
    deployment: {
      options: [
        {
          title: "Cloud deployment",
          points: [
            "Hosted on an agreed cloud infrastructure.",
            "Accessible over the internet, subject to user permissions and connectivity.",
            "Hosting arrangements and infrastructure costs agreed with the client.",
          ],
        },
        {
          title: "On-premise deployment",
          points: [
            "Deployed within the client's own infrastructure or server environment.",
            "Suitable where the client needs more control over its hosting environment.",
            "Infrastructure, maintenance and access responsibilities agreed before deployment.",
          ],
        },
      ],
      note: "The hosting provider, server ownership, data location, backup arrangements and infrastructure responsibilities are documented for each project.",
    },
    support: {
      title: "Support after launch.",
      accent: "after launch.",
      options: [
        {
          title: "Project-based support",
          body: "Support for an agreed period after deployment, covering the deliverables and conditions in the project agreement.",
        },
        {
          title: "Ongoing maintenance",
          body: "A separate arrangement for continued support, with scope, duration, pricing and response expectations agreed with the client.",
        },
      ],
      note: "Support may cover bug fixes, technical assistance, system maintenance and agreed updates. Coverage and commercial terms are project-specific.",
    },
    ctaSupport:
      "Tell us how your business operates, what challenges you're facing and what you want to improve. We'll help you explore whether a custom ERP system is the right solution.",
    related: [
      { name: "Business Technology Consulting", slug: "consulting" },
      { name: "Custom Software Development", slug: "digital-solutions" },
      { name: "CRM Development", slug: "crm" },
      { name: "Inventory Management Software", slug: "ai-inventory" },
      { name: "API and System Integrations", slug: "system-integration" },
      { name: "Reporting and Business Intelligence", slug: "business-intelligence" },
    ],
    // Q109, Q110, Q111, Q108: no verified results, no approved quote, no approved logos and no approved screenshots yet.
    builtFor: [],
    results: [],
    testimonials: [],
    // TODO(erp screens): add real ERP screenshots once approved (Q108).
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
    shortLine: "Every lead, customer and follow-up in one connected system.",
    promise:
      "Organise your leads, manage customer relationships and bring your sales process into one connected system.",
    h1: { text: "Custom CRM Systems That Keep Your Business Connected.", accent: "Connected." },
    metaTitle: "Custom CRM Software Development Mysuru & India | Admark",
    metaDescription:
      "Custom CRM software for leads, sales pipelines, real estate, hospitality and WhatsApp follow-ups. Built in Mysuru for growing businesses across India.",
    whatItIs: [
      "Admark does not install a ready-made CRM and ask your team to adapt to it. We study how enquiries come in, how your team handles them, where leads get missed and how customers move through your sales process. Then we build the CRM around that.",
      "The result is one place for leads, customer history, follow-ups and sales activity, with reports that show where enquiries convert and where they stall.",
    ],
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: [
        "We receive enquiries from different places, but we don't have one place to manage them.",
        "Our sales team forgets to follow up with potential customers.",
        "We don't know which leads are being converted and which ones are being lost.",
        "Customer information is scattered across spreadsheets, calls and WhatsApp conversations.",
        "We cannot properly track our sales team's performance.",
        "We don't have a clear picture of our sales pipeline.",
      ],
    },
    whoNeedsIt: [
      {
        title: "Small and medium-sized businesses",
        line: "Enquiries managed through spreadsheets, WhatsApp and disconnected tools.",
      },
      {
        title: "Travel and hospitality",
        line: "Travel agencies, hotels, resorts and event companies managing enquiries, bookings and customer relationships.",
      },
      {
        title: "Real estate",
        line: "Property consultants, developers and agencies handling many leads and long sales cycles.",
      },
      {
        title: "Service-based businesses",
        line: "Companies managing enquiries, sales pipelines, quotations and follow-ups.",
      },
      {
        title: "Growing sales teams",
        line: "Organisations that need clear visibility of lead ownership, sales activity and conversions.",
      },
    ],
    decisionMakers:
      "Founders, business owners, Sales Managers, Marketing Managers, Operations Managers and Customer Relationship Managers.",
    processHeading: {
      text: "From first conversation to launch, in seven steps.",
      accent: "seven steps.",
    },
    howItWorks: [
      {
        title: "Initial consultation",
        line: "Understand how the business receives, manages and converts enquiries.",
        points: ["Identify the current sales and customer-management challenges."],
        responsible: "Admark consulting team and client stakeholders.",
      },
      {
        title: "Business analysis and discovery",
        line: "Map lead sources, sales stages, customer journeys and follow-up processes.",
        points: ["Identify user roles, reporting requirements and integrations."],
        responsible: "Admark and relevant client representatives.",
      },
      {
        title: "Solution planning and proposal",
        line: "Define CRM modules, workflows, features and integrations.",
        points: ["Prepare the technical approach, quotation and implementation plan."],
        responsible: "Admark.",
      },
      {
        title: "Design and development",
        line: "Design the CRM around the approved business workflows.",
        points: [
          "Develop lead management, customer records, sales pipelines, dashboards and integrations.",
        ],
        responsible: "Admark engineering team.",
      },
      {
        title: "Testing and client review",
        line: "Test lead flows, permissions, reports and integrations.",
        points: [
          "Review the system with the client's team.",
          "Resolve identified issues before deployment.",
        ],
        responsible: "Admark and client representatives.",
      },
      {
        title: "Deployment and handover",
        line: "Deploy the CRM to the agreed hosting environment.",
        points: ["Configure users and permissions.", "Provide agreed training and documentation."],
        responsible: "Admark.",
      },
      {
        title: "Post-launch support",
        line: "Provide support and maintenance according to the agreed arrangement.",
        responsible: "Admark support and engineering team.",
      },
    ],
    scope: {
      intro:
        "Admark develops CRM systems around each business's sales and customer-management workflows. Depending on the approved project scope, a custom CRM can include the modules below. The final features are set during business discovery and documented in the approved project scope.",
      included: [
        {
          title: "Lead management",
          items: [
            "Centralised lead and enquiry management.",
            "Lead creation, capture and assignment.",
            "Lead status and pipeline tracking.",
            "Lead source tracking.",
            "Lead ownership and sales team management.",
          ],
        },
        {
          title: "Customer management",
          items: [
            "Centralised customer records.",
            "Customer interaction and activity history.",
            "Customer and supplier directories, where relevant.",
            "Searchable customer information.",
          ],
        },
        {
          title: "Sales and follow-up",
          items: [
            "Follow-up tracking and task management.",
            "Sales pipeline management.",
            "Lead conversion tracking.",
            "Quotations and package management, where required.",
            "Sales activity monitoring.",
          ],
        },
        {
          title: "Reports and administration",
          items: [
            "Lead and sales reports.",
            "Payment and collection reports, where applicable.",
            "Custom reports based on business requirements.",
            "User roles and permissions.",
            "Administrative dashboards.",
          ],
        },
        {
          title: "Implementation",
          items: [
            "Custom workflows and business rules.",
            "Third-party API integrations.",
            "Excel data import, where supported by the source format.",
            "Testing and deployment.",
            "User training and documentation.",
            "System handover.",
          ],
        },
      ],
      excluded: [
        "Third-party software subscriptions and API charges.",
        "Bulk WhatsApp messaging infrastructure or campaign management.",
        "Meta advertising campaign management.",
        "External telephony or call-centre infrastructure.",
        "Accounting, bookkeeping, GST filing or statutory financial management.",
        "Features outside the approved project scope.",
        "Data migration from unsupported or inaccessible systems.",
        "Hosting and infrastructure costs unless included in the agreement.",
        "Ongoing maintenance beyond the agreed support arrangement.",
      ],
      excludedNote:
        "A CRM payment-tracking module is not a complete accounting or financial management system.",
    },
    modules: {
      title: "Reminders, scoring, quotes and reports, as needed.",
      accent: "as needed.",
      intro:
        "These capabilities can be included according to the client's requirements. The final combination is agreed during discovery.",
      items: [
        { name: "Lead assignment", availability: "Available" },
        { name: "Lead status and pipeline tracking", availability: "Available" },
        { name: "Follow-up tracking", availability: "Available" },
        { name: "Follow-up reminders", availability: "Can be developed or configured as required" },
        { name: "Lead scoring", availability: "Custom development, subject to requirements" },
        { name: "Quotations", availability: "Can be included as a custom module" },
        { name: "Lead reports", availability: "Available" },
        { name: "Sales reports", availability: "Available" },
        {
          name: "Payment and collection reports",
          availability: "Available where the relevant payment module is included",
        },
        { name: "Custom dashboards", availability: "Available" },
      ],
      note: "'Available' means Admark can build it within a scoped CRM project. It is not a ready-made feature included in every CRM implementation. Do not assume lead scoring, automated reminders or quotation generation are included by default.",
    },
    technology: {
      tools: [
        "Next.js and React for web interfaces.",
        "Node.js and Python for backend development and business logic, depending on the project.",
        "PostgreSQL and other database technologies, depending on requirements.",
        "AWS and VPS infrastructure for hosting and deployment.",
        "APIs and integration services for connecting external platforms.",
      ],
      toolsNote:
        "The final technology stack is selected for each project's requirements. Not every CRM implementation uses all of these technologies.",
      integrations: [
        "Meta Lead Ads API, for fetching lead information.",
        "Razorpay, for payment-related workflows.",
        "Flight booking APIs.",
        "Hotel booking APIs.",
        "Excel import for structured lead and customer data.",
        "Other third-party business applications with accessible APIs.",
      ],
      integrationsNote:
        "Lead channels: manual entry, Excel imports, website enquiries where connected through forms or APIs, and Meta Lead Ads. WhatsApp Business, phone and telephony systems, Instagram and email can be evaluated for integration. Each integration is assessed and included in the project scope separately, and none is ready-made across every CRM project. Third-party subscriptions, provider charges and API access fees are separate unless explicitly included in the quotation.",
    },
    ctaSupport:
      "Tell us how you currently manage enquiries, customers and sales follow-ups. We'll help you understand how a custom CRM can improve your business process.",
    related: [
      { name: "Business Technology Consulting", slug: "consulting" },
      { name: "Custom Software Development", slug: "digital-solutions" },
      { name: "ERP Development", slug: "erp" },
      { name: "WhatsApp Automation", slug: "whatsapp-automation" },
      { name: "API and System Integrations", slug: "system-integration" },
      { name: "Reporting and Business Intelligence", slug: "business-intelligence" },
    ],
    builtFor: [
      {
        name: "Srivatsanka Events",
        logoSrc: "/clients/srivatsanka.webp",
        logoW: 126,
        logoH: 80,
        caseHref: "/#case-studies",
        note: "WhatsApp lead bot into CRM",
      },
      {
        name: "BLX Realty",
        logoSrc: "/clients/blx.webp",
        logoW: 118,
        logoH: 80,
        caseHref: "/work",
        note: "Meta and Instagram leads into CRM",
      },
    ],
    // Q109 and Q110: no approved CRM results or client quote yet. Q108: no approved screenshots yet.
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Will our sales team actually use it?",
        a: "We keep screens minimal and mobile-friendly so updating a lead takes two taps instead of ten form fields.",
      },
      {
        q: "Can it connect to WhatsApp and our website forms?",
        a: "Yes. Website forms, WhatsApp and Excel imports can be connected in your project, subject to each platform's API access. We confirm each connection during discovery.",
      },
    ],
  },
  {
    slug: "billing-accounting",
    pillar: "operate",
    category: "Operate",
    name: "Billing & Accounting",
    shortLine: "Invoices, payments, expenses and purchases in one connected system.",
    promise:
      "Simplify billing, track business finances and connect your financial workflows through software built around your operations.",
    h1: { text: "Billing Software Built Around Your Business.", accent: "Your Business." },
    metaTitle: "Custom Billing Software Mysuru & India | Admark Digitals",
    metaDescription:
      "Custom billing, invoicing and accounting software for GST, payments, expenses and property or business workflows. Built in Mysuru for teams in India.",
    whatItIs: [
      "Admark builds billing and accounting software around the way your business invoices customers, tracks payments, records expenses and manages purchases.",
      "Billing is connected to inventory, purchases and customer accounts, so the same figures appear across your team. Software does not replace your accountant. We build the system so your accountant or tax advisor gets clean, consistent records to work from.",
    ],
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: [
        "We are managing invoices and payments across different spreadsheets.",
        "We don't have a clear picture of how much money is pending from customers.",
        "Tracking purchases, expenses and sales separately takes too much time.",
        "We struggle to understand our business's financial position.",
        "Our billing, inventory and customer records are not connected.",
        "We need reports that help us understand what is happening financially.",
      ],
    },
    whoNeedsIt: [
      {
        title: "MSMEs and growing businesses",
        line: "Replacing manual billing, spreadsheets and disconnected financial processes.",
      },
      {
        title: "Retail and trading",
        line: "Managing sales, purchases, inventory, customer accounts and outstanding payments.",
      },
      {
        title: "Manufacturing",
        line: "Connected purchase, inventory, billing and financial workflows.",
      },
      {
        title: "Service-based businesses",
        line: "Agencies, consultants and service providers managing estimates, invoices, payments and customer accounts.",
      },
      {
        title: "Multi-department businesses",
        line: "Centralising billing, expenses, purchases and financial reporting.",
      },
    ],
    decisionMakers:
      "Founders, business owners, Finance Managers, Accountants, Operations Managers and Business Administrators.",
    processHeading: {
      text: "From first conversation to launch, in seven steps.",
      accent: "seven steps.",
    },
    howItWorks: [
      {
        title: "Initial consultation",
        line: "Understand the client's billing, accounting and financial workflows.",
        points: ["Identify existing systems and operational challenges."],
        responsible: "Admark consulting team and client stakeholders.",
      },
      {
        title: "Business analysis and discovery",
        line: "Map invoicing, payments, expenses, purchases, inventory and reporting requirements.",
        points: [
          "Understand tax requirements and existing accounting processes.",
          "Identify integrations and data migration needs.",
        ],
        responsible: "Admark and client finance and operations representatives.",
      },
      {
        title: "Solution planning and proposal",
        line: "Define modules, workflows, reports, integrations and project scope.",
        points: ["Prepare the technical approach, quotation and implementation plan."],
        responsible: "Admark.",
      },
      {
        title: "Design and development",
        line: "Design the system around approved financial workflows.",
        points: [
          "Develop billing, payment tracking, expense, purchase, inventory and reporting modules as scoped.",
          "Implement agreed integrations.",
        ],
        responsible: "Admark engineering team.",
      },
      {
        title: "Testing and client review",
        line: "Validate calculations, invoice formats, workflows, permissions and reports.",
        points: [
          "Test agreed integrations and compliance-related functionality.",
          "Review the system with the client's finance and operations teams.",
        ],
        responsible: "Admark and client representatives.",
      },
      {
        title: "Deployment and handover",
        line: "Deploy to the agreed cloud or on-premise environment.",
        points: ["Configure users and permissions.", "Provide agreed training and documentation."],
        responsible: "Admark.",
      },
      {
        title: "Post-launch support",
        line: "Provide project-based support or ongoing maintenance according to the agreed arrangement.",
        responsible: "Admark support and engineering team.",
      },
    ],
    scope: {
      intro:
        "Admark develops custom billing and accounting systems based on each client's financial and operational workflows. Depending on the approved project scope, the system can include the modules below. The final features, workflows, integrations and compliance requirements are agreed before development.",
      included: [
        {
          title: "Billing and invoicing",
          items: [
            "Sales invoice generation.",
            "Quotations and estimates.",
            "Tax calculations and configurable invoice fields.",
            "Customer billing records.",
            "Invoice status and payment tracking.",
          ],
        },
        {
          title: "Financial management",
          items: [
            "Payment tracking and outstanding dues.",
            "Expense management.",
            "Purchase records and purchase invoices.",
            "Customer and supplier accounts.",
            "Ledger-related workflows.",
            "Financial and sales reports.",
          ],
        },
        {
          title: "Inventory and operations",
          items: [
            "Inventory management linked to billing.",
            "Stock movement and purchase tracking.",
            "Product and service records.",
            "Business-specific billing workflows.",
          ],
        },
        {
          title: "Tax-related functionality",
          items: [
            "Configurable tax-related calculations and fields.",
            "E-way bill functionality, subject to the supported implementation and applicable requirements.",
            "E-invoicing (IRN) as a custom integration, subject to the authorised provider and project scope.",
          ],
        },
        {
          title: "Implementation",
          items: [
            "Custom workflows and business rules.",
            "Third-party API integrations.",
            "Data migration, where technically feasible and included in the scope.",
            "Testing and deployment.",
            "User training and documentation.",
            "System handover.",
          ],
        },
      ],
      excluded: [
        "Statutory audit and certification.",
        "Chartered accountant or tax consultant services.",
        "GST return filing and tax advisory.",
        "Government portal integration beyond the specifically agreed functionality.",
        "Third-party software subscriptions and API charges.",
        "Payment gateway transaction charges.",
        "Hosting, domain and infrastructure costs unless included in the agreement.",
        "Data migration from unsupported or inaccessible systems.",
        "Features outside the approved project scope.",
        "Ongoing maintenance beyond the agreed support arrangement.",
      ],
      excludedNote:
        "Software does not replace professional accounting, taxation or statutory compliance advice. GST return preparation and filing are assessed separately for each project.",
    },
    technology: {
      tools: [
        "React and Next.js for web interfaces.",
        "Node.js for backend development.",
        "PostgreSQL and Supabase for database and backend infrastructure.",
        "MongoDB and Firebase where appropriate.",
        "APIs and integration services for connecting external systems.",
      ],
      toolsNote:
        "The final technology stack is selected for each project. Not every implementation uses all of these technologies.",
      integrations: [
        "Accounting and bookkeeping software.",
        "Payment gateways.",
        "Inventory and ERP systems.",
        "CRM platforms.",
        "Websites and e-commerce platforms.",
        "Other business applications with accessible APIs.",
      ],
      integrationsNote:
        "Each integration is assessed individually. A named accounting package is not listed as a verified integration until it has been implemented and tested. Third-party subscriptions and API access fees are separate.",
    },
    ctaSupport:
      "Tell us how you currently manage billing, payments, expenses and financial records. We'll help you understand how a custom billing and accounting system can fit your business.",
    related: [
      { name: "ERP Development", slug: "erp" },
      { name: "CRM Development", slug: "crm" },
      { name: "Custom Software Development", slug: "digital-solutions" },
      { name: "Inventory Management Software", slug: "ai-inventory" },
      { name: "API and System Integrations", slug: "system-integration" },
      { name: "Business Technology Consulting", slug: "consulting" },
    ],
    // Q111: no billing client is confirmed in the answers, so none is shown.
    builtFor: [],
    // Q109 and Q110: no approved results or client quote. Q108: no approved screenshots.
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can our accountant or tax advisor get their own login?",
        a: "Yes. Role-based access can be built for your accountant or tax advisor, so they see the records they need without the operational data.",
      },
      {
        q: "Does it support recurring invoices and reminders?",
        a: "Yes. Scheduled invoices, reminders and overdue tracking can be built as part of the project, subject to your scope.",
      },
    ],
  },
  {
    slug: "websites",
    pillar: "build",
    category: "Build",
    name: "Websites & Digital Platforms",
    shortLine: "Modern, fast and conversion-focused websites for growing businesses.",
    promise:
      "Fast, conversion-focused websites engineered to turn ad clicks and searches into real enquiries.",
    metaTitle: "Website Development Company in Mysuru | Admark Digitals",
    metaDescription:
      "Fast, SEO-ready business websites and custom web platforms built in Mysuru for founders, MSMEs and growing companies across Karnataka and India.",
    whatItIs: [
      "We design and engineer custom business websites from scratch — focused on speed, mobile readability, search visibility, and clear paths to enquiry.",
      "No bloated page builders or slow templates: clean code that loads fast on Indian mobile networks and converts paid and organic traffic.",
    ],
    whoNeedsIt: [
      {
        title: "Founders & Startups",
        line: "Launch-ready positioning that builds credibility from day one.",
      },
      {
        title: "Real Estate & Infrastructure",
        line: "Project showcases built to capture site-visit enquiries.",
      },
      {
        title: "Events, Decor & Hospitality",
        line: "Visual portfolios that turn browsers into WhatsApp bookings.",
      },
      {
        title: "B2B & Manufacturing",
        line: "Clear capability pages that rank in search and win RFQs.",
      },
    ],
    howItWorks: [
      {
        title: "Structure & messaging",
        line: "Define what visitors need to see and the exact enquiry path.",
      },
      {
        title: "Design & prototype",
        line: "Build a crisp visual direction tailored to your brand.",
      },
      {
        title: "Engineer for speed & SEO",
        line: "Clean semantic HTML, metadata, schema, and mobile polish.",
      },
      {
        title: "Launch & measure",
        line: "Connect analytics, UTM tracking, and WhatsApp/form lead capture.",
      },
    ],
    builtFor: [
      { name: "Dronark Aerospace", caseHref: "/work", note: "Aerospace brand website" },
      { name: "Vivid Infrastructures", caseHref: "/work", note: "Real estate website" },
      { name: "Naidile", caseHref: "/work", note: "Brand website" },
      { name: "Nandini Decor", caseHref: "/work", note: "Decor portfolio" },
      {
        name: "Open Jeep Tours",
        logoSrc: "/clients/open-jeep.webp",
        logoW: 71,
        logoH: 80,
        caseHref: "/work",
      },
    ],
    results: [
      { number: "56+", label: "Total digital projects shipped", client: "Admark Digitals" },
    ],
    testimonials: [
      {
        quote:
          "Everything was perfect from the first design. The website looks great and the team's follow-up was excellent. We couldn't be happier with the results.",
        author: "Vivid Infrastructures",
        role: "Mysuru",
      },
      {
        quote:
          "Professional execution with a strong understanding of our brand vision. Clean, modern, and delivered on time.",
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
      "Build custom Android and iOS applications that help your business deliver better digital experiences, streamline operations and connect with customers, employees and business systems.",
    metaTitle: "Mobile App Development Mysuru & India | Admark Digitals",
    metaDescription:
      "Custom Android and iOS app development in Mysuru and across India using Flutter or React Native, for customers, field teams and fleet operations.",
    whatItIs: [
      "Your customers, sales team and field staff increasingly work from their phones. We design and build custom Android and iOS applications around how your business actually runs, from customer-facing apps to internal tools for teams on the move.",
      "We handle the full path: discovery, UI and UX design, development with Flutter or React Native, backend and admin dashboard, testing, store publishing and support after launch.",
    ],
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: [
        "Our customers need an easier way to access our services through their phones.",
        "Our sales and field teams are still managing everything manually.",
        "We need one application to connect our employees, customers and business operations.",
        "Our current processes depend too much on calls, messages and spreadsheets.",
        "We have a business idea, but need a team to turn it into a working mobile application.",
      ],
    },
    whoNeedsIt: [
      {
        title: "Startups & founders",
        line: "Building a new mobile product or digital service.",
      },
      {
        title: "Small and medium businesses",
        line: "Looking to digitise their operations.",
      },
      {
        title: "Field, sales and delivery teams",
        line: "Businesses with field teams, sales teams, delivery staff or distributed employees.",
      },
      {
        title: "Customer-facing and internal apps",
        line: "Companies that need customer applications, internal business tools or operational platforms.",
      },
    ],
    decisionMakers:
      "Founders, business owners, product managers and operations heads responsible for digital products or business technology.",
    howItWorks: [
      {
        title: "Initial consultation",
        line: "Understand the business idea, target users, objectives and application requirements.",
        responsible: "Client and Admark.",
      },
      {
        title: "Requirement discovery",
        line: "Define application functionality, user roles, workflows, backend requirements and integrations.",
        responsible: "Admark.",
      },
      {
        title: "Proposal and scope",
        line: "Share the technical approach, deliverables, estimated timeline and quotation.",
        responsible: "Admark.",
      },
      {
        title: "UI/UX design",
        line: "Develop application screens, navigation and user journeys for client review.",
        responsible: "Admark.",
      },
      {
        title: "Development",
        line: "Build the mobile application, backend, APIs and administration dashboard.",
        responsible: "Admark.",
      },
      {
        title: "Testing and review",
        line: "Test application functionality, collect feedback and complete agreed revisions.",
        responsible: "Admark and client.",
      },
      {
        title: "Deployment and publishing",
        line: "Prepare production infrastructure and publish the application to the relevant app stores.",
        responsible: "Admark and client.",
      },
      {
        title: "Handover",
        line: "Provide agreed access, source code, documentation and basic training.",
        responsible: "Admark.",
      },
      {
        title: "Post-launch support",
        line: "Provide maintenance and technical support under the agreed arrangement.",
        responsible: "Admark.",
      },
    ],
    processHeading: {
      text: "From first contact to launch, in nine steps.",
      accent: "nine steps.",
    },
    scope: {
      intro:
        "Admark develops custom mobile applications based on the requirements and workflows of each business. Depending on the project scope, this includes:",
      included: [
        {
          title: "Planning and design",
          items: [
            "Product discovery, covering the business model, users, application requirements and technical approach.",
            "UI and UX design, including application structure, user journeys, wireframes and interface design.",
          ],
        },
        {
          title: "App development",
          items: [
            "Android and iOS development using Flutter or React Native.",
            "User management with registration, login, authentication, profiles and role-based access.",
            "Core features such as forms, dashboards, notifications, camera access and file uploads.",
            "Location features such as GPS and maps, where required.",
            "Business-specific workflows for sales, field staff, internal processes and customer interactions.",
          ],
        },
        {
          title: "Backend and admin",
          items: [
            "Database, APIs, authentication and server-side functionality.",
            "Web-based admin dashboard to manage users, application data and business workflows.",
            "Integrations with the APIs and third-party services the application needs.",
          ],
        },
        {
          title: "Testing, launch and handover",
          items: [
            "Functional testing, device compatibility checks, bug fixing and release preparation.",
            "Publishing to the Google Play Store and Apple App Store on the client's behalf.",
            "Handover of agreed source code, access credentials, documentation and basic training.",
            "Post-launch maintenance and technical support under the agreed terms.",
          ],
        },
      ],
      excluded: [
        "Google Play Store and Apple App Store developer account fees.",
        "Third-party subscriptions, paid SDKs, APIs and service charges.",
        "Cloud hosting, server infrastructure and database subscription costs.",
        "SMS, email, push notification or other usage-based service charges.",
        "Professional photography, video production and extensive content creation.",
        "Ongoing maintenance and feature development outside the agreed support terms.",
        "Major feature changes or additional modules beyond the approved scope.",
        "Data migration from existing applications, unless assessed and included.",
        "Hardware, devices and external equipment required for specific application functionality.",
      ],
      excludedNote: "Unless explicitly included in the project proposal.",
    },
    modules: {
      title: "App types we have built, and can build.",
      accent: "can build.",
      intro:
        "Admark has delivered sales, field staff and internal business applications. We can also develop customer-facing, delivery and booking applications for your business.",
      items: [
        { name: "Sales team applications", availability: "Delivered" },
        { name: "Field staff applications", availability: "Delivered" },
        { name: "Internal business applications", availability: "Delivered" },
        { name: "Customer-facing applications", availability: "Available to develop" },
        { name: "Delivery applications", availability: "Available to develop" },
        { name: "Booking applications", availability: "Available to develop" },
      ],
      note: "Delivered means Admark has built this type of application for a client. Available to develop means we can scope and build it for your project.",
    },
    technology: {
      tools: [
        "Flutter for cross-platform Android and iOS development",
        "React Native for cross-platform Android and iOS development",
        "Firebase for backend and application services",
        "Custom backend and API development, selected for each project",
        "Database and cloud services suited to the application's architecture",
      ],
      toolsNote:
        "The technology stack is selected according to the application's functionality, scalability and maintenance requirements.",
      integrations: [
        "Firebase services",
        "Custom backend APIs",
        "Business management systems and CRM platforms",
        "Payment gateways, where required",
        "Maps and location services",
        "Notification services",
        "Other third-party platforms with accessible APIs",
      ],
      integrationsNote:
        "The availability and scope of each integration are evaluated during requirement discovery.",
    },
    support: {
      title: "Support after launch.",
      accent: "after launch.",
      options: [
        {
          title: "Post-launch support",
          body: "Maintenance and technical support according to the agreed terms.",
        },
        {
          title: "Ongoing maintenance",
          body: "Feature development and maintenance beyond the agreed support terms are quoted separately.",
        },
      ],
      note: "Coverage and commercial terms are confirmed in the project proposal.",
    },
    related: [
      { name: "Custom Software Development", slug: "digital-solutions" },
      { name: "Websites & Digital Platforms", slug: "websites" },
      { name: "ERP Development", slug: "erp" },
      { name: "CRM Development", slug: "crm" },
      { name: "AI & Business Automation", slug: "ai-intelligent-systems" },
      { name: "API and System Integrations", slug: "system-integration" },
      { name: "Business Technology Consulting", slug: "consulting" },
    ],
    // Q109, Q110, Q111, Q108: no verified results, approved quotes, approved logos or real screenshots for mobile apps yet.
    builtFor: [],
    results: [],
    testimonials: [],
    // TODO(mobile-apps screens): add real app screenshots once approved (Q108).
    screens: [],
    faqs: [],
  },
  {
    slug: "whatsapp-automation",
    pillar: "automate",
    category: "Automate",
    name: "WhatsApp Business Automation",
    shortLine: "Automate sales, bookings and customer support on WhatsApp.",
    promise:
      "Automate customer conversations, lead management and business workflows through WhatsApp to reduce manual work and help your team respond and operate more efficiently.",
    metaTitle: "WhatsApp Business Automation Mysuru & India | Admark",
    metaDescription:
      "WhatsApp automation and AI chat agents for enquiries, bookings, hotels, real estate and CRM integration. Built in Mysuru for businesses across India.",
    whatItIs: [
      "Your customers already message you on WhatsApp. We automate the repetitive parts, such as enquiries, bookings, order updates and payment reminders, and connect them to your CRM, Google Sheets or website.",
      "We use the official Meta WhatsApp Cloud API or a supported provider, depending on your needs, and design a clear handover so your team steps in with full context when a person is needed.",
    ],
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: [
        "We receive too many WhatsApp enquiries to handle manually.",
        "Our team takes too long to respond to customers.",
        "We are losing leads because enquiries and follow-ups are not tracked properly.",
        "Our bookings and orders are scattered across WhatsApp conversations.",
        "Our team spends too much time answering repetitive questions and updating customer records.",
      ],
    },
    whoNeedsIt: [
      {
        title: "High enquiry volume",
        line: "Small and medium businesses that handle a high volume of customer enquiries.",
      },
      {
        title: "Bookings and orders",
        line: "Travel, hospitality, events, real estate, retail and service businesses.",
      },
      {
        title: "Sales teams",
        line: "Businesses that need structured lead capture, follow-ups and customer management.",
      },
      {
        title: "Connected systems",
        line: "Companies that want WhatsApp linked to their CRM or internal business systems.",
      },
    ],
    decisionMakers:
      "Founders, business owners, sales managers and operations teams responsible for customer communication and business processes.",
    howItWorks: [
      {
        title: "Initial consultation",
        line: "Understand the business, communication volume, customer journey and automation requirements.",
        responsible: "Client and Admark.",
      },
      {
        title: "Workflow discovery",
        line: "Identify repetitive tasks, lead-handling processes, booking flows, support requirements and integration needs.",
        responsible: "Admark.",
      },
      {
        title: "API and platform selection",
        line: "Evaluate the direct Meta WhatsApp Cloud API or a suitable third-party provider.",
        responsible: "Admark.",
      },
      {
        title: "Proposal and scope",
        line: "Share the proposed workflows, integrations, deliverables, estimated timeline and quotation.",
        responsible: "Admark.",
      },
      {
        title: "Configuration and development",
        line: "Set up WhatsApp connectivity, automation workflows, AI capabilities, backend and dashboards as required.",
        responsible: "Admark.",
      },
      {
        title: "Integration and testing",
        line: "Test message flows, integrations, customer journeys and human-agent handover.",
        responsible: "Admark and client.",
      },
      {
        title: "Deployment",
        line: "Configure the production environment and activate the automation.",
        responsible: "Admark and client.",
      },
      {
        title: "Team handover",
        line: "Explain how to manage conversations, assignments, workflows and dashboards.",
        responsible: "Admark.",
      },
      {
        title: "Post-launch support",
        line: "Provide technical assistance and maintenance according to the agreed arrangement.",
        responsible: "Admark.",
      },
    ],
    processHeading: {
      text: "From first contact to live automation, in nine steps.",
      accent: "nine steps.",
    },
    scope: {
      intro:
        "Admark develops WhatsApp Business automation using the official Meta WhatsApp Cloud API or supported third-party providers. Depending on scope, solutions can include:",
      included: [
        {
          title: "Automation workflows",
          items: [
            "Lead capture automation, organising enquiries from WhatsApp and connected channels.",
            "Automated replies to common questions, through predefined workflows.",
            "Appointment and booking automation.",
            "Order automation, including order placement and order-related messages.",
            "Customer support automation, with routing to your team when required.",
            "Payment reminders and configured payment links.",
            "Broadcast automation for approved business messages, in line with WhatsApp policies.",
            "Human-agent handover, transferring conversations from the bot to a team member.",
          ],
        },
        {
          title: "AI and integrations",
          items: [
            "AI-powered WhatsApp bots that understand customer messages using NLP.",
            "CRM integration.",
            "Google Sheets integration.",
            "Website enquiry form integration.",
            "Custom API integrations with other business systems.",
          ],
        },
        {
          title: "Team tools and delivery",
          items: [
            "Customer management and organised interaction records.",
            "Order management dashboards, where required.",
            "Staff assignment, routing enquiries to the relevant team member.",
            "Analytics and reports on automation and operational activity.",
            "Workflow configuration, integration testing and deployment.",
            "Handover, team guidance and post-launch technical support.",
          ],
        },
      ],
      excluded: [
        "Meta WhatsApp messaging charges and applicable third-party provider fees.",
        "Third-party CRM, hosting, server and software subscription charges.",
        "Bulk messaging or promotional campaigns that violate WhatsApp policies.",
        "Guaranteed message delivery, customer responses, leads or sales conversions.",
        "Manual customer support or 24/7 human-agent operations.",
        "Unapproved message templates or messaging outside Meta's permitted rules.",
        "Custom integrations with platforms that do not provide suitable APIs or access.",
        "Additional workflows and features outside the approved scope.",
        "Ongoing campaign management, content creation or marketing strategy, unless separately agreed.",
        "Hosting and maintenance beyond the agreed package or support arrangement.",
      ],
      excludedNote:
        "Unless explicitly included in the project proposal. Not every feature is included in every project.",
    },
    modules: {
      title: "Workflows we have implemented.",
      accent: "implemented.",
      intro:
        "Each project includes only the workflows it needs. These are the workflows we have implemented so far.",
      items: [
        { name: "Lead capture and enquiry management", availability: "Implemented" },
        { name: "Automated replies and FAQs", availability: "Implemented" },
        { name: "Appointment and booking management", availability: "Implemented" },
        { name: "Order placement", availability: "Implemented" },
        { name: "Customer support automation", availability: "Implemented" },
        { name: "Payment reminders", availability: "Implemented" },
        { name: "Broadcast messaging", availability: "Implemented" },
        { name: "Human-agent handover", availability: "Implemented" },
        { name: "CRM integration", availability: "Implemented" },
        { name: "AI-powered conversational bots using NLP", availability: "Implemented" },
        {
          name: "Customer management, order dashboards, staff assignment and analytics",
          availability: "Included on some projects",
        },
      ],
      note: "Broadcast messages must follow WhatsApp policies and use approved message templates.",
    },
    technology: {
      tools: [
        "Official Meta WhatsApp Cloud API for direct integration",
        "Supported third-party WhatsApp Business API providers, selected per project",
        "NLP-based AI bot development for conversational automation",
        "Custom APIs and business-system integrations",
        "Google Sheets and connected CRM or business platforms for data",
        "Custom web-based management dashboards where required",
      ],
      toolsNote:
        "The specific platform and technology are selected according to the client's existing systems and automation requirements.",
      integrations: [
        "Google Sheets",
        "Website enquiry forms",
        "CRM systems",
        "Custom APIs and other business platforms",
      ],
      integrationsNote:
        "We support both direct Meta WhatsApp Cloud API implementations and provider-based integrations. The choice depends on the project's technical and operational requirements.",
    },
    support: {
      title: "Support after launch.",
      accent: "after launch.",
      options: [
        {
          title: "Post-launch support",
          body: "Technical assistance and maintenance according to the agreed arrangement.",
        },
        {
          title: "Ongoing maintenance",
          body: "May be included in a monthly arrangement or billed separately under a maintenance agreement.",
        },
      ],
      note: "WhatsApp messaging charges are paid directly to Meta by the client, through the client's Meta business account. Third-party provider charges are separate from Admark's development charges and depend on the provider's billing terms. Hosting may be included in the agreed package or quoted separately. Payment responsibilities are clarified in the proposal before implementation.",
    },
    related: [
      { name: "AI & Business Automation", slug: "ai-intelligent-systems" },
      { name: "Custom Software Development", slug: "digital-solutions" },
      { name: "CRM Development", slug: "crm" },
      { name: "ERP Development", slug: "erp" },
      { name: "Websites & Digital Platforms", slug: "websites" },
      { name: "Mobile App Development", slug: "mobile-apps" },
      { name: "API and System Integrations", slug: "system-integration" },
      { name: "Business Technology Consulting", slug: "consulting" },
    ],
    // Client names come from the approved list in 3.4. Srivatsanka Events and Alliance Square are the two named in the WhatsApp answers (Q109).
    builtFor: [
      {
        name: "Srivatsanka Events",
        logoSrc: "/clients/srivatsanka.webp",
        logoW: 126,
        logoH: 80,
        caseHref: "/#case-studies",
        note: "Event enquiries on WhatsApp",
      },
      {
        name: "Alliance Square Properties",
        logoSrc: "/clients/alliance-square.webp",
        logoW: 296,
        logoH: 80,
        caseHref: "/work",
        note: "WhatsApp automation",
      },
    ],
    // TODO(whatsapp results): add verified response-time or conversion metrics once measured and approved (Q109).
    results: [],
    // TODO(whatsapp testimonials): add client quotes once approved (Q110).
    testimonials: [],
    // TODO(whatsapp screens): add up to 3 real workflow screenshots with personal data hidden (Q108).
    screens: [],
    faqs: [],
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
