import type { ServicePageItem } from "./service-pages";
import {
  AI_INVENTORY_DEPTH,
  BI_DEPTH,
  DOCFLOW_DEPTH,
  FIELDOPS_DEPTH,
  QUALITY_INSPECTION_DEPTH,
  VISIONOPS_DEPTH,
  VISIONSTOCK_DEPTH,
  VOICE_AI_DEPTH,
} from "./service-depth";

/**
 * The additional capabilities from the Admark Digitals 30-slide Capability & Product Portfolio,
 * structured for the 9-section ServicePageTemplate (/services/$slug).
 *
 * All claims come strictly from the portfolio deck and existing verified work.
 * Where verified metrics, client quotes, or screenshots are not yet on file, arrays stay empty
 * with TODO comments rather than invented figures.
 */
export const EXTENDED_SERVICE_PAGES: readonly ServicePageItem[] = [
  /* -------------------------------------------------------------------------
   * 01 · BUILD
   * ------------------------------------------------------------------------- */
  {
    slug: "consulting",
    pillar: "build",
    category: "Build",
    name: "Business Consulting & Process Automation",
    shortLine:
      "Map your workflows, identify bottlenecks, and turn repetitive manual handoffs into governed automation.",
    promise:
      "We analyse your business first, identify operational inefficiencies and recommend the right processes, systems and technology to improve how your business works.",
    metaTitle: "Business Process Automation and Consulting India | Admark",
    metaDescription:
      "Business technology consulting, digital transformation and process automation from Mysuru for businesses across India. Free initial consultation.",
    whatItIs: [
      "Admark works with small and medium-sized businesses to understand how their operations function, identify inefficiencies and revenue leakages, and recommend practical process improvements. Where technology can solve an identified problem, we design and implement the appropriate software or automation.",
      "We do not recommend software simply because it can be built. If your existing tools and processes are sufficient, we say so. Sometimes the right answer is a process change or better use of a tool you already have.",
    ],
    whoNeedsIt: [
      {
        title: "Manufacturing",
        line: "Small and medium-sized manufacturing businesses with established operations.",
      },
      {
        title: "Retail and trading",
        line: "Small and medium-sized retail and trading businesses.",
      },
      {
        title: "Logistics and transportation",
        line: "Small and medium-sized logistics and transportation businesses.",
      },
      {
        title: "Growing organisations",
        line: "Growing businesses with multiple departments and established operations.",
      },
      {
        title: "Other operationally intensive businesses",
        line: "Businesses looking to improve how their existing operations function.",
      },
    ],
    decisionMakers:
      "Owners, founders, senior management, department managers, operations teams, finance teams, sales teams and employees involved in day-to-day workflows.",
    problems: {
      title: "Problems we help solve.",
      accent: "help solve.",
      items: [
        "Too many manual processes.",
        "Employees spending time on repetitive tasks.",
        "Customers and leads getting mixed up across different systems or teams.",
        "Limited visibility into business performance.",
        "Disconnected tools and departments.",
        "Unclear workflows and responsibilities.",
        "Employees handling tasks without a defined process.",
        "Operational bottlenecks and potential revenue leakages.",
      ],
    },
    howItWorks: [
      {
        title: "Business model assessment",
        line: "Understand the business model, objectives and operational structure.",
      },
      {
        title: "Operational study",
        line: "Review how existing departments and teams work.",
      },
      {
        title: "Team discussions",
        line: "Speak with owners, managers and employees to understand how work is actually carried out.",
      },
      {
        title: "Workflow mapping",
        line: "Map existing processes and document how information and tasks move through the business.",
      },
      {
        title: "Problem identification",
        line: "Identify inefficiencies, bottlenecks, repetitive work and potential revenue leakages.",
      },
      {
        title: "Recommendations",
        line: "Suggest process changes, existing tools or technology solutions where they are genuinely required.",
      },
    ],
    processHeading: {
      text: "From first conversation to recommendations, in six steps.",
      accent: "six steps.",
    },
    scope: {
      intro: "Depending on the scope of the engagement, clients receive:",
      included: [
        {
          title: "Assessment",
          items: [
            "A business and process assessment.",
            "Documentation of existing workflows.",
            "Identification of operational problems and bottlenecks.",
          ],
        },
        {
          title: "Recommendations and roadmap",
          items: [
            "A recommended technology roadmap.",
            "An automation strategy.",
            "Recommendations for process improvements and suitable tools, including non-technical changes to workflows, responsibilities and approvals.",
          ],
        },
        {
          title: "Ongoing review",
          items: [
            "Review of implemented automations and workflows as the business changes.",
            "Recommendations for further improvements where necessary.",
          ],
        },
      ],
      excluded: [
        "Software development or automation implementation, unless separately agreed.",
        "Standalone consulting and business audit fees, which are chargeable.",
        "Any obligation to implement the recommendations with Admark.",
      ],
      excludedNote:
        "The initial consultation is free. Standalone consulting and business audits are chargeable, based on scope, working days and team effort. The decision to implement any recommendation remains with the client.",
    },
    modules: {
      title: "Automation we have implemented.",
      accent: "implemented.",
      intro:
        "Automation requirements are assessed individually. These are the business functions where we have implemented automation.",
      items: [
        { name: "Document generation and processing", availability: "Implemented" },
        { name: "Data entry and data handling", availability: "Implemented" },
        { name: "Data analytics", availability: "Implemented" },
        { name: "Sales and lead management", availability: "Implemented" },
        { name: "Automated customer responses", availability: "Available to develop" },
        { name: "Approval workflows", availability: "Implemented" },
        { name: "Finance reconciliation", availability: "Implemented" },
        { name: "Customer communication and follow-ups", availability: "Implemented" },
        { name: "Reporting", availability: "Implemented" },
        { name: "Cross-platform data synchronisation", availability: "Implemented" },
        {
          name: "AI-powered document understanding and information extraction",
          availability: "Available to develop",
        },
      ],
      note: "HR workflow automation is not currently among the areas we have confirmed as implemented.",
    },
    technology: {
      tools: [
        "Custom-coded business automation",
        "API and webhook integrations",
        "Multi-platform workflow automation",
        "Cross-system data synchronisation",
        "AI-powered document processing and information retrieval",
      ],
      toolsNote:
        "The technology selected depends on the existing systems, workflow requirements and business objectives.",
      integrations: [
        "LeadSquared and Interakt, connected through the WhatsApp API",
        "Other existing systems, connected through APIs and webhooks where required",
      ],
      integrationsNote:
        "Each integration is assessed individually against the systems the business already uses.",
    },
    support: {
      title: "Ongoing process optimisation.",
      accent: "optimisation.",
      options: [
        {
          title: "Post-implementation review",
          body: "We review implemented automations and workflows and identify new bottlenecks as the business changes.",
        },
        {
          title: "Improvement recommendations",
          body: "Where necessary, we recommend improvements to help the business achieve better operational results over time.",
        },
      ],
      note: "Our involvement does not necessarily end after implementation. Ongoing review is scoped and quoted separately where applicable.",
    },
    // Owner's Q113 example (Avigna and its group of companies). Name and logo use the approved list in 3.4. Show no case study or result until the client approves it.
    builtFor: [
      {
        name: "Avighna Speciality Ingredients",
        logoSrc: "/clients/avighna.webp",
        logoW: 103,
        logoH: 80,
        caseHref: "/work",
        note: "Business consulting engagement",
      },
    ],
    // No measured results or approved testimonials were given. Earlier unverified figures (savings per customer, roadmap count) are removed (Q109).
    results: [],
    testimonials: [],
    screens: [],
    faqs: [],
  },

  /* -------------------------------------------------------------------------
   * 02 · AUTOMATE
   * ------------------------------------------------------------------------- */
  {
    slug: "docflow",
    ...DOCFLOW_DEPTH,
    pillar: "automate",
    category: "Automate",
    name: "Document Automation (DocFlow)",
    shortLine:
      "Turn invoices, POs, contracts, and forms into structured, actionable data automatically.",
    promise:
      "Remove manual data entry from invoices, purchase orders and forms with DocFlow, our document automation system.",
    metaTitle: "DocFlow — Document Automation | Admark Digitals",
    metaDescription:
      "AI extraction from invoices, purchase orders, contracts, and forms with validation, approval workflows, and direct ERP/accounting integration.",
    whatItIs: [
      "Staff spend hours retyping vendor invoices, purchase orders, delivery challans, and contracts into ERP or accounting software. DocFlow reads incoming documents, extracts structured fields, checks them against your rules and triggers the next workflow action.",
      "DocFlow syncs each document to your ERP or accounting ledger with a complete audit trail, sending only exceptions to a person for review.",
    ],
    whoNeedsIt: [
      {
        title: "Accounts Payable Teams",
        line: "Automated vendor invoice extraction, GST checks, and ledger posting.",
      },
      {
        title: "Logistics & Distributors",
        line: "Delivery notes, GRNs, and purchase orders parsed without manual typing.",
      },
      {
        title: "Real Estate & Legal Ops",
        line: "Structured extraction from agreements, KYC packs, and client forms.",
      },
      {
        title: "Healthcare & Diagnostics",
        line: "Intake forms, billing sheets, and lab records digitized cleanly.",
      },
    ],
    howItWorks: [
      { title: "Ingest", line: "Receive PDFs, scans, photos, or emails from vendors and teams." },
      { title: "Extract", line: "AI pulls line items, totals, GST numbers, dates, and metadata." },
      {
        title: "Validate & Approve",
        line: "Flag mismatches automatically and route exceptions for quick sign-off.",
      },
      {
        title: "Sync & Trigger",
        line: "Push clean records into your ERP/accounting system and trigger next actions.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can DocFlow handle scanned PDFs and mobile photos, not just digital PDFs?",
        a: "Yes. DocFlow handles real-world documents, including scanned invoices, multi-page POs and photographed slips.",
      },
      {
        q: "What happens if a document has unclear numbers or mismatches?",
        a: "DocFlow applies validation rules that catch low-confidence fields or total mismatches and sends only those exceptions to a human reviewer before syncing.",
      },
    ],
  },
  {
    slug: "voice-ai",
    ...VOICE_AI_DEPTH,
    pillar: "automate",
    category: "Automate",
    name: "Voice AI",
    h1: {
      text: "Voice AI for Business Calls and Lead Qualification",
      accent: "Voice AI",
    },
    shortLine: "Always-on inbound and outbound voice operations with intelligent human handoff.",
    promise:
      "Answer enquiries, book appointments and qualify leads with Voice AI agents that connect to your business systems.",
    metaTitle: "Voice AI for Business Calls | Admark Digitals",
    metaDescription:
      "Inbound and outbound Voice AI agents, wired to your CRM and ERP for enquiries, appointment booking, lead qualification, confirmations and payment reminders.",
    whatItIs: [
      "High call volumes overwhelm front desks and sales teams, leading to missed enquiries and inconsistent follow-ups. Our Voice AI agents handle inbound and outbound calls, connected to your CRM, ERP and business logic.",
      "The agents can answer enquiries, book appointments and check order status, and can run lead qualification, appointment confirmations, feedback calls and payment reminders. They pass calls to your human team whenever needed.",
    ],
    whoNeedsIt: [
      {
        title: "Clinics & Diagnostics",
        line: "24/7 appointment booking, rescheduling, and visit confirmation calls.",
      },
      {
        title: "Real Estate & Sales Teams",
        line: "Instant outbound lead qualification and site-visit scheduling.",
      },
      {
        title: "Service & Logistics Desks",
        line: "Live booking/order status answers without holding on the line.",
      },
      {
        title: "Finance & Subscriptions",
        line: "Polite, consistent payment reminders and renewal confirmations.",
      },
    ],
    howItWorks: [
      {
        title: "Define call flows",
        line: "Map inbound FAQs, outbound scripts, and human escalation rules.",
      },
      {
        title: "Connect business systems",
        line: "Wire the voice agent to live CRM, ERP, calendar, or order APIs.",
      },
      {
        title: "Deploy & test",
        line: "Validate natural dialogue, accents, latency, and fallback handoffs.",
      },
      {
        title: "Monitor & log",
        line: "Every call outcome, transcript, and next action syncs straight to CRM.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "What happens when a caller asks something complex or wants a person?",
        a: "The agent follows strict escalation rules and hands the call or summary to your human team with full context.",
      },
      {
        q: "Can Voice AI read live booking or order status from our system?",
        a: "Yes, if your CRM or ERP has an API. The agent connects to it to check availability and order status and logs call outcomes.",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 03 · OPERATE
   * ------------------------------------------------------------------------- */
  {
    slug: "fieldops",
    ...FIELDOPS_DEPTH,
    pillar: "operate",
    category: "Operate",
    name: "Field Operations (FieldOps)",
    shortLine: "Coordinate field teams from dispatch to GPS-verified completion.",
    promise:
      "Schedule, dispatch, track arrival, capture photo proof, collect sign-offs and log expenses in a mobile app set up around your team's work.",
    buildStatus: {
      label: "Built to each client's requirements",
      note: "FieldOps is scoped around how your field team works, whether that is sales visits, deliveries, installations or driver tasks. We agree the features and price with you before any work starts.",
    },
    metaTitle: "FieldOps — Field Workforce Management | Admark Digitals",
    metaDescription:
      "Mobile field operations software with GPS-verified check-ins, job dispatch, photo proof, customer sign-offs, and expense tracking.",
    whatItIs: [
      "When field staff coordinate over phone calls and personal WhatsApp messages, managers have no visibility on job status or completion. We can set up FieldOps as a mobile app for your field staff, wired to a central dispatch board.",
      "A typical job follows a verified flow: Schedule → Dispatch → Execute → Verify (GPS, Photo, Sign-off, Expense) → Close. The exact steps are set for each client.",
    ],
    whoNeedsIt: [
      {
        title: "Service & Maintenance Teams",
        line: "Ticket dispatch, arrival timestamps, and repair proof photos.",
      },
      {
        title: "Installation & Solar/Infra",
        line: "Site checklists, before/after photos, and customer sign-offs.",
      },
      {
        title: "Logistics & Delivery Ops",
        line: "GPS-verified drop-offs, proof of delivery, and trip expenses.",
      },
      {
        title: "Construction & Site Teams",
        line: "Daily site logs, attendance, material usage, and supervisor approvals.",
      },
    ],
    howItWorks: [
      {
        title: "Schedule & Dispatch",
        line: "Assign jobs to the right technician or crew with full site details.",
      },
      {
        title: "GPS Arrival & Execute",
        line: "Field staff log arrival and complete guided task checklists on mobile.",
      },
      {
        title: "Photo & Sign-off",
        line: "Capture mandatory photos, digital customer sign-off, and expenses.",
      },
      {
        title: "Close & Bill",
        line: "Sync completed jobs straight to your ERP or invoicing workflow.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Does the mobile app work on everyday Android phones used by field staff?",
        a: "Yes. Screens are kept fast and simple with large tap targets so technicians can log jobs in seconds without training overhead.",
      },
      {
        q: "Can completed jobs trigger invoicing or customer WhatsApp updates automatically?",
        a: "Yes. Once a job is signed off and closed, FieldOps can notify the customer on WhatsApp and push the job straight to billing.",
      },
    ],
  },
  {
    slug: "fleet-intelligence",
    pillar: "operate",
    category: "Operate",
    name: "Fleet Management",
    h1: {
      text: "Fleet Management Software for Indian Fleets",
      accent: "Fleet Management Software",
    },
    shortLine: "Connect vehicles, drivers, GPS, and QR telemetry into one live operations view.",
    promise:
      "Track vehicles, drivers and trips in one live view, set up around how your fleet operates — the same capability we productised in REXU.",
    metaTitle: "Fleet Management and Logistics Software India | Admark",
    metaDescription:
      "Custom fleet management, vehicle tracking dashboards, GPS telemetry, QR driver profiles and logistics automation built in Mysuru for fleets across India.",
    whatItIs: [
      "Running a fleet on paper trip sheets and scattered GPS apps hides fuel leaks, unscheduled stops and overdue maintenance. We connect Vehicle + Driver + GPS + QR telemetry into one live command view.",
      "REXU, our fleet management SaaS (beta at rexu.in), is the clearest proof of this work: vehicle tracking, driver management, operational oversight and QR-based vehicle and driver profiles for logistics companies, cab operators and fleet owners.",
      "Custom fleet projects for clients use the same building blocks — live maps, trip logs, fuel checks, geofences and maintenance alerts — scoped to your branches and workflows rather than a one-size product.",
    ],
    problems: {
      title: "Problems fleets bring to us.",
      accent: "bring to us.",
      items: [
        "We run trips on paper sheets and cannot see unscheduled stops.",
        "Fuel costs don't match the kilometres driven.",
        "Maintenance is overdue, and we only find out after a breakdown.",
        "Our GPS data is spread across several apps.",
        "Drivers and vehicles do not have a single digital profile our team can trust.",
      ],
    },
    whoNeedsIt: [
      {
        title: "Logistics & Transport",
        line: "Live trip logs, branch reconciliation, fuel checks and geofences.",
      },
      {
        title: "Passenger & Fleet Operators",
        line: "Driver profiles, QR driver access, route compliance and alerts.",
      },
      {
        title: "Distribution Fleets",
        line: "Vehicle utilisation, delivery routes and preventive servicing.",
      },
      {
        title: "Equipment & Rental Fleets",
        line: "Asset tracking, usage logs and scheduled maintenance reminders.",
      },
    ],
    decisionMakers: "Fleet owners, operations heads, branch managers and logistics supervisors.",
    howItWorks: [
      {
        title: "Profile vehicles and drivers",
        line: "Set up QR vehicle and driver profiles (as in REXU) plus compliance docs.",
      },
      {
        title: "Connect GPS and telemetry",
        line: "Stream live locations, geofences and trip events — with mobile check-ins if needed.",
      },
      {
        title: "Track fuel and trips",
        line: "Replace paper trip sheets with digital fuel, mileage and branch expense logs.",
      },
      {
        title: "Set maintenance rules",
        line: "Trigger service alerts before breakdowns take vehicles offline.",
      },
      {
        title: "Go live and train",
        line: "Handover and training for branch and operations teams.",
      },
    ],
    processHeading: {
      text: "From fleet audit to live ops, in five steps.",
      accent: "five steps.",
    },
    scope: {
      intro:
        "Fleet work is scoped around how you run vehicles today. Depending on the project, an implementation can include:",
      included: [
        {
          title: "Profiles and access",
          items: [
            "Vehicle and driver profiles, including QR-based profiles.",
            "Compliance documents and role-based access for branches.",
          ],
        },
        {
          title: "Live operations",
          items: [
            "Live locations, geofences and trip events on one map.",
            "Trip logs, fuel and mileage tracking, and branch expenses.",
            "Maintenance reminders and alerts.",
          ],
        },
        {
          title: "Delivery",
          items: ["A management dashboard.", "Training and handover for operations teams."],
        },
      ],
      excluded: [
        "GPS hardware, SIM and data plans.",
        "Installation of devices in vehicles.",
        "Subscriptions to third-party fleet platforms.",
        "Features outside the agreed scope.",
      ],
      excludedNote:
        "Hardware and carrier costs stay with the fleet. We design around the GPS and mobile stack you already use where possible.",
    },
    modules: {
      intro:
        "Capabilities we can include in a fleet project. REXU already ships several of these in product form for fleets that prefer SaaS.",
      items: [
        { name: "QR vehicle and driver profiles", availability: "Available · also in REXU" },
        { name: "Live GPS map and geofences", availability: "Available · also in REXU" },
        { name: "Trip and fuel logging", availability: "Available" },
        { name: "Branch expense reconciliation", availability: "Available" },
        { name: "Maintenance reminders", availability: "Available" },
        { name: "Driver compliance documents", availability: "Available" },
      ],
      note: "REXU is Admark's fleet SaaS product (beta). Custom fleet projects reuse the same patterns when a client needs workflows beyond the product.",
    },
    technology: {
      tools: [
        "Web dashboards for operations and branch managers",
        "Mobile-friendly check-ins for drivers where needed",
        "QR profile generation for vehicles and drivers",
      ],
      toolsNote:
        "Stack choices follow the project. REXU demonstrates the productised version of this stack.",
      integrations: [
        "GPS device feeds and APIs",
        "Mobile check-ins",
        "QR-based vehicle and driver profiles",
      ],
      integrationsNote:
        "Each GPS vendor and API is assessed individually before it is promised in scope.",
    },
    support: {
      title: "Support after launch.",
      accent: "after launch.",
      options: [
        {
          title: "Project handover support",
          body: "Training and bug fixes for the agreed period after go-live.",
        },
        {
          title: "Ongoing maintenance",
          body: "A separate arrangement for monitoring, alerts and feature updates.",
        },
      ],
      note: "REXU product support follows the product plan. Custom fleet projects follow the project agreement.",
    },
    ctaSupport:
      "Tell us how many vehicles you run, what GPS you use today, and whether you want REXU SaaS or a custom fleet build.",
    related: [
      { name: "Field Operations (FieldOps)", slug: "fieldops" },
      { name: "Business Intelligence (BI)", slug: "business-intelligence" },
      { name: "System Integration Layer", slug: "system-integration" },
      { name: "Mobile App Development", slug: "mobile-apps" },
    ],
    builtFor: [
      {
        name: "REXU",
        logoSrc: "/clients/rexu.webp",
        logoW: 389,
        logoH: 80,
        caseHref: "/products#rexu",
        note: "Admark fleet SaaS · QR vehicle and driver profiles · beta at rexu.in",
      },
      {
        name: "Safe Wheels Group",
        logoSrc: "/clients/safe-wheels.webp",
        logoW: 125,
        logoH: 80,
        caseHref: "/work",
        note: "Paperless fleet and branch operations",
      },
      {
        name: "Reliable Logistics Solutions",
        logoSrc: "/clients/reliable.webp",
        logoW: 262,
        logoH: 80,
        caseHref: "/work",
        note: "Logistics operations",
      },
    ],
    resultsTitle: {
      text: "Proof you can open today.",
      accent: "open today.",
    },
    results: [
      {
        number: "REXU",
        label: "Fleet SaaS in beta with QR vehicle and driver profiles",
        client: "rexu.in",
      },
      {
        number: "QR",
        label: "Vehicle and driver profiles scanned in the field",
        client: "REXU",
      },
      {
        number: "Live",
        label: "GPS, trips and ops oversight in one product surface",
        client: "REXU",
      },
    ],
    testimonials: [],
    // TODO(fleet screens): add approved REXU / fleet dashboard screenshots when available.
    screens: [],
    faqs: [
      {
        q: "How is this different from REXU?",
        a: "REXU is Admark's fleet management SaaS product (currently in beta at rexu.in) for logistics companies, cab operators and fleet owners. This service page covers custom fleet projects when you need workflows beyond the product — and it is also how we describe the capability REXU proves.",
      },
      {
        q: "Can this work with our existing GPS hardware or trackers?",
        a: "Yes. We integrate with standard GPS device feeds and APIs alongside mobile and QR check-ins.",
      },
      {
        q: "Does it replace paper trip sheets and manual fuel registers?",
        a: "Yes. Drivers and branch supervisors log trips, fuel and expenses digitally, with reconciliation for management.",
      },
      {
        q: "Is GPS hardware included?",
        a: "No. GPS hardware, SIM and data plans, and device installation stay with the fleet unless a separate hardware arrangement is agreed.",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 04 · INTELLIGENCE
   * ------------------------------------------------------------------------- */
  {
    slug: "business-intelligence",
    ...BI_DEPTH,
    pillar: "intelligence",
    category: "Intelligence",
    name: "Business Intelligence (BI)",
    shortLine: "From fragmented reports to one trusted executive command centre.",
    promise:
      "Unify CRM, ERP, website, marketing, WhatsApp, finance, accounting, and operations into live leadership dashboards.",
    metaTitle: "Business Intelligence Dashboards | Admark Digitals",
    metaDescription:
      "Executive command centre dashboards unifying CRM, ERP, marketing, WhatsApp, finance, and operations for real-time revenue, margin, and KPI tracking.",
    whatItIs: [
      "Founders shouldn't wait until month-end for someone to merge six Excel sheets just to know true margins or funnel performance. Our Business Intelligence layer connects all 8 operational sources into one trusted executive command centre.",
      "Track live revenue, margins, sales funnel velocity, and operational KPIs from a single source of truth — so leadership can spot issues early and act fast.",
    ],
    whoNeedsIt: [
      {
        title: "Founders & CXOs",
        line: "One daily view of revenue, margins, cash, and pipeline without chasing reports.",
      },
      {
        title: "Multi-branch Businesses",
        line: "Compare branch performance, stock turns, and collections side by side.",
      },
      {
        title: "Marketing & Growth Teams",
        line: "Tie ad spend and website traffic directly to closed CRM revenue.",
      },
      {
        title: "Finance & Ops Heads",
        line: "Live margin analysis, overdue tracking, and operational bottleneck alerts.",
      },
    ],
    howItWorks: [
      {
        title: "Connect Data",
        line: "Pull live feeds from CRM, ERP, accounting, marketing, and WhatsApp.",
      },
      {
        title: "Model Metrics",
        line: "Define clean, consistent calculations for revenue, margin, and KPIs.",
      },
      {
        title: "Build Command Views",
        line: "Deliver role-based executive and department dashboards.",
      },
      {
        title: "Act on Signals",
        line: "Set automated alerts and scheduled summaries when metrics drift.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can this pull data from Tally, spreadsheets, CRM, and ad platforms together?",
        a: "Yes. We build automated connectors so data from accounting, ERP, CRM, marketing, and sheets lands in one unified model.",
      },
      {
        q: "Can different managers see only their branch or department numbers?",
        a: "Yes. Dashboards support role-based access so founders see the full picture while managers see their specific team or branch.",
      },
    ],
  },
  {
    slug: "ai-inventory",
    ...AI_INVENTORY_DEPTH,
    pillar: "intelligence",
    category: "Intelligence",
    name: "AI-Powered Inventory",
    shortLine: "Predict inventory instead of reacting to stockouts and dead capital.",
    promise:
      "Demand forecasting, days-remaining runway, inventory health, and automated reorder PO suggestions.",
    metaTitle: "AI-Powered Inventory Forecasting | Admark Digitals",
    metaDescription:
      "Predictive inventory software with demand forecasting, days-remaining runway, inventory health scoring, and automated reorder recommendations.",
    whatItIs: [
      "Static reorder levels either leave you out of stock on fast movers or tie up working capital in slow-moving SKUs. Our AI-Powered Inventory engine analyzes historical sales and lead times to forecast demand and calculate exact days remaining per SKU.",
      "The system continuously scores inventory health and recommends timely purchase orders before stockouts happen.",
    ],
    whoNeedsIt: [
      {
        title: "Distributors & Wholesalers",
        line: "Balancing hundreds of SKUs across fast movers and seasonal demand.",
      },
      {
        title: "Manufacturing Plants",
        line: "Forecasting raw-material runway so production lines never stall.",
      },
      {
        title: "Multi-store Retail",
        line: "Right-sizing branch stock and preventing over-ordering.",
      },
      {
        title: "E-commerce & D2C Brands",
        line: "Protecting bestsellers from stockouts while freeing locked capital.",
      },
    ],
    howItWorks: [
      {
        title: "Connect Sales & Stock",
        line: "Ingest historical sales, current stock, and supplier lead times.",
      },
      {
        title: "Forecast Demand",
        line: "Predict upcoming SKU demand and calculate days of runway remaining.",
      },
      {
        title: "Score Health",
        line: "Highlight stockout risks, slow movers, and excess capital lock-up.",
      },
      {
        title: "Trigger Reorders",
        line: "Generate recommended POs straight into your procurement workflow.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "How much sales history do we need to start forecasting?",
        a: "Even a few months of structured sales and purchase data is enough to begin, and forecasts sharpen automatically as more cycles are recorded.",
      },
      {
        q: "Does it integrate with our existing ERP or billing software?",
        a: "Yes. It can run as a module inside your Admark ERP or plug into your existing inventory and billing feeds.",
      },
    ],
  },
  {
    slug: "quality-inspection",
    ...QUALITY_INSPECTION_DEPTH,
    pillar: "intelligence",
    category: "Intelligence",
    name: "AI Quality Inspection",
    shortLine: "Computer vision at the point of production for defect detection and verification.",
    promise:
      "Automated visual defect detection, assembly verification, packaging checks, and pass/fail quality logs.",
    metaTitle: "AI Quality Inspection | Admark Digitals",
    metaDescription:
      "Production-line computer vision for visual defect detection, product classification, assembly verification, packaging inspection, and edge inference.",
    whatItIs: [
      "Manual visual inspection slows down lines, misses subtle defects during long shifts, and leaves inconsistent paper records. Our AI Quality Inspection pipeline runs computer vision models right at the point of production (Camera → Vision Model → Detection → Decision → Quality Record).",
      "It handles visual defect detection, product classification, assembly verification, and packaging inspection — with automated pass/fail workflows and low-latency edge inference.",
    ],
    whoNeedsIt: [
      {
        title: "Discrete Manufacturing",
        line: "Detecting surface defects, missing parts, and assembly errors.",
      },
      {
        title: "Packaging & FMCG Lines",
        line: "Verifying labels, seals, print legibility, and pack completeness.",
      },
      {
        title: "Automotive & Components",
        line: "High-speed classification and traceable per-unit quality logs.",
      },
      {
        title: "Food & Pharma Packaging",
        line: "Consistent batch inspection with automated reject alerts.",
      },
    ],
    howItWorks: [
      {
        title: "Capture & Label",
        line: "Collect real line images under actual lighting and define defect classes.",
      },
      {
        title: "Train Vision Model",
        line: "Build and validate a custom detection model for your exact products.",
      },
      {
        title: "Deploy at the Edge",
        line: "Run real-time inference at the camera station with pass/fail alerts.",
      },
      {
        title: "Log Quality Records",
        line: "Store every inspection event and defect image in a searchable dashboard.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can this run on-premise / at the edge without depending on internet speed?",
        a: "Yes. Production inspection models are deployed for edge inference so pass/fail decisions happen in milliseconds right on the floor.",
      },
      {
        q: "How do we validate accuracy before rolling it out across all lines?",
        a: "We start with a focused pilot on one station under your real lighting and camera setup, measure precision/recall, and scale only once validated.",
      },
    ],
  },
  {
    slug: "visionops",
    ...VISIONOPS_DEPTH,
    pillar: "intelligence",
    category: "Intelligence",
    name: "VisionOps (CCTV Intelligence)",
    shortLine: "Turn existing CCTV feeds into real-time operational event detection.",
    promise:
      "Detect PPE exceptions, restricted zones, machine idle time, occupancy, material movement, and queues automatically.",
    metaTitle: "VisionOps — CCTV Operational Intelligence | Admark Digitals",
    metaDescription:
      "Computer vision on existing CCTV cameras for PPE compliance, restricted zone alerts, machine idle detection, occupancy, material movement, and queue monitoring.",
    whatItIs: [
      "Most factories, warehouses, and commercial spaces already have CCTV cameras recording hours of footage nobody watches until after an incident. VisionOps turns your existing CCTV streams into an active operational intelligence layer (Existing CCTV → Computer Vision → Event Detection → Alert → Dashboard).",
      "It monitors safety and flow events — PPE compliance, restricted zones, machine state, occupancy, material movement, and queues — and sends real-time alerts to supervisors.",
    ],
    whoNeedsIt: [
      {
        title: "Factories & Industrial Plants",
        line: "PPE exceptions, restricted zone entry, and machine idle-time tracking.",
      },
      {
        title: "Warehouses & Yards",
        line: "Loading-bay activity, material movement, and safety zone alerts.",
      },
      {
        title: "Retail & Hospitality",
        line: "Queue length detection, footfall occupancy, and counter responsiveness.",
      },
      {
        title: "Commercial Facilities",
        line: "Automated operational logging without adding manual security staff.",
      },
    ],
    howItWorks: [
      {
        title: "Audit Existing Cameras",
        line: "Assess camera angles, lighting, and environment for target events.",
      },
      {
        title: "Configure Event Rules",
        line: "Define zones, PPE rules, idle thresholds, and alert channels.",
      },
      {
        title: "Deploy Vision Pipeline",
        line: "Connect live feeds to event detection and supervisor alerts.",
      },
      {
        title: "Review Live Dashboard",
        line: "Track timestamped events, clips, and trends from one control view.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can VisionOps use our existing CCTV cameras?",
        a: "Yes, in most cases it connects directly to existing IP/RTSP camera feeds. Accuracy depends on camera placement, lighting, environment, validation, and deployment conditions, which we assess up front.",
      },
      {
        q: "Where do alerts go when an event is detected?",
        a: "Alerts can appear on a live control dashboard and trigger instant WhatsApp, email, or supervisor notifications.",
      },
    ],
  },
  {
    slug: "visionstock",
    ...VISIONSTOCK_DEPTH,
    pillar: "intelligence",
    category: "Intelligence",
    name: "VisionStock (Smart Warehouse)",
    shortLine: "See what is happening inside the warehouse — physical-to-digital alignment.",
    promise:
      "Combine Computer Vision, Barcode, RFID, and Sensors for stock counting, shelf visibility, and dispatch verification.",
    metaTitle: "VisionStock — Smart Warehouse Intelligence | Admark Digitals",
    metaDescription:
      "Smart warehouse platform combining computer vision, barcode, RFID and sensors for automated stock counting, shelf visibility and dispatch verification.",
    whatItIs: [
      "Warehouse stock on paper rarely matches what is actually on the shelf. VisionStock bridges the physical warehouse and your digital ERP using a 3-layer architecture: Computer Vision + Barcode + RFID + Sensors → Inventory Intelligence → ERP / Warehouse System.",
      "Follow every item through Capture → Identify → Track → Reconcile for faster stock counts, shelf visibility, space utilization, and zero dispatch mismatches.",
    ],
    whoNeedsIt: [
      {
        title: "High-Volume Warehouses",
        line: "Automated unit counts, shelf tracking, and real-time space utilization.",
      },
      {
        title: "Dispatch & Fulfillment Hubs",
        line: "Catching dispatch mismatches before trucks leave the bay.",
      },
      {
        title: "Manufacturing Stores",
        line: "Tracking raw materials and finished goods movement automatically.",
      },
      {
        title: "Multi-SKU Distributors",
        line: "Keeping physical racks continuously reconciled with ERP stock.",
      },
    ],
    howItWorks: [
      {
        title: "Capture",
        line: "Collect visual, barcode, RFID, and sensor signals at racks and bays.",
      },
      { title: "Identify", line: "Recognize SKUs, unit counts, pallet IDs, and shelf locations." },
      { title: "Track", line: "Monitor stock movement, space utilization, and dispatch loading." },
      {
        title: "Reconcile",
        line: "Align physical stock directly with your ERP and flag mismatches instantly.",
      },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Do we need all four technologies (CV, Barcode, RFID, Sensors) at once?",
        a: "No. We design the right mix for your warehouse layout and budget — often starting with barcode + vision at dispatch bays and expanding to racks.",
      },
      {
        q: "Does VisionStock sync with our existing ERP or WMS?",
        a: "Yes. Reconciliation updates and dispatch verifications sync cleanly into your ERP or warehouse system via API.",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 05 · CONNECT
   * ------------------------------------------------------------------------- */
  {
    slug: "system-integration",
    pillar: "connect",
    category: "Connect",
    name: "System Integration Layer",
    h1: {
      text: "API and System Integration for Growing Businesses",
      accent: "System Integration",
    },
    shortLine: "Make disconnected systems work together as one connected business.",
    promise:
      "Connect your website, WhatsApp, CRM, ERP, payments, accounting and other tools so data moves without re-entry.",
    metaTitle: "System Integration and API Layer | Admark Digitals",
    metaDescription:
      "Connect CRM, ERP, WhatsApp, websites, payments, accounting, AI, IoT and GPS into one reliable integration layer for businesses across India.",
    whatItIs: [
      "Value comes from how systems work together. Most growing businesses already use multiple tools — a website, Meta ads, WhatsApp, CRM, accounting software, payment gateways or GPS trackers — that do not talk to each other.",
      "We engineer a reliable Admark Integration Layer that connects your channels, core business systems, external APIs and intelligence layers with retries, logging and data hygiene.",
      "Typical patterns we wire include WhatsApp leads into CRM, website forms into sales pipelines, payment statuses into billing, and GPS or IoT feeds into operations dashboards — each assessed against real APIs before it is promised.",
    ],
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: [
        "We type the same information into three systems.",
        "Leads and orders get lost between tools.",
        "Payment status in one system doesn't match another.",
        "We don't have one view of our data.",
        "Every new tool means another spreadsheet export at month-end.",
      ],
    },
    whoNeedsIt: [
      {
        title: "Teams Copying Data Manually",
        line: "Eliminating re-entry between website forms, CRM, ERP and accounting.",
      },
      {
        title: "E-commerce & Payments",
        line: "Syncing online orders, payment statuses and invoices across systems.",
      },
      {
        title: "Multi-tool Operations",
        line: "Connecting WhatsApp, Meta ads, GPS, IoT sensors and third-party APIs.",
      },
      {
        title: "Scaling Businesses",
        line: "Building a clean API backbone before adding AI or BI dashboards.",
      },
    ],
    decisionMakers:
      "Founders, operations heads, IT leads and finance managers who own the system stack.",
    howItWorks: [
      {
        title: "Audit systems and data",
        line: "Map tools, APIs, webhooks and where CSV bridges are still required.",
      },
      {
        title: "Design the integration layer",
        line: "Define schemas, retry rules, security and sync contracts.",
      },
      {
        title: "Build and test connectors",
        line: "Implement two-way syncs and test real payloads before go-live.",
      },
      {
        title: "Monitor and maintain",
        line: "Log sync health and alert when an external API changes.",
      },
    ],
    processHeading: {
      text: "From systems audit to monitored syncs.",
      accent: "monitored syncs.",
    },
    scope: {
      intro:
        "Integration work is scoped after we see your stack. Depending on the audit, a project can include:",
      included: [
        {
          title: "Discovery and design",
          items: [
            "An audit of your systems, APIs, webhooks and data flows.",
            "Integration design: data structures, sync rules, error handling and security.",
          ],
        },
        {
          title: "Build and operations",
          items: [
            "Two-way connectors between your platforms and APIs.",
            "Retries, logging, alerts and monitoring.",
            "Documentation and handover.",
          ],
        },
      ],
      excluded: [
        "Systems with no API or export, unless a bridge is agreed.",
        "Changes made by third-party providers to their APIs — we alert you, but cannot prevent them.",
        "Third-party subscriptions and API fees.",
        "Data clean-up of the source records, unless agreed.",
      ],
      excludedNote:
        "Timeline and team size are set after the systems audit. Each connection is confirmed before development.",
    },
    technology: {
      tools: [
        "REST and webhook connectors",
        "Queued retries and sync logging",
        "Scheduled bridges for CSV or export-only tools where needed",
      ],
      toolsNote:
        "The exact stack follows the systems we connect. We do not invent connectors for tools we cannot access.",
      integrations: [
        "Meta and website lead sources",
        "WhatsApp Business workflows",
        "CRM and ERP systems",
        "Payment gateways and accounting software",
        "AI services, IoT devices, GPS and other external APIs",
      ],
      integrationsNote:
        "Each connection is assessed individually. An integration is not listed as verified until it has been implemented and tested for that client.",
    },
    support: {
      title: "Support after launch.",
      accent: "after launch.",
      options: [
        {
          title: "Go-live monitoring",
          body: "Watch sync health during the agreed launch window and fix connector issues that appear under real traffic.",
        },
        {
          title: "Ongoing maintenance",
          body: "A separate arrangement for API changes, new connectors and alert response.",
        },
      ],
      note: "Third-party API fees and provider outages remain outside Admark's control.",
    },
    ctaSupport:
      "Share the tools you use today — website, WhatsApp, CRM, ERP, payments, GPS — and we will map what can connect cleanly.",
    related: [
      { name: "ERP Development", slug: "erp" },
      { name: "CRM Development", slug: "crm" },
      { name: "WhatsApp Business Automation", slug: "whatsapp-automation" },
      { name: "Business Intelligence (BI)", slug: "business-intelligence" },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can you integrate legacy software or tools that only export CSV/Excel?",
        a: "Yes. Where APIs exist we use direct webhooks or REST integrations; for legacy tools we build automated bridges and scheduled syncs when a bridge is agreed.",
      },
      {
        q: "What happens if one connected service goes down temporarily?",
        a: "We build queued retries, idempotency checks and failure alerts so no order, lead or payment record gets silently dropped.",
      },
      {
        q: "Can you connect WhatsApp leads into our CRM?",
        a: "Yes, when both sides expose a usable API or webhook path. WhatsApp → CRM is one of the patterns we design most often.",
      },
      {
        q: "Do you sync billing with payment gateways?",
        a: "Payment status sync into billing or ERP is common when the gateway and accounting or ERP APIs allow it. Each gateway is assessed in discovery.",
      },
      {
        q: "Is the '11+ API integrations' claim on this page?",
        a: "No. We do not publish an integrations count until it is verified. We describe patterns and scope each connection per client.",
      },
    ],
  },
];
