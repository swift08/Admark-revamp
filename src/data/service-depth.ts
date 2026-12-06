import type { ServicePageItem } from "@/data/service-pages";

/**
 * Extra sections for service pages that were only a short overview.
 * Nothing here is a client result. Each page says the work is scoped before a build starts.
 */
type Depth = Pick<
  ServicePageItem,
  "buildStatus" | "decisionMakers" | "problems" | "scope" | "modules" | "ctaSupport"
>;

function offer(input: {
  note: string;
  decisionMakers: string;
  problems: readonly string[];
  included: readonly { title: string; items: readonly string[] }[];
  excluded: readonly string[];
  modules: readonly { name: string; availability: string }[];
  moduleIntro: string;
}): Depth {
  return {
    buildStatus: {
      label: "Scoped before we build",
      note: input.note,
    },
    decisionMakers: input.decisionMakers,
    problems: {
      title: "Problems businesses bring to us.",
      accent: "bring to us.",
      items: input.problems,
    },
    scope: {
      intro:
        "A project includes only what we agree in writing. The list below is the usual shape, not a fixed product.",
      included: input.included,
      excluded: input.excluded,
      excludedNote:
        "Anything not listed is out of scope until we add it to the project. We will say so if a simpler process change is the better answer.",
    },
    modules: {
      title: "What a build can include.",
      accent: "can include.",
      intro: input.moduleIntro,
      items: input.modules,
      note: "We agree which of these are in the first release. Later items wait until the first workflow is in daily use.",
    },
    ctaSupport:
      "Tell us how the work is done today. The first consultation is free, and we scope the build with you before any work starts.",
  };
}

const PER_PROJECT = "Agreed per project";

export const DOCFLOW_DEPTH = offer({
  note: "DocFlow is set up around the documents your team already handles. We agree the document types, the checks, and the system it posts into before any build starts. It is not a product you switch on.",
  decisionMakers:
    "Accounts payable leads, operations managers, and founders who still have staff retyping invoices, purchase orders, or forms.",
  problems: [
    "Vendor invoices and delivery notes are retyped into the accounts system.",
    "GST numbers, totals, or line items are wrong by the time they are posted.",
    "There is no record of who approved a document, or why an exception was passed.",
    "Scans and phone photos sit in email until someone has time to open them.",
    "The same purchase order is checked in two places and the numbers do not match.",
  ],
  included: [
    {
      title: "Documents in",
      items: [
        "A path for PDFs, scans, and phone photos your team already receives.",
        "The document types we agree: invoices, purchase orders, delivery notes, or forms.",
      ],
    },
    {
      title: "Checks",
      items: [
        "Field extraction for the values you actually post.",
        "Rules that hold back low-confidence fields and total mismatches.",
        "A review step so a person sees only the exceptions.",
      ],
    },
    {
      title: "Where it posts",
      items: [
        "A write into the ERP or accounting system you already use, if it has an interface we can use.",
        "A record of what was extracted, what was changed, and what was posted.",
      ],
    },
  ],
  excluded: [
    "Replacing your ERP or accounting software.",
    "Scanners, cameras, or a backfile of old documents, unless that is part of the agreement.",
    "A guarantee of a read rate. Accuracy depends on the documents we test with you.",
  ],
  moduleIntro:
    "These are the pieces a document project is usually made of. We turn on only the ones that match the documents you handle.",
  modules: [
    { name: "Inbox and upload", availability: PER_PROJECT },
    { name: "Field extraction", availability: PER_PROJECT },
    { name: "Validation rules", availability: PER_PROJECT },
    { name: "Exception review", availability: PER_PROJECT },
    { name: "ERP or accounts posting", availability: PER_PROJECT },
    { name: "Audit record", availability: PER_PROJECT },
  ],
});

export const VOICE_AI_DEPTH = offer({
  note: "A voice agent is scripted around your calls and connected only to systems that have an interface we can use. We agree the call types and the handoff rules before any build starts.",
  decisionMakers:
    "Owners and front-desk or sales leads who lose enquiries because calls go unanswered or follow-up is inconsistent.",
  problems: [
    "Enquiries arrive when the desk is busy, and nobody calls back.",
    "The same questions are answered differently by different people.",
    "Appointment booking depends on one person being free.",
    "Outbound reminders are skipped when the team is on other calls.",
    "Call notes never reach the CRM, so the next person starts from nothing.",
  ],
  included: [
    {
      title: "Call design",
      items: [
        "The inbound questions and outbound scripts we agree.",
        "Rules for when the agent must hand the call to a person.",
      ],
    },
    {
      title: "Connection",
      items: [
        "A link to your CRM, calendar, or order system where an interface exists.",
        "A written outcome for each call, stored where your team already works.",
      ],
    },
    {
      title: "Trial",
      items: [
        "A test on your real questions before the line goes live.",
        "A review of handoffs, not a promise about accents or speed.",
      ],
    },
  ],
  excluded: [
    "Phone numbers, telecom lines, and call charges.",
    "Replacing your CRM.",
    "Calls that need a judgement your team has not written down.",
  ],
  moduleIntro:
    "A voice project uses only the call types you want handled. The rest stay with your team.",
  modules: [
    { name: "Inbound questions", availability: PER_PROJECT },
    { name: "Appointment booking", availability: PER_PROJECT },
    { name: "Outbound reminders", availability: PER_PROJECT },
    { name: "Human handoff", availability: PER_PROJECT },
    { name: "CRM call log", availability: PER_PROJECT },
  ],
});

