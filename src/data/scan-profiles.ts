/**
 * Founder profiles. Every public claim here comes from the approved Section 2 answers.
 * Biographies are editorial drafts until each founder approves them.
 * Do not add employers, awards, grants or credentials here unless they are verified.
 */

export type Publication = {
  title: string;
  venue: string;
  year: number;
  /** Date shown next to the venue, for example "May 2025". Optional. */
  date?: string;
  /** Schema.org publisher name. */
  publisher: string;
  url: string;
};

export type ScanProfile = {
  slug: string;
  /** Public display name. Use exactly this everywhere. */
  name: string;
  /** Full official designation, used on the profile page. */
  designation: string;
  /** Short title for compact layouts (CEO, COO, CTO, CFO). */
  shortTitle: string;
  initials: string;
  /** One line for cards and meta descriptions. */
  summary: string;
  /** Biography paragraphs. Shown on the profile page only. */
  bio: string[];
  /** Areas of responsibility or focus. */
  areas: string[];
  education: string;
  /** Approximate. Not an independently verified employment history. Omit when not given. */
  experience?: string;
  /** Only publications this person is listed on. */
  publications: Publication[];
  /** Optional photo under /public/founders. Leave empty to show initials. */
  image?: string;
  linkedin: string;
};

export const SCAN_PROFILES: ScanProfile[] = [
  {
    slug: "tejasvi-jois",
    name: "Tejasvi Jois S",
    designation: "Founder & Chief Executive Officer",
    shortTitle: "CEO",
    initials: "TJ",
    summary:
      "Tejasvi Jois S is Founder and CEO of Admark Digitals in Mysuru. He leads business strategy, technology consulting and product direction.",
    bio: [
      "Tejasvi Jois S is the Founder and Chief Executive Officer of Admark Digitals, leading the company's business strategy, technology consulting approach, product direction, and overall growth. With a background in Artificial Intelligence and Machine Learning, he focuses on identifying business problems and translating them into practical technology solutions, software products, and scalable digital systems.",
    ],
    areas: [
      "Business strategy and growth",
      "Technology consulting",
      "AI and machine learning",
      "Product strategy and innovation",
      "Client relationships and business development",
    ],
    education: "B.E. in Artificial Intelligence and Machine Learning",
    publications: [
      {
        title: "Predicting Stock in News Headlines Using Deep Learning",
        venue:
          "2025 Annual International Conference on Data Science, Machine Learning and Blockchain Technology (AICDMB), 27–28 June 2025",
        year: 2025,
        date: "June 2025",
        publisher: "IEEE",
        url: "https://ieeexplore.ieee.org/document/11277907",
      },
    ],
    image: "/founders/tejasvi-jois.webp",
    linkedin: "https://www.linkedin.com/in/tejasvijois/",
  },
  {
    slug: "harshith-v-malipatil",
    name: "Harshith V. Mali Patil",
    designation: "Co-founder & Chief Operating Officer",
    shortTitle: "COO",
    initials: "HM",
    summary:
      "Harshith V. Mali Patil is Co-founder and COO of Admark Digitals. He runs business operations, project execution and team coordination in Mysuru.",
    bio: [
      "Harshith V. Mali Patil is the Co-founder and Chief Operating Officer of Admark Digitals, responsible for business operations, project execution, team coordination, and operational delivery. With an academic background in Computer Science Engineering and approximately two years of professional experience, he works at the intersection of technology, business operations, and execution.",
      "He focuses on ensuring that projects move from business requirements to structured execution, with an emphasis on delivery, coordination, and operational efficiency.",
    ],
    areas: [
      "Business operations",
      "Project and delivery management",
      "Team coordination",
      "Process improvement",
      "Client execution and operational planning",
    ],
    education: "B.E. in Computer Science Engineering",
    experience: "Approximately 2 years of professional experience",
    publications: [],
    image: "/founders/harshith-v-malipatil.webp",
    linkedin: "https://www.linkedin.com/in/harshith-malipatil-6503a4264/",
  },
  {
    slug: "revanth-kumar-s",
    name: "Revanth Kumar S",
    designation: "Co-founder & Chief Technology Officer",
    shortTitle: "CTO",
    initials: "RK",
    summary:
      "Revanth Kumar S is Co-founder and CTO of Admark Digitals. He leads technical architecture, engineering direction and development standards.",
    bio: [
      "Revanth Kumar S is the Co-founder and Chief Technology Officer of Admark Digitals, responsible for technical architecture, engineering direction, development standards, and technology implementation. With a background in Artificial Intelligence and Machine Learning and approximately three years of professional experience, he leads technical problem-solving and the development of software applications, digital platforms, and technology solutions.",
      "His focus is on building reliable, maintainable, and scalable software systems that address practical business requirements.",
    ],
    areas: [
      "Software architecture",
      "Full-stack development",
      "Technical strategy",
      "AI and machine learning",
      "Engineering and development execution",
    ],
    education: "B.E. in Artificial Intelligence and Machine Learning",
    experience: "Approximately 3 years of professional experience",
    publications: [
      {
        title: "Text Classification using RNN",
        venue:
          "International Journal of Engineering Research & Technology (IJERT), Volume 14, Issue 05, Paper ID IJERTV14IS050314",
        year: 2025,
        date: "May 2025",
        publisher: "International Journal of Engineering Research & Technology (IJERT)",
        url: "https://www.ijert.org/text-classification-using-rnn",
      },
    ],
    image: "/founders/revanth-kumar-s.png",
    linkedin: "https://www.linkedin.com/in/revanth-kumar-s-a43672218/",
  },
  {
    slug: "prajwal-bp",
    name: "Prajwal B. P.",
    designation: "Co-founder & Chief Financial Officer",
    shortTitle: "CFO",
    initials: "PB",
    summary:
      "Prajwal B. P. is Co-founder and CFO of Admark Digitals in Mysuru. He oversees financial planning, operations, budgeting and reporting.",
    bio: [
      "Prajwal B. P. is the Co-founder and Chief Financial Officer of Admark Digitals, overseeing financial planning, financial operations, budgeting, and business financial management. With an academic background in Commerce and approximately four years of professional experience, he focuses on financial discipline, resource allocation, and maintaining financial visibility across business operations.",
      "He contributes to the company's financial planning and supports informed business decisions through financial oversight.",
    ],
    areas: [
      "Financial planning and budgeting",
      "Financial operations",
      "Business finance",
      "Resource allocation",
      "Financial reporting and oversight",
    ],
    education: "B.Com",
    experience: "Approximately 4 years of professional experience",
    publications: [],
    image: "/founders/prajwal-bp.webp",
    linkedin: "https://www.linkedin.com/in/prajwal-prashanth-479348228/",
  },
];

export function getScanProfileBySlug(slug: string): ScanProfile | undefined {
  return SCAN_PROFILES.find((profile) => profile.slug === slug);
}
