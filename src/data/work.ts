export type FeaturedProject = {
  name: string;
  url: string;
  domain: string;
  tag: string;
  headline: string;
  body: string;
  /** Website preview shown when the featured card expands */
  previewImage?: string;
};

export type ClientProject = {
  name: string;
  url?: string;
  location?: string;
  quote: string;
  previewImage?: string;
};

/** @deprecated Use SOFTWARE_PROJECTS / CLIENT_WEBSITES */
export type CaseStudy = {
  ref: string;
  name: string;
  tag: string;
  body: string;
  url?: string;
  previewImage?: string;
};

export type WorkShowcase = {
  id: string;
  name: string;
  tag: string;
  body: string;
  image: string;
  /** Intrinsic size of `image`, so the browser can reserve space before it loads. */
  imageWidth: number;
  imageHeight: number;
  /** Describes what the picture shows. */
  imageAlt: string;
  url: string;
};

export const FEATURED_PROJECT: FeaturedProject = {
  name: "REXU",
  url: "https://rexu.in/",
  domain: "rexu.in",
  tag: "Fleet management SaaS · Beta",
  headline: "Technology that speaks when you can't.",
  body: "REXU is a fleet management SaaS for logistics companies, cab operators and fleet owners. It covers vehicle tracking, driver management and operational oversight, with QR-based vehicle and driver profiles. Currently in beta testing.",
  previewImage: "/work/rexu-site.webp",
};

/** Software / product builds — 6 total with REXU featured above */
export const SOFTWARE_PROJECTS: CaseStudy[] = [
  {
    ref: "01",
    name: "Rent Flow",
    tag: "SaaS · Rent Management",
    body: "Rent management for multi-owner properties — on-time rent emails, invoice creation, cash book, bank statements, GST/tax account users, and monthly expenses like water bills.",
  },
  // ponytail: 4 more software projects TBD — fill to 6 total with REXU
];

/** Client websites — exactly 5 */
export const CLIENT_WEBSITES: ClientProject[] = [
  {
    name: "Dronark Aerospace",
    url: "https://dronarkaerospace.com",
    quote:
      "Not just a client. A founder-led decision. Founded by Drone Prathap, Dronark represents ambition and aerospace innovation — we built a digital presence to match that scale.",
    previewImage: "/work/dronark-site.webp",
  },
  {
    name: "Vivid Infrastructures",
    location: "Mysuru",
    url: "https://www.vividinfrastructures.com/",
    quote:
      "Everything was perfect from the first design. The website looks great and the team's follow-up was excellent. We couldn't be happier with the results.",
    previewImage: "/work/vivid-preview.webp",
  },
  {
    name: "Naidile",
    url: "https://www.naidile.com",
    quote:
      "Professional execution with a strong understanding of our brand vision. Clean, modern, and delivered on time.",
    previewImage: "/work/naidile-preview.webp",
  },
  {
    name: "Nandini Decor",
    url: "https://www.nandinidecor.com",
    quote:
      "The design reflects our creativity beautifully. Smooth communication and a very refined outcome.",
    previewImage: "/work/nandini-site.webp",
  },
  {
    name: "DEE Events",
    url: "https://www.deeevents.in",
    quote:
      "A vibrant and well-structured website that showcases our events perfectly. The team understood our requirements clearly.",
    // TODO(asset): add a real screenshot of deeevents.in as previewImage. The old /work/dee-events-site.webp was another client's site (Makeup Republic) and must not be reused.
  },
];

/** @deprecated alias — websites only */
export const CLIENT_PROJECTS = CLIENT_WEBSITES;

/** Industry visual cards for homepage 3D coverflow */
export const WORK_SHOWCASE: WorkShowcase[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    tag: "ERP · Operations",
    body: "Shop-floor systems and production tooling built around real workflows — not templates.",
    image: "/work/work-manufacturing.webp",
    imageWidth: 600,
    imageHeight: 900,
    imageAlt:
      "Close-up of machined steel flanges on a workbench in front of a CNC machining centre in a dimly lit factory",
    url: "/work",
  },
  {
    id: "saas",
    name: "SaaS Platforms",
    tag: "Product · Scale",
    body: "Multi-tenant products with clean architecture, billing-ready foundations, and room to grow.",
    image: "/work/work-saas.webp",
    imageWidth: 600,
    imageHeight: 900,
    imageAlt:
      "Laptop on a dark desk showing an analytics dashboard with line, bar and donut charts, with more chart panels floating beside it",
    url: "https://rexu.in/",
  },
  {
    id: "salon",
    name: "Beauty & Salon",
    tag: "Brand · Bookings",
    body: "Polished digital presence for wellness and salon brands that need to convert walk-ins online.",
    image: "/work/work-salon.webp",
    imageWidth: 600,
    imageHeight: 900,
    imageAlt:
      "Bright salon interior with a marble vanity, a vase of roses and skincare bottles, and styling chairs reflected in a tall arched mirror",
    url: "/work",
  },
  {
    id: "infrastructure",
    name: "Infrastructure",
    tag: "Web · Corporate",
    body: "Authoritative sites for builders and infrastructure firms — clear, credible, conversion-led.",
    image: "/work/work-infrastructure.webp",
    imageWidth: 600,
    imageHeight: 900,
    imageAlt:
      "Concrete and steel building under construction at sunset, with scaffolding and an exposed steel frame against an orange and purple sky",
    url: "https://www.vividinfrastructures.com/",
  },
  {
    id: "aerospace",
    name: "Drones & Aerospace",
    tag: "Web · Brand",
    body: "High-ambition digital platforms for aerospace and drone companies ready to look the part.",
    image: "/work/work-aerospace.webp",
    imageWidth: 600,
    imageHeight: 900,
    imageAlt:
      "Black camera drone with a gimbal and a red navigation light hovering inside a dark hangar lit in blue",
    url: "https://dronarkaerospace.com",
  },
];
