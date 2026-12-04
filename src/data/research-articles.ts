/**
 * R&D blog articles shown on /research and at /research/$slug.
 * Each article is a concept or research note. Keep claims free of unverified figures,
 * client names and results until a primary source or approval is on file.
 */

export type ResearchArticleBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: readonly string[] };

export type ResearchArticleCta =
  | { kind: "contact"; label: string }
  | { kind: "service"; label: string; slug: string };

export type ResearchArticle = {
  slug: string;
  title: string;
  accent: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  date: string;
  summary: string;
  body: readonly ResearchArticleBlock[];
  cta: { heading: string; accent: string } & ResearchArticleCta;
};

export const RESEARCH_ARTICLES: readonly ResearchArticle[] = [
  {
    slug: "transformer-health-monitoring",
    title: "Listening to transformers before they fail.",
    accent: "before they fail.",
    metaTitle: "Transformer Health Monitoring Research | Admark Digitals",
    metaDescription:
      "How sensor data and machine learning could flag transformer faults early, from temperature and oil signals to a single health score. An R&D concept from Admark Digitals.",
    category: "Energy and industrial AI",
    date: "2026-12",
    summary:
      "How a combined sensor and AI approach could flag transformer faults early. A concept from our R&D team.",
    body: [
      {
        type: "p",
        text: "Transformers are a quiet part of the power network. They step voltage down so that electricity can reach homes, shops and factories safely. When one fails without warning, the result is an outage, a costly repair and sometimes a fire risk.",
      },
      {
        type: "p",
        text: "Most failures don't happen all at once. Heat builds up, insulation weakens and the oil that cools the unit slowly breaks down. The warning signs are often present for months, but they are usually checked only during scheduled inspections or after a fault has already occurred.",
      },
      {
        type: "p",
        text: "Our R&D team is studying a different approach: a monitoring system that brings several signals together. These could include oil and winding temperature, oil level and moisture, vibration, changes in load, and signs of electrical stress inside the unit. A small device on the transformer could look for unusual patterns locally and send only summaries to a dashboard. This matters where connectivity is poor, and it keeps data costs low.",
      },
      {
        type: "p",
        text: "The idea is to turn many readings into one simple health score, so an engineer can see at a glance which transformer needs attention first. Machine learning can then be used to estimate the risk of a future fault from the patterns in past and live data.",
      },
      {
        type: "p",
        text: "Prediction is only as good as the data behind it. Before anyone relies on a system like this, it has to be tested on real units over a long period, and its results checked against what actually happens. Our aim is to design a solution that can be retrofitted to existing transformers, so utilities don't have to replace equipment to benefit from it.",
      },
      {
        type: "p",
        text: "This work is at the concept stage. We are looking to talk with utilities, maintenance teams and industrial users who would be interested in a limited pilot. If that describes your operation, we can discuss what a pilot could look like.",
      },
    ],
    cta: {
      heading: "Interested in a limited pilot?",
      accent: "limited pilot?",
      kind: "contact",
      label: "Book a Free Consultation",
    },
  },
  {
    slug: "ai-answers-that-show-their-sources",
    title: "Why AI answers should show their sources.",
    accent: "show their sources.",
    metaTitle: "Source-Grounded AI for Business Documents | Admark Digitals",
    metaDescription:
      "How AI assistants can cite their sources and say when evidence is missing, and why that matters for policies, procedures and contracts. An R&D note from Admark Digitals.",
    category: "AI and automation",
    date: "2026-12",
    summary:
      "How AI assistants can show their sources and admit when the evidence is missing.",
    body: [
      {
        type: "p",
        text: "AI assistants sound confident, even when they are wrong. In everyday use, that is an inconvenience. In a safety-critical or regulated setting, a confident wrong answer can be worse than no answer at all.",
      },
      {
        type: "p",
        text: "Our R&D work looks at how to build an AI assistant that behaves more carefully. The idea is to separate the parts of the job that people usually mix together:",
      },
      {
        type: "list",
        items: [
          "Trusted reference material: the approved documents the assistant may use.",
          "Retrieval: finding the most relevant passages for a question.",
          "Verification: checking that each statement in the answer is supported by those passages.",
          "Refusal: saying clearly when the evidence is missing or too weak.",
        ],
      },
      {
        type: "p",
        text: "We are also exploring different response modes, chosen by the user. One mode might return the exact wording of an official record without interpretation. Another might give an official summary of approved statements. A third might offer an analytical explanation, limited to what the retrieved evidence supports. Each mode controls how far the assistant is allowed to infer.",
      },
      {
        type: "p",
        text: "When two documents disagree, the aim is not to merge them into a single answer. The assistant should show both, with their sources, and make clear that a person needs to decide. Logging each query and response supports audit and review. The assistant should not learn from user conversations, and it should be able to run on an isolated network.",
      },
      {
        type: "p",
        text: "This is a research direction, not a finished product. Before we make any claims about performance, we plan to test how often answers are fully supported by their sources and how reliably the assistant refuses when it should. Those results will be published only once they've been measured.",
      },
      {
        type: "p",
        text: "The same pattern applies to many businesses. Internal policies, operating procedures and contracts are all documents where a confident but unsupported answer is a real risk. If that is a problem for your team, our AI and automation services can help you look at it.",
      },
    ],
    cta: {
      heading: "Need answers you can trace to a source?",
      accent: "trace to a source?",
      kind: "service",
      label: "View AI and automation services",
      slug: "ai-intelligent-systems",
    },
  },
];

export function getResearchArticle(slug: string): ResearchArticle | undefined {
  return RESEARCH_ARTICLES.find((article) => article.slug === slug);
}
