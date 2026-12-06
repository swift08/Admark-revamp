import { CAREER_OPENINGS } from "@/data/careers";
import { CAREERS_WHATSAPP_URL } from "@/lib/contact";
import { CLIENT_WEBSITES } from "@/data/work";
import { CONTACT_FAQS } from "@/data/contact-faqs";
import { PAGE_SEO_DEFAULTS } from "@/data/page-seo";
import { INSTAGRAM_ITEMS } from "@/data/instagram";
import {
  AEO_FACTS,
  PREVIEW_AEO_LEAD,
  PREVIEW_CASES,
  PREVIEW_KPIS,
  PREVIEW_LOGOS,
  PREVIEW_PAPERS,
} from "@/data/preview-landing";
import { RESEARCH_ARTICLES } from "@/data/research-articles";
import { SCAN_PROFILES } from "@/data/scan-profiles";
import { SERVICE_PAGES } from "@/data/service-pages";
import { answersToCaseDisplay } from "@/cms/case-study-questionnaire";
import type {
  CmsAboutPage,
  CmsCareersPage,
  CmsHomepage,
  CmsSiteSettings,
  CmsSnapshot,
} from "@/cms/types";

function idFrom(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function defaultHomepage(): CmsHomepage {
  return {
    hero: {
      line1: "Cut manual work.",
      line2: "Run your business",
      accentLine: "on one system.",
      subcopy:
        "We design and build custom software, websites, apps and automations that simplify operations, reduce manual work and help businesses grow.",
      primaryCtaLabel: "Book a Free Consultation",
      secondaryCtaLabel: "See Our Work",
      trustedByLabel: "Trusted by",
    },
    about: {
      eyebrow: "About",
      heading: "We don’t build software for the sake of it.",
      accent: "the sake of it.",
      lead: PREVIEW_AEO_LEAD,
      leadShort:
        "Admark Digitals is a business technology consultancy. We fix operational problems with ERP, CRM, billing, websites, apps and WhatsApp automation.",
      locationLine: "Based in Mysuru",
      foundedLine: "Founded 2024",
      aboutCtaLabel: "About Admark",
      approachCtaLabel: "Our Approach",
      steps: [
        { title: "Better Operations", line: "Automate repetitive work and save time." },
        { title: "Higher Margins", line: "Reduce waste. Improve profitability." },
        { title: "Right Technology", line: "Build what the business actually needs." },
      ],
    },
    howWeWork: {
      eyebrow: "How we work",
      heading: "Four steps, from first call to launch.",
      accent: "launch.",
      intro:
        "Not sure what happens after you get in touch? This is the path from first message to launch.",
      note: "The initial consultation is free.",
      steps: [
        {
          title: "Tell us what you need",
          timeframe: "About one week",
          body: "You tell us your requirement. We sit with your team for almost a week, and within that week we reach a clear view of how we can start the project and where we can reduce cost and improve your operations.",
          who: "The founders analyse the problem and come back to you with a solution.",
        },
        {
          title: "We plan it together",
          timeframe: "About two weeks",
          body: "If the project goes ahead, we plan it together. Planning takes around two weeks.",
          who: "The founders and the developers plan the project.",
        },
        {
          title: "We build it",
          timeframe: "Varies by project",
          body: "We build the solution. Build time depends on the project, so we don't give a fixed duration.",
          who: "The developers build it. A project manager stays in sync with you until the project is over.",
        },
        {
          title: "We launch and support",
          timeframe: "Two months after every project",
          body: "We launch the project and stay with you through its first months live.",
          who: "The team stays in sync with you for at least two months after deployment.",
        },
      ],
    },
    caseProof: {
      eyebrow: "Case studies",
      heading: "Real business problems. Measurable results.",
      accent: "Measurable results.",
    },
    whatWeBuild: {
      eyebrow: "17+ services",
      heading: "What we build for your business.",
      accent: "your business.",
    },
    foundersStrip: {
      eyebrow: "Founders",
      heading: "Meet the people behind Admark.",
      accent: "Admark.",
      lead: "The four founders who lead the studio.",
    },
  };
}

export function defaultAboutPage(): CmsAboutPage {
  return {
    metaTitle: "About Admark Digitals | Business Technology Consultancy in Mysuru",
    metaDescription:
      "Admark Digitals is a Mysuru business technology consultancy. We find the operational problem first, then build the software or automation that solves it.",
    heroHeading: "We start with the business problem.",
    heroAccent: "the business problem.",
    positioning:
      "Admark Digitals is a business technology consultancy based in Mysuru, helping businesses identify operational problems and implement software, automation, and digital systems that improve efficiency and support sustainable growth.",
    positioningShort:
      "A business technology consultancy in Mysuru. We find the operational problem first, then build the software or automation that solves it.",
    locationLine: "Based in Mysuru · Working across India",
    storyEyebrow: "Our story",
    storyHeading: "From Marketing to Technology. Built Around What We Do Best.",
    storyAccent: "What We Do Best.",
    storyParagraphs: [
      "Admark Digitals began its journey in 2024 as a digital marketing agency. But as we worked with businesses and understood their challenges, we realised that our strengths went beyond marketing.",
      "We were more interested in understanding how businesses operated, identifying inefficiencies and building technology that could solve real problems.",
      "That realisation changed our direction.",
      "We evolved from a marketing-focused agency into a business technology consultancy, bringing together software development, business automation and digital transformation to help businesses work smarter.",
      "Today, we help businesses turn operational challenges into practical technology solutions, from custom software and web applications to AI-powered automation and connected digital systems.",
      "Based in Mysuru, Karnataka, we work with businesses across India and beyond.",
    ],
    storyClosing: "We didn't just change what we offer. We found what we do best.",
    foundersHeading: "Meet the founders.",
    foundersAccent: "founders.",
    foundersLead: "The four people who lead Admark Digitals.",
    facts: [
      { label: "Founded", value: AEO_FACTS.foundedYear },
      { label: "Headquarters", value: AEO_FACTS.headquarters },
      { label: "Founders", value: String(AEO_FACTS.founders) },
      { label: "Team", value: `${AEO_FACTS.employees} (${AEO_FACTS.employeesNote})` },
      { label: "Legal form", value: AEO_FACTS.legalForm },
      { label: "Industries", value: AEO_FACTS.industries.join(", ") },
    ],
  };
}

export function defaultCareersPage(): CmsCareersPage {
  return {
    metaTitle: "Careers and Internships | Admark Digitals",
    metaDescription:
      "Join Admark Digitals. Open internships in web development, UI/UX, business development, and digital marketing in Mysuru and remote.",
    heroHeading: "Build with us.",
    heroAccent: "with us.",
    heroLead: "Open internships across engineering, design, business development, and marketing.",
    applyHeading: "Ready to apply?",
    applyAccent: "apply?",
    applyCtaLabel: "Send your CV on WhatsApp",
    applyHref: CAREERS_WHATSAPP_URL,
    openings: CAREER_OPENINGS.map((opening, index) => ({
      ...opening,
      published: true,
      sortOrder: index,
    })),
  };
}

export function defaultSiteSettings(): CmsSiteSettings {
  return {
    seo: Object.fromEntries(
      Object.entries(PAGE_SEO_DEFAULTS).map(([id, seo]) => [id, { ...seo }]),
    ) as CmsSiteSettings["seo"],
    contactFaqs: CONTACT_FAQS.map((faq) => ({ ...faq })),
  };
}

/** Seed CMS snapshot from the current hardcoded site data. */
export function buildCmsSeed(): CmsSnapshot {
  const radiology = PREVIEW_CASES[0];

  const trustAnswers: Record<string, string | number | boolean> = {
    clientName: radiology.name,
    canNameClient: true,
    industry: "Healthcare / Radiology",
    slug: "trust-and-hope",
    status: "published",
    metricsVerified: true,
    problem: radiology.problem,
    built: radiology.built,
    result: radiology.result,
    stat1Value: 2,
    stat1Prefix: "₹",
    stat1Suffix: "L+",
    stat1Label: "saved every month",
    stat2Value: 80,
    stat2Prefix: "",
    stat2Suffix: "%",
    stat2Label: "less manual work",
  };

  return {
    logos: PREVIEW_LOGOS.map((logo, index) => ({
      id: idFrom(logo.name),
      name: logo.name,
      src: logo.src,
      w: logo.w,
      h: logo.h,
      published: true,
      sortOrder: index,
    })),
    kpis: PREVIEW_KPIS.map((kpi, index) => ({
      id: idFrom(kpi.label),
      value: kpi.value,
      label: kpi.label,
      accent: kpi.accent,
      published: true,
      sortOrder: index,
    })),
    caseStudies: [
      {
        id: "trust-and-hope-radiology",
        slug: "trust-and-hope",
        status: "published",
        answers: trustAnswers,
        display: answersToCaseDisplay(trustAnswers),
        updatedAt: new Date().toISOString(),
      },
    ],
    services: SERVICE_PAGES.map((page) => ({
      id: page.slug,
      slug: page.slug,
      pillar: page.pillar,
      name: page.name,
      shortLine: page.shortLine,
      metaTitle: page.metaTitle,
      metaDescription: page.metaDescription,
      promise: page.promise,
      published: page.indexable !== false,
      h1Text: page.h1?.text,
      h1Accent: page.h1?.accent,
      whatItIs: [...page.whatItIs],
      whoNeedsIt: page.whoNeedsIt.map((item) => ({ ...item })),
      faqs: page.faqs.map((item) => ({ q: item.q, a: item.a })),
    })),
    instagram: INSTAGRAM_ITEMS.map((item, index) => ({
      id: `ig-${index + 1}`,
      imageSrc: item.imageSrc,
      alt: item.alt,
      href: item.href,
      type: item.type,
      width: item.width,
      height: item.height,
      objectPosition: item.objectPosition,
      caption: item.caption,
      published: true,
      sortOrder: index,
    })),
    founders: SCAN_PROFILES.map((profile, index) => ({
      id: profile.slug,
      slug: profile.slug,
      name: profile.name,
      designation: profile.designation,
      shortTitle: profile.shortTitle,
      initials: profile.initials,
      summary: profile.summary,
      bio: [...profile.bio],
      areas: [...profile.areas],
      education: profile.education,
      experience: profile.experience,
      publications: profile.publications.map((pub) => ({ ...pub })),
      image: profile.image,
      linkedin: profile.linkedin,
      published: true,
      sortOrder: index,
    })),
    homepage: defaultHomepage(),
    aboutPage: defaultAboutPage(),
    careers: defaultCareersPage(),
    researchArticles: RESEARCH_ARTICLES.map((article, index) => ({
      id: article.slug,
      slug: article.slug,
      title: article.title,
      accent: article.accent,
      metaTitle: article.metaTitle,
      metaDescription: article.metaDescription,
      category: article.category,
      date: article.date,
      summary: article.summary,
      body: article.body.map((block) =>
        block.type === "p"
          ? { type: "p" as const, text: block.text }
          : { type: "list" as const, items: [...block.items] },
      ),
      ctaHeading: article.cta.heading,
      ctaAccent: article.cta.accent,
      ctaKind: article.cta.kind,
      ctaLabel: article.cta.label,
      ctaServiceSlug: article.cta.kind === "service" ? article.cta.slug : undefined,
      published: true,
      sortOrder: index,
    })),
    testimonials: [
      { name: "Vivid Infrastructures", fx: 0.14, fy: 0.2 },
      { name: "Naidile", fx: 0.86, fy: 0.18 },
      { name: "Nandini Decor", fx: 0.12, fy: 0.8 },
      { name: "DEE Events", fx: 0.88, fy: 0.76 },
    ].flatMap((slot, index) => {
      const client = CLIENT_WEBSITES.find((item) => item.name === slot.name);
      if (!client) return [];
      return [
        {
          id: idFrom(client.name),
          name: client.name,
          role: client.location ?? "Client",
          quote: client.quote,
          img: client.previewImage,
          fx: slot.fx,
          fy: slot.fy,
          published: true,
          sortOrder: index,
        },
      ];
    }),
    publications: PREVIEW_PAPERS.map((paper, index) => ({
      id: idFrom(paper.title).slice(0, 48) || `paper-${index}`,
      title: paper.title,
      authors: paper.authors,
      source: paper.source,
      href: paper.href,
      published: true,
      sortOrder: index,
    })),
    site: defaultSiteSettings(),
  };
}
