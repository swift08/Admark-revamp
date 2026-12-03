import type { ServicePageItem } from "./service-pages";

/**
 * The additional capabilities from the AdMark Digitals 30-slide Capability & Product Portfolio,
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
    shortLine: "Map your workflows, identify bottlenecks, and turn repetitive manual handoffs into governed automation.",
    promise: "Process mapping, technology roadmaps, and governed workflow automation aligned to your business goals.",
    metaTitle: "Business Consulting & Process Automation | AdMark Digitals",
    metaDescription:
      "Process mapping, technology roadmaps, and governed workflow automation before writing a single line of code.",
    whatItIs: [
      "Technology is the implementation layer; the business outcome comes first. We do consulting, process mapping, and technology roadmaps for almost all of our custom SaaS and business software clients — auditing how your team operates today before writing code.",
      "Where approvals and handoffs live in email threads, spreadsheets, and WhatsApp chats, we turn them into governed automated workflows with clear rules, role permissions, and a prioritized ROI roadmap.",
    ],
    whoNeedsIt: [
      { title: "Growing MSMEs", line: "Teams outgrowing spreadsheets who need a clear systems roadmap." },
      { title: "Multi-branch Operators", line: "Standardizing disconnected branch workflows before automating." },
      { title: "Operations Leaders", line: "Prioritizing which manual bottlenecks give the fastest ROI." },
      { title: "Founders Scaling Up", line: "Designing scalable SaaS architecture before investing in custom builds." },
    ],
    howItWorks: [
      { title: "Understand", line: "Shadow key workflows across sales, ops, finance, and management." },
      { title: "Diagnose", line: "Map operational bottlenecks, repeated data entry, and hidden costs." },
      { title: "Design", line: "Define the target architecture, tools, and phased rollout plan." },
      { title: "Prioritize ROI", line: "Rank initiatives by impact, effort, and operational readiness." },
    ],
    builtFor: [
      {
        name: "Safe Wheels Group",
        logoSrc: "/clients/safe-wheels.webp",
        logoW: 125,
        logoH: 80,
        caseHref: "/#case-studies",
        note: "SaaS & digital ops roadmap",
      },
      {
        name: "Avighna Speciality Ingredients",
        logoSrc: "/clients/avighna.webp",
        logoW: 103,
        logoH: 80,
        caseHref: "/work",
        note: "Process mapping & tech roadmap",
      },
      {
        name: "Srivatsanika Events",
        logoSrc: "/clients/srivatsanka.webp",
        logoW: 126,
        logoH: 80,
        caseHref: "/#case-studies",
        note: "Workflow & automation roadmap",
      },
      {
        name: "BLX Realty",
        logoSrc: "/clients/blx.webp",
        logoW: 118,
        logoH: 80,
        caseHref: "/work",
        note: "Systems & SaaS consulting",
      },
    ],
    results: [
      {
        number: "₹1.4L",
        label: "Average monthly savings per customer",
        client: "Across SaaS & software consulting clients",
      },
      {
        number: "15+",
        label: "Custom SaaS roadmaps & builds",
        client: "AdMark Digitals",
      },
    ],
    // TODO(consulting testimonials): paste approved quotes from these 3 leaders:
    // 1. { quote: "", author: "Prashanth BS", role: "MD & Chairman, Safe Wheels Group" }
    // 2. { quote: "", author: "Ashita Yaji", role: "MD, Avighna Speciality Ingredients" }
    // 3. { quote: "", author: "Nishit", role: "MD, BLX Realty" }
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can we do consulting first without committing to a full build?",
        a: "Yes. Many clients start with process mapping and a technology roadmap so they know exact scope, priorities, and ROI before building.",
      },
      {
        q: "What do we receive at the end of a consulting engagement?",
        a: "Documented process maps, a phased solution architecture roadmap, and a clear automation ROI breakdown you can act on immediately.",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 02 · AUTOMATE
   * ------------------------------------------------------------------------- */
  {
    slug: "docflow",
    pillar: "automate",
    category: "Automate",
    name: "Document Automation (DocFlow)",
    shortLine: "Turn invoices, POs, contracts, and forms into structured, actionable data automatically.",
    promise: "Eliminate manual data entry at the source — every business document becomes a governed workflow.",
    metaTitle: "DocFlow — Document Automation | AdMark Digitals",
    metaDescription:
      "AI extraction from invoices, purchase orders, contracts, and forms with validation, approval workflows, and direct ERP/accounting integration.",
    whatItIs: [
      "Staff spend hours retyping vendor invoices, purchase orders, delivery challans, and contracts into ERP or accounting software. DocFlow reads incoming documents automatically, extracts structured fields, validates them against your rules, and triggers the next workflow action.",
      "Every document is synced cleanly to your ERP or accounting ledger with a complete audit trail and human review only for exceptions.",
    ],
    whoNeedsIt: [
      { title: "Accounts Payable Teams", line: "Automated vendor invoice extraction, GST checks, and ledger posting." },
      { title: "Logistics & Distributors", line: "Delivery notes, GRNs, and purchase orders parsed without manual typing." },
      { title: "Real Estate & Legal Ops", line: "Structured extraction from agreements, KYC packs, and client forms." },
      { title: "Healthcare & Diagnostics", line: "Intake forms, billing sheets, and lab records digitized cleanly." },
    ],
    howItWorks: [
      { title: "Ingest", line: "Receive PDFs, scans, photos, or emails from vendors and teams." },
      { title: "Extract", line: "AI pulls line items, totals, GST numbers, dates, and metadata." },
      { title: "Validate & Approve", line: "Flag mismatches automatically and route exceptions for quick sign-off." },
      { title: "Sync & Trigger", line: "Push clean records into your ERP/accounting system and trigger next actions." },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can DocFlow handle scanned PDFs and mobile photos, not just digital PDFs?",
        a: "Yes. It is designed for real-world business documents including scanned invoices, multi-page POs, and photographed slips.",
      },
      {
        q: "What happens if a document has unclear numbers or mismatches?",
        a: "Validation rules catch low-confidence fields or total mismatches and route only those exceptions to a human reviewer before syncing.",
      },
    ],
  },
  {
    slug: "voice-ai",
    pillar: "automate",
    category: "Automate",
    name: "Voice AI",
    shortLine: "Always-on inbound and outbound voice operations with intelligent human handoff.",
    promise: "Answer enquiries, book appointments, qualify leads, and run follow-up calls automatically — 24/7.",
    metaTitle: "Voice AI for Business Calls | AdMark Digitals",
    metaDescription:
      "Inbound and outbound Voice AI agents wired to your CRM and ERP for enquiries, appointment booking, lead qualification, confirmations, and payment reminders.",
    whatItIs: [
      "High call volumes overwhelm front desks and sales teams, leading to missed enquiries and inconsistent follow-ups. Our Voice AI agents handle natural inbound and outbound calls connected directly to your CRM, ERP, and business logic.",
      "Inbound agents answer enquiries, book appointments, and check live order status; outbound agents run lead qualification, appointment confirmations, feedback calls, and payment reminders — escalating cleanly to your human team whenever needed.",
    ],
    whoNeedsIt: [
      { title: "Clinics & Diagnostics", line: "24/7 appointment booking, rescheduling, and visit confirmation calls." },
      { title: "Real Estate & Sales Teams", line: "Instant outbound lead qualification and site-visit scheduling." },
      { title: "Service & Logistics Desks", line: "Live booking/order status answers without holding on the line." },
      { title: "Finance & Subscriptions", line: "Polite, consistent payment reminders and renewal confirmations." },
    ],
    howItWorks: [
      { title: "Define call flows", line: "Map inbound FAQs, outbound scripts, and human escalation rules." },
      { title: "Connect business systems", line: "Wire the voice agent to live CRM, ERP, calendar, or order APIs." },
      { title: "Deploy & test", line: "Validate natural dialogue, accents, latency, and fallback handoffs." },
      { title: "Monitor & log", line: "Every call outcome, transcript, and next action syncs straight to CRM." },
    ],
    builtFor: [],
    results: [],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "What happens when a caller asks something complex or wants a person?",
        a: "The agent follows strict escalation rules and hands the call or summary straight to your human team with full context.",
      },
      {
        q: "Can Voice AI read live booking or order status from our system?",
        a: "Yes. Because it connects directly to your CRM/ERP APIs, it can check real-time availability, order status, and log call outcomes automatically.",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 03 · OPERATE
   * ------------------------------------------------------------------------- */
  {
    slug: "fieldops",
    pillar: "operate",
    category: "Operate",
    name: "Field Operations (FieldOps)",
    shortLine: "Coordinate field teams from dispatch to GPS-verified completion.",
    promise: "Schedule, dispatch, track arrival, capture photo proof, collect sign-offs, and log expenses in one mobile app.",
    metaTitle: "FieldOps — Field Workforce Management | AdMark Digitals",
    metaDescription:
      "Mobile field operations software with GPS-verified check-ins, job dispatch, photo proof, customer sign-offs, and expense tracking.",
    whatItIs: [
      "When technicians, installers, or field agents coordinate over phone calls and personal WhatsApp messages, managers have zero visibility on job status or site completion. FieldOps gives your field workforce a clean mobile app wired to a central dispatch board.",
      "Every job moves through a verified execution loop: Schedule → Dispatch → Execute → Verify (GPS, Photo, Sign-off, Expense) → Close.",
    ],
    whoNeedsIt: [
      { title: "Service & Maintenance Teams", line: "Ticket dispatch, arrival timestamps, and repair proof photos." },
      { title: "Installation & Solar/Infra", line: "Site checklists, before/after photos, and customer sign-offs." },
      { title: "Logistics & Delivery Ops", line: "GPS-verified drop-offs, proof of delivery, and trip expenses." },
      { title: "Construction & Site Teams", line: "Daily site logs, attendance, material usage, and supervisor approvals." },
    ],
    howItWorks: [
      { title: "Schedule & Dispatch", line: "Assign jobs to the right technician or crew with full site details." },
      { title: "GPS Arrival & Execute", line: "Field staff log arrival and complete guided task checklists on mobile." },
      { title: "Photo & Sign-off", line: "Capture mandatory photos, digital customer sign-off, and expenses." },
      { title: "Close & Bill", line: "Sync completed jobs straight to your ERP or invoicing workflow." },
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
    shortLine: "Connect vehicles, drivers, GPS, and QR telemetry into one live operations view.",
    promise: "Track live locations, geofences, fuel, trips, driver profiles, and predictive maintenance in one platform.",
    metaTitle: "Fleet Management & Telemetry Software | AdMark Digitals",
    metaDescription:
      "Fleet management software combining live GPS tracking, geofencing, QR vehicle and driver profiles, fuel and trip analytics, and maintenance alerts.",
    whatItIs: [
      "Running a fleet on paper trip sheets and scattered GPS apps hides fuel leaks, unscheduled stops, and overdue maintenance. Our Fleet Management platform connects Vehicle + Driver + GPS + QR telemetry into one live command view.",
      "From QR-based vehicle and driver profiles (as built in REXU) to geofencing, fuel analytics, and predictive maintenance reminders, management sees every vehicle in real time.",
    ],
    whoNeedsIt: [
      { title: "Logistics & Transport", line: "Live trip logs, branch reconciliation, fuel checks, and geofences." },
      { title: "Passenger & Fleet Operators", line: "Driver profiles, QR safety access, route compliance, and alerts." },
      { title: "Distribution Fleets", line: "Vehicle utilization, delivery routes, and preventive servicing." },
      { title: "Equipment & Rental Fleets", line: "Asset tracking, usage logs, and scheduled maintenance reminders." },
    ],
    howItWorks: [
      { title: "Profile Vehicles & Drivers", line: "Set up digital QR vehicle cards, driver logs, and compliance docs." },
      { title: "Connect GPS & Telemetry", line: "Stream live locations, geofences, and trip events into one map." },
      { title: "Track Fuel & Trips", line: "Monitor trip sheets, mileage anomalies, and branch expenses." },
      { title: "Automate Maintenance", line: "Trigger service alerts before breakdowns take vehicles off the road." },
    ],
    builtFor: [
      { name: "REXU", logoSrc: "/clients/rexu.webp", logoW: 389, logoH: 80, caseHref: "/work", note: "QR vehicle and driver profiles" },
      { name: "Safe Wheels Group", logoSrc: "/clients/safe-wheels.webp", logoW: 125, logoH: 80, caseHref: "/#case-studies", note: "Paperless fleet ops" },
      { name: "Reliable Logistics Solutions", logoSrc: "/clients/reliable.webp", logoW: 262, logoH: 80, caseHref: "/work" },
    ],
    results: [],
    testimonials: [],
    // TODO(fleet screens): add real fleet dashboard screenshots when available.
    screens: [],
    faqs: [
      {
        q: "Can this work with our existing GPS hardware or trackers?",
        a: "Yes. We integrate with standard GPS device feeds and APIs alongside mobile and QR check-ins.",
      },
      {
        q: "Does it replace paper trip sheets and manual fuel registers?",
        a: "Yes. Drivers and branch supervisors log trips, fuel, and expenses digitally with instant reconciliation for management.",
      },
    ],
  },

  /* -------------------------------------------------------------------------
   * 04 · INTELLIGENCE
   * ------------------------------------------------------------------------- */
  {
    slug: "business-intelligence",
    pillar: "intelligence",
    category: "Intelligence",
    name: "Business Intelligence (BI)",
    shortLine: "From fragmented reports to one trusted executive command centre.",
    promise: "Unify CRM, ERP, website, marketing, WhatsApp, finance, accounting, and operations into live leadership dashboards.",
    metaTitle: "Business Intelligence & Executive Dashboards | AdMark Digitals",
    metaDescription:
      "Executive command centre dashboards unifying CRM, ERP, marketing, WhatsApp, finance, and operations for real-time revenue, margin, and KPI tracking.",
    whatItIs: [
      "Founders shouldn't wait until month-end for someone to merge six Excel sheets just to know true margins or funnel performance. Our Business Intelligence layer connects all 8 operational sources into one trusted executive command centre.",
      "Track live revenue, margins, sales funnel velocity, and operational KPIs from a single source of truth — so leadership can spot issues early and act fast.",
    ],
    whoNeedsIt: [
      { title: "Founders & CXOs", line: "One daily view of revenue, margins, cash, and pipeline without chasing reports." },
      { title: "Multi-branch Businesses", line: "Compare branch performance, stock turns, and collections side by side." },
      { title: "Marketing & Growth Teams", line: "Tie ad spend and website traffic directly to closed CRM revenue." },
      { title: "Finance & Ops Heads", line: "Live margin analysis, overdue tracking, and operational bottleneck alerts." },
    ],
    howItWorks: [
      { title: "Connect Data", line: "Pull live feeds from CRM, ERP, accounting, marketing, and WhatsApp." },
      { title: "Model Metrics", line: "Define clean, consistent calculations for revenue, margin, and KPIs." },
      { title: "Build Command Views", line: "Deliver role-based executive and department dashboards." },
      { title: "Act on Signals", line: "Set automated alerts and scheduled summaries when metrics drift." },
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
    pillar: "intelligence",
    category: "Intelligence",
    name: "AI-Powered Inventory",
    shortLine: "Predict inventory instead of reacting to stockouts and dead capital.",
    promise: "Demand forecasting, days-remaining runway, inventory health, and automated reorder PO suggestions.",
    metaTitle: "AI-Powered Inventory Forecasting | AdMark Digitals",
    metaDescription:
      "Predictive inventory software with demand forecasting, days-remaining runway, inventory health scoring, and automated reorder recommendations.",
    whatItIs: [
      "Static reorder levels either leave you out of stock on fast movers or tie up working capital in slow-moving SKUs. Our AI-Powered Inventory engine analyzes historical sales and lead times to forecast demand and calculate exact days remaining per SKU.",
      "The system continuously scores inventory health and recommends timely purchase orders before stockouts happen.",
    ],
    whoNeedsIt: [
      { title: "Distributors & Wholesalers", line: "Balancing hundreds of SKUs across fast movers and seasonal demand." },
      { title: "Manufacturing Plants", line: "Forecasting raw-material runway so production lines never stall." },
      { title: "Multi-store Retail", line: "Right-sizing branch stock and preventing over-ordering." },
      { title: "E-commerce & D2C Brands", line: "Protecting bestsellers from stockouts while freeing locked capital." },
    ],
    howItWorks: [
      { title: "Connect Sales & Stock", line: "Ingest historical sales, current stock, and supplier lead times." },
      { title: "Forecast Demand", line: "Predict upcoming SKU demand and calculate days of runway remaining." },
      { title: "Score Health", line: "Highlight stockout risks, slow movers, and excess capital lock-up." },
      { title: "Trigger Reorders", line: "Generate recommended POs straight into your procurement workflow." },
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
        a: "Yes. It can run as a module inside your AdMark ERP or plug into your existing inventory and billing feeds.",
      },
    ],
  },
  {
    slug: "quality-inspection",
    pillar: "intelligence",
    category: "Intelligence",
    name: "AI Quality Inspection",
    shortLine: "Computer vision at the point of production for defect detection and verification.",
    promise: "Automated visual defect detection, assembly verification, packaging checks, and pass/fail quality logs.",
    metaTitle: "AI Quality Inspection & Production Vision | AdMark Digitals",
    metaDescription:
      "Production-line computer vision for visual defect detection, product classification, assembly verification, packaging inspection, and edge inference.",
    whatItIs: [
      "Manual visual inspection slows down lines, misses subtle defects during long shifts, and leaves inconsistent paper records. Our AI Quality Inspection pipeline runs computer vision models right at the point of production (Camera → Vision Model → Detection → Decision → Quality Record).",
      "It handles visual defect detection, product classification, assembly verification, and packaging inspection — with automated pass/fail workflows and low-latency edge inference.",
    ],
    whoNeedsIt: [
      { title: "Discrete Manufacturing", line: "Detecting surface defects, missing parts, and assembly errors." },
      { title: "Packaging & FMCG Lines", line: "Verifying labels, seals, print legibility, and pack completeness." },
      { title: "Automotive & Components", line: "High-speed classification and traceable per-unit quality logs." },
      { title: "Food & Pharma Packaging", line: "Consistent batch inspection with automated reject alerts." },
    ],
    howItWorks: [
      { title: "Capture & Label", line: "Collect real line images under actual lighting and define defect classes." },
      { title: "Train Vision Model", line: "Build and validate a custom detection model for your exact products." },
      { title: "Deploy at the Edge", line: "Run real-time inference at the camera station with pass/fail alerts." },
      { title: "Log Quality Records", line: "Store every inspection event and defect image in a searchable dashboard." },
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
    pillar: "intelligence",
    category: "Intelligence",
    name: "VisionOps (CCTV Intelligence)",
    shortLine: "Turn existing CCTV feeds into real-time operational event detection.",
    promise: "Detect PPE exceptions, restricted zones, machine idle time, occupancy, material movement, and queues automatically.",
    metaTitle: "VisionOps — CCTV Operational Intelligence | AdMark Digitals",
    metaDescription:
      "Computer vision on existing CCTV cameras for PPE compliance, restricted zone alerts, machine idle detection, occupancy, material movement, and queue monitoring.",
    whatItIs: [
      "Most factories, warehouses, and commercial spaces already have CCTV cameras recording hours of footage nobody watches until after an incident. VisionOps turns your existing CCTV streams into an active operational intelligence layer (Existing CCTV → Computer Vision → Event Detection → Alert → Dashboard).",
      "It monitors safety and flow events — PPE compliance, restricted zones, machine state, occupancy, material movement, and queues — and sends real-time alerts to supervisors.",
    ],
    whoNeedsIt: [
      { title: "Factories & Industrial Plants", line: "PPE exceptions, restricted zone entry, and machine idle-time tracking." },
      { title: "Warehouses & Yards", line: "Loading-bay activity, material movement, and safety zone alerts." },
      { title: "Retail & Hospitality", line: "Queue length detection, footfall occupancy, and counter responsiveness." },
      { title: "Commercial Facilities", line: "Automated operational logging without adding manual security staff." },
    ],
    howItWorks: [
      { title: "Audit Existing Cameras", line: "Assess camera angles, lighting, and environment for target events." },
      { title: "Configure Event Rules", line: "Define zones, PPE rules, idle thresholds, and alert channels." },
      { title: "Deploy Vision Pipeline", line: "Connect live feeds to event detection and supervisor alerts." },
      { title: "Review Live Dashboard", line: "Track timestamped events, clips, and trends from one control view." },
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
    pillar: "intelligence",
    category: "Intelligence",
    name: "VisionStock (Smart Warehouse)",
    shortLine: "See what is happening inside the warehouse — physical-to-digital alignment.",
    promise: "Combine Computer Vision, Barcode, RFID, and Sensors for stock counting, shelf visibility, and dispatch verification.",
    metaTitle: "VisionStock — Smart Warehouse Intelligence | AdMark Digitals",
    metaDescription:
      "Smart warehouse platform combining computer vision, barcode, RFID, and sensors for automated stock counting, shelf visibility, movement tracking, and dispatch reconciliation.",
    whatItIs: [
      "Warehouse stock on paper rarely matches what is actually on the shelf. VisionStock bridges the physical warehouse and your digital ERP using a 3-layer architecture: Computer Vision + Barcode + RFID + Sensors → Inventory Intelligence → ERP / Warehouse System.",
      "Follow every item through Capture → Identify → Track → Reconcile for faster stock counts, shelf visibility, space utilization, and zero dispatch mismatches.",
    ],
    whoNeedsIt: [
      { title: "High-Volume Warehouses", line: "Automated unit counts, shelf tracking, and real-time space utilization." },
      { title: "Dispatch & Fulfillment Hubs", line: "Catching dispatch mismatches before trucks leave the bay." },
      { title: "Manufacturing Stores", line: "Tracking raw materials and finished goods movement automatically." },
      { title: "Multi-SKU Distributors", line: "Keeping physical racks continuously reconciled with ERP stock." },
    ],
    howItWorks: [
      { title: "Capture", line: "Collect visual, barcode, RFID, and sensor signals at racks and bays." },
      { title: "Identify", line: "Recognize SKUs, unit counts, pallet IDs, and shelf locations." },
      { title: "Track", line: "Monitor stock movement, space utilization, and dispatch loading." },
      { title: "Reconcile", line: "Align physical stock directly with your ERP and flag mismatches instantly." },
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
    shortLine: "Make disconnected systems work together as one connected business.",
    promise: "Connect Meta, Website, WhatsApp, CRM, ERP, Payments, Accounting, AI, IoT, GPS, and external APIs cleanly.",
    metaTitle: "System Integration & API Layer | AdMark Digitals",
    metaDescription:
      "Connect disconnected business tools — Meta, Website, WhatsApp, CRM, ERP, Payments, Accounting, AI, IoT, GPS, and external APIs — into one reliable integration layer.",
    whatItIs: [
      "Value comes from how systems work together. Most growing businesses already use multiple tools — a website, Meta ads, WhatsApp, CRM, accounting software, payment gateways, or GPS trackers — that don't talk to each other.",
      "We engineer a reliable AdMark Integration Layer that connects your channels, core business systems, external APIs, and intelligence layers with proper retries, logging, and data hygiene.",
    ],
    whoNeedsIt: [
      { title: "Teams Copying Data Manually", line: "Eliminating re-entry between website forms, CRM, ERP, and accounting." },
      { title: "E-commerce & Payments", line: "Syncing online orders, Razorpay/payment statuses, and GST invoices." },
      { title: "Multi-tool Operations", line: "Connecting WhatsApp, Meta ads, GPS, IoT sensors, and third-party APIs." },
      { title: "Scaling Businesses", line: "Building a clean API backbone before adding AI or BI dashboards." },
    ],
    howItWorks: [
      { title: "Audit Systems & Data", line: "Map every tool, API, webhook, and data flow across your stack." },
      { title: "Design Integration Layer", line: "Define clean schemas, sync rules, error handling, and security." },
      { title: "Build & Test Connectors", line: "Implement reliable two-way syncs between your platforms and APIs." },
      { title: "Monitor & Maintain", line: "Log sync health and alert automatically if an external API changes." },
    ],
    builtFor: [],
    results: [{ number: "11+", label: "Production API integrations shipped", client: "AdMark Digitals" }],
    testimonials: [],
    screens: [],
    faqs: [
      {
        q: "Can you integrate legacy software or tools that only export CSV/Excel?",
        a: "Yes. Where APIs exist we use direct webhooks/REST integrations; for legacy tools we build automated bridges and scheduled syncs.",
      },
      {
        q: "What happens if one connected service goes down temporarily?",
        a: "We build queued retries, idempotency checks, and failure alerts so no order, lead, or payment record gets lost.",
      },
    ],
  },
];
