export type CareerOpening = {
  id: string;
  role: string;
  type: string;
  description: string;
  /** ISO date the listing went live (JobPosting.datePosted). */
  datePosted: string;
};

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    id: "web-dev-intern",
    role: "Web Development Intern",
    type: "Mysuru · Hybrid",
    datePosted: "2026-12-01",
    description:
      "Ship production UI with React and TypeScript. Pair with senior engineers on client sites, internal tools, and performance work.",
  },
  {
    id: "ui-ux-intern",
    role: "UI / UX Design Intern",
    type: "Remote · Full-time",
    datePosted: "2026-12-01",
    description:
      "Research user flows, wireframe conversion paths, and deliver high-fidelity screens aligned with Admark's research-led process.",
  },
  {
    id: "bd-intern",
    role: "Business Development Intern",
    type: "Remote",
    datePosted: "2026-12-01",
    description:
      "Support outreach, proposal scoping, and client discovery for startups and MSMEs across our core service pillars.",
  },
  {
    id: "marketing-intern",
    role: "Digital Marketing Intern",
    type: "Remote · Full-time",
    datePosted: "2026-12-01",
    description:
      "Run content, SEO, and campaign experiments. Measure what moves pipeline, not vanity metrics.",
  },
];