export const FIELDOPS_DEPTH = offer({
  note: "FieldOps is scoped around how your field team works, whether that is sales visits, deliveries, installations, or driver tasks. We agree the features and the price before any work starts.",
  decisionMakers:
    "Operations managers and owners whose field staff coordinate jobs over phone calls and personal WhatsApp chats.",
  problems: [
    "A manager cannot see which jobs are done until someone calls in.",
    "Proof of a visit is a chat photo with no job number attached.",
    "The same job is assigned twice, or not assigned at all.",
    "Expenses from the field arrive days later, on paper.",
    "Customers sign nothing, so a dispute has no record.",
  ],
  included: [
    {
      title: "Dispatch",
      items: [
        "A board for the jobs you want tracked.",
        "Assignment to the person who will do the work.",
      ],
    },
    {
      title: "On site",
      items: [
        "The checks we agree: arrival, photos, a sign-off, or an expense.",
        "A phone screen the field person can complete without a desk.",
      ],
    },
    {
      title: "Close",
      items: [
        "A status the office can see without calling the field.",
        "The record of what was captured on that job.",
      ],
    },
  ],
  excluded: [
    "Phones, SIM cards, and mobile data.",
    "GPS hardware, unless a separate arrangement is agreed.",
    "Your existing billing or payroll system, unless we connect to it on purpose.",
  ],
  moduleIntro:
    "The steps follow the work your team already does. We do not add a step you do not use.",
  modules: [
    { name: "Job list", availability: PER_PROJECT },
    { name: "Dispatch", availability: PER_PROJECT },
    { name: "Arrival check", availability: PER_PROJECT },
    { name: "Photo proof", availability: PER_PROJECT },
    { name: "Customer sign-off", availability: PER_PROJECT },
    { name: "Expense note", availability: PER_PROJECT },
  ],
});

export const BI_DEPTH = offer({
  note: "A dashboard project starts from the numbers you already trust. We agree the sources, the definitions, and who may see each view before any build starts.",
  decisionMakers:
    "Founders and finance or operations leads who still assemble the monthly picture from separate sheets and tools.",
  problems: [
    "Revenue, margin, and collections live in different files.",
    "Two people calculate the same figure differently.",
    "Branch numbers arrive too late to change the week.",
    "Marketing spend is not next to the sales that followed it.",
    "Someone spends a day each month copying totals into one sheet.",
  ],
  included: [
    {
      title: "Sources",
      items: [
        "The systems we agree to read, such as your accounts tool, CRM, or sheets.",
        "A written definition for each number on the first views.",
      ],
    },
    {
      title: "Views",
      items: [
        "The founder view and the department views we agree.",
        "Access so a manager sees their own area, not every branch.",
      ],
    },
  ],
  excluded: [
    "Replacing the systems the numbers come from.",
    "A number we cannot trace back to a source you use.",
    "Forecasts presented as facts.",
  ],
  moduleIntro:
    "The first release is a small set of views. More sources are added only after those views are used.",
  modules: [
    { name: "Source connection", availability: PER_PROJECT },
    { name: "Metric definitions", availability: PER_PROJECT },
    { name: "Founder view", availability: PER_PROJECT },
    { name: "Branch or team view", availability: PER_PROJECT },
    { name: "Scheduled summary", availability: PER_PROJECT },
  ],
});

export const AI_INVENTORY_DEPTH = offer({
  note: "Inventory forecasting is built on your own sales and purchase history. We agree the SKUs, the lead times, and who acts on a suggestion before any build starts. A suggestion is not an order until a person confirms it.",
  decisionMakers:
    "Owners and purchase managers who either run out of fast-moving stock or hold too much of what does not sell.",
  problems: [
    "Reorder levels were set once and never match current sales.",
    "A stockout shows up only when a customer order cannot be filled.",
    "Slow stock keeps being reordered because the sheet says so.",
    "Purchase suggestions are not tied to supplier lead time.",
    "The warehouse count and the system count disagree.",
  ],
  included: [
    {
      title: "History",
      items: [
        "The sales and purchase history we agree to use.",
        "Lead times for the suppliers in the first set of SKUs.",
      ],
    },
    {
      title: "Suggestions",
      items: [
        "A days-remaining view for those SKUs.",
        "A reorder suggestion a person can accept or ignore.",
      ],
    },
  ],
  excluded: [
    "Automatic purchase orders sent to a supplier without a person confirming them.",
    "A forecast accuracy promise. It depends on the history we test.",
    "Warehouse hardware.",
  ],
  moduleIntro:
    "Forecasting covers the SKUs we agree. The rest of the catalogue can stay on your current reorder rule.",
  modules: [
    { name: "Sales history", availability: PER_PROJECT },
    { name: "Lead times", availability: PER_PROJECT },
    { name: "Days remaining", availability: PER_PROJECT },
    { name: "Reorder suggestion", availability: PER_PROJECT },
    { name: "Exception list", availability: PER_PROJECT },
  ],
});

export const QUALITY_INSPECTION_DEPTH = offer({
  note: "A vision check is trained on examples from your own line. We agree the defect types, the camera position, and what a fail does before any build starts. We do not claim a detection rate until we have tested your parts.",
  decisionMakers:
    "Plant heads and quality leads who still rely on a person to look at every piece at the end of a shift.",
  problems: [
    "Defects are caught late, after more work has been added.",
    "The pass and fail record is a paper sheet.",
    "Two inspectors mark the same defect differently.",
    "A missed part in an assembly is found by the customer.",
    "There is no photo tied to the batch that failed.",
  ],
  included: [
    {
      title: "The check",
      items: [
        "The defect or assembly checks we agree, using photos from your line.",
        "A pass or fail the line can act on.",
      ],
    },
    {
      title: "The record",
      items: [
        "A log of the decision and the image, for the batches in scope.",
        "A way for a person to override a decision.",
      ],
    },
  ],
  excluded: [
    "Cameras, lights, and mounting, unless they are part of the agreement.",
    "A published detection percentage before your parts have been tested.",
    "Inspection of defect types we did not train on.",
  ],
  moduleIntro:
    "Each check is one decision on the line. We start with the defect that costs you the most.",
  modules: [
    { name: "Image capture", availability: PER_PROJECT },
    { name: "Defect check", availability: PER_PROJECT },
    { name: "Assembly check", availability: PER_PROJECT },
    { name: "Pass or fail", availability: PER_PROJECT },
    { name: "Quality log", availability: PER_PROJECT },
  ],
});

export const VISIONOPS_DEPTH = offer({
  note: "VisionOps uses cameras you already have, where the image is good enough for the event you care about. We agree the events and who receives an alert before any build starts.",
  decisionMakers:
    "Factory and warehouse managers who have cameras recording, and no one watching them until something has already gone wrong.",
  problems: [
    "CCTV is reviewed only after an incident.",
    "A restricted area is entered and nobody is told at the time.",
    "A machine sits idle and the reason is written up later, if at all.",
    "PPE gaps are spotted on a walk-around, not as they happen.",
    "Queues and crowding are noticed only when a customer complains.",
  ],
  included: [
    {
      title: "Cameras",
      items: [
        "A check of which existing cameras can see the event.",
        "The events we agree, such as a zone entry or a stopped machine.",
      ],
    },
    {
      title: "Alerts",
      items: [
        "A message to the person who should act.",
        "A short record of the event, not a promise to store every hour of video.",
      ],
    },
  ],
  excluded: [
    "New cameras, cabling, or a security-operations contract.",
    "Face recognition or any use we have not agreed.",
    "Replacing your guards or supervisors.",
  ],
  moduleIntro: "We connect the events you named. A camera that cannot see the event is left out.",
  modules: [
    { name: "Camera check", availability: PER_PROJECT },
    { name: "Zone alert", availability: PER_PROJECT },
    { name: "Idle machine", availability: PER_PROJECT },
    { name: "PPE event", availability: PER_PROJECT },
    { name: "Supervisor alert", availability: PER_PROJECT },
  ],
});

export const VISIONSTOCK_DEPTH = offer({
  note: "A warehouse view is scoped to the aisles, the identifiers, and the system you already use to record stock. We agree what is counted and how a mismatch is resolved before any build starts.",
  decisionMakers:
    "Warehouse and inventory leads whose shelf count and system count are not the same at the end of the day.",
  problems: [
    "A cycle count takes the team off dispatch for a day.",
    "The system says a bin is full and the shelf is empty.",
    "A dispatch leaves with the wrong quantity and the error is found by the customer.",
    "Barcode, the sheet, and the rack each tell a different story.",
    "Nobody can see which aisle was last checked.",
  ],
  included: [
    {
      title: "Count",
      items: [
        "The locations and the identifier you already use, such as a barcode.",
        "A comparison against the stock record for those locations.",
      ],
    },
    {
      title: "Mismatch",
      items: [
        "A list of locations where the count and the system disagree.",
        "A person confirms the correction. The system does not silently overwrite stock.",
      ],
    },
  ],
  excluded: [
    "Racks, labels, scanners, or RFID tags, unless they are part of the agreement.",
    "A full-warehouse promise from a pilot on one aisle.",
    "Replacing your warehouse or ERP system.",
  ],
  moduleIntro:
    "The first release covers the locations we walk with you. The rest of the warehouse stays on your current count.",
  modules: [
    { name: "Location list", availability: PER_PROJECT },
    { name: "Barcode or tag read", availability: PER_PROJECT },
    { name: "Shelf count", availability: PER_PROJECT },
    { name: "Mismatch list", availability: PER_PROJECT },
    { name: "Confirmed stock correction", availability: PER_PROJECT },
  ],
});
