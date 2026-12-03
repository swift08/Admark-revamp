export type ServiceDeliverable = {
  title: string;
  body: string;
};

export type ServiceStep = {
  title: string;
  body: string;
};

export type ServiceExample = {
  /** Must be a project already shown on the homepage. */
  name: string;
  url: string;
  summary: string;
  fit: string;
};

export type ServiceGroup = {
  id: string;
  slug: string;
  navLabel: string;
  title: string;
  tagline: string;
  services: string[];
  subServices: string[];
  /** Unique <title> for the service page, under 60 characters. */
  metaTitle: string;
  /** Unique meta description, under 160 characters. */
  metaDescription: string;
  overview: string[];
  audience: { intro: string; points: string[]; notAFit: string };
  deliverables: ServiceDeliverable[];
  engagement: { intro: string; steps: ServiceStep[] };
  example: ServiceExample;
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "01",
    slug: "digital-solutions",
    navLabel: "Digital Solutions",
    title: "Digital Solutions",
    tagline: "Build modern digital experiences that grow businesses",
    services: [
      "Web Development",
      "App Development",
      "Custom Software Development",
      "SaaS Software Development",
    ],
    subServices: [
      "Business websites",
      "E-commerce platforms",
      "Admin dashboards",
      "CRM/ERP systems",
      "Cross-platform apps",
      "Enterprise software",
      "Scalable cloud solutions",
    ],
    metaTitle: "Web, App and SaaS Development | AdMark Digitals",
    metaDescription:
      "Websites, apps, custom ERP and SaaS products built around how your business runs. See who this is for, what you receive and how a project starts.",
    overview: [
      "Digital Solutions covers the products a business runs on: its website, its mobile app, the internal software that holds operations together, and SaaS products sold to other companies. We treat them as one discipline because they raise the same questions. Who uses it, what do they need to finish in the first minute, and what has to be true for it to still work in two years?",
      "Every build follows the same six stages we use across AdMark: discovery, research, strategy, development, testing, and launch and scale. You always know which phase the project is in and what comes next, and scope does not move without a conversation.",
    ],
    audience: {
      intro: "This pillar fits you if one of these sounds familiar.",
      points: [
        "You are a founder or MSME owner and your website has to turn visitors into enquiries, not just exist.",
        "Your operations run on spreadsheets and messages, and you need a custom ERP, CRM or admin dashboard shaped around how your team actually works.",
        "You have a product idea and need a first version built on an architecture that can take billing, multiple customers and growth.",
        "You already have software that is slow, hard to change or hard to hire for, and you want someone to take it forward.",
      ],
      notAFit:
        "It is a poor fit if you only want a template with your logo on it. If your requirements are conventional, a pre-built tool is faster and lighter on budget, and we will tell you so. Custom work earns its cost when you need a distinct experience, proprietary logic or long-term scalability.",
    },
    deliverables: [
      {
        title: "Web development",
        body: "A site structured to convert, with technical SEO built into the architecture: semantic markup, structured data, Core Web Vitals tuning, sitemaps and metadata. Content writing and ongoing SEO operations are scoped separately.",
      },
      {
        title: "App development",
        body: "Cross-platform mobile applications where one codebase serves more than one device, with the interface designed around the single task users arrive to do.",
      },
      {
        title: "Custom software development",
        body: "Bespoke ERP, CRM and internal tooling covering inventory, logistics, billing and dashboards, designed around your operational workflow rather than a templated shell.",
      },
      {
        title: "SaaS software development",
        body: "Multi-tenant products with clean architecture and billing-ready foundations, so your first paying customers do not force a rewrite.",
      },
      {
        title: "Engineering you can inspect",
        body: "Modular, version-controlled code built against staged milestones, then tested for performance, security, accessibility and end-to-end behaviour before release. After launch we offer monthly or quarterly maintenance covering monitoring, security patches, scaling and further feature work.",
      },
    ],
    engagement: {
      intro:
        "An engagement starts with a short brief from you, not a long sales process.",
      steps: [
        {
          title: "Send a brief",
          body: "Use the contact form on the homepage, choose the closest requirement scope (custom website, SaaS build, custom ERP, e-commerce platform or mobile application) and describe what you are trying to build. We reply within one business day.",
        },
        {
          title: "Discovery",
          body: "We audit your business model, the market gap and user intent, and we do not work from assumptions. This is where we find out whether you need a custom build or a pre-built tool.",
        },
        {
          title: "Research and strategy",
          body: "A competitive teardown, user signals and a technical feasibility study, followed by wireframes, information architecture, conversion logic and a locked technology stack.",
        },
        {
          title: "Build against milestones",
          body: "Once the strategy is agreed, development starts against staged milestones. You see progress at each one and decide what happens next.",
        },
      ],
    },
    example: {
      name: "Vivid Infrastructures",
      url: "https://www.vividinfrastructures.com/",
      summary:
        "A website for an infrastructure firm in Mysore, shown in the case studies on our homepage. The brief was an authoritative site that is clear, credible and built to convert.",
      fit: "The client's comment was: \"Everything was perfect from the first design. The website looks great and the team's follow-up was excellent.\" It is a good picture of the business-website work in this pillar: a firm whose credibility has to show up before anyone picks up the phone.",
    },
  },
  {
    id: "02",
    slug: "ai-intelligent-systems",
    navLabel: "AI & Intelligent Systems",
    title: "AI & Intelligent Systems",
    tagline: "Smart technology powered by AI and automation",
    services: [
      "AI Models Development",
      "WhatsApp Chat Agents",
      "Automation Solutions",
      "Generative AI Solutions",
    ],
    subServices: [
      "Predictive Models",
      "NLP (Natural Language Processing)",
      "Computer Vision",
      "Recommendation Systems",
      "AI Chatbots",
      "Workflow Automation",
      "Process Intelligence",
    ],
    metaTitle: "AI Models, Chatbots and Automation | AdMark Digitals",
    metaDescription:
      "Predictive models, WhatsApp chat agents, workflow automation and generative AI, scoped as a small pilot first. Who it suits, what you get, how we begin.",
    overview: [
      "AI & Intelligent Systems is for businesses that have a repetitive process, a flood of customer messages or a decision made on instinct, and want software to carry some of that load. We build predictive models, language and vision systems, recommendation engines, chatbots, WhatsApp agents and workflow automation.",
      "We start from the process, not the model. Sometimes the right first step is a plain rule-based automation or a cleaner dataset, and we will say so if a model is not yet justified.",
    ],
    audience: {
      intro: "This pillar fits you if one of these sounds familiar.",
      points: [
        "Your team answers the same customer questions on WhatsApp all day, and you want an agent to handle the routine ones and pass the rest to a person.",
        "You are an operations lead moving information between tools by hand, and you want that workflow automated from end to end.",
        "You run a product and want recommendations, predictions or language features inside it.",
        "You are exploring generative AI and want a scoped, working prototype before you commit to a larger build.",
      ],
      notAFit:
        "It is a poor fit if there is no process and no data to learn from yet. In that case the Data & Analytics pillar comes first, because a model is only as good as what it is trained on.",
    },
    deliverables: [
      {
        title: "AI models development",
        body: "Predictive models, natural language processing, computer vision and recommendation systems, evaluated against a measure we agree with you before training starts.",
      },
      {
        title: "WhatsApp chat agents",
        body: "Conversational agents on WhatsApp that answer routine questions and hand the conversation to your team when it needs a person.",
      },
      {
        title: "Automation solutions",
        body: "Workflow automation and process intelligence that remove manual hand-offs between the tools you already use.",
      },
      {
        title: "Generative AI solutions",
        body: "Generative features and prototypes placed inside your product or an internal workflow, scoped narrowly enough to test in use.",
      },
      {
        title: "Tested before release",
        body: "Performance, security, accessibility and end-to-end QA run before anything goes live, the same as on every AdMark build.",
      },
    ],
    engagement: {
      intro:
        "We begin with the process you want to change, because that decides what to build.",
      steps: [
        {
          title: "Send a brief",
          body: "Use the contact form on the homepage and describe the process, the messages or the decision you want help with. We reply within one business day.",
        },
        {
          title: "Process and data review",
          body: "We map how the work happens today and look at the data you already hold. This tells us whether you need a model, an automation or better data first.",
        },
        {
          title: "Scope a pilot",
          body: "We agree a narrow first release with a clear success measure, instead of a broad promise that is hard to judge.",
        },
        {
          title: "Build, test and scale",
          body: "We build the pilot, test it, launch it and watch how it behaves. If it works, we extend it. If it does not, you know early and cheaply.",
        },
      ],
    },
    example: {
      name: "REXU",
      url: "https://rexu.in/",
      summary:
        "REXU is the safety and trust platform we feature on the homepage. A QR on your vehicle or ID lets anyone reach your emergency contacts in seconds, with no app required, privacy intact and active 24/7.",
      fit: "REXU is not an AI model and we will not present it as one. We cite it because it is the closest live product on our homepage to an automation brief: a flow that must work at any hour, for a stranger who has never used it, with nobody from the team in the loop. That is the standard we apply when we scope a chat agent or an automated workflow.",
    },
  },
  {
    id: "03",
    slug: "data-analytics",
    navLabel: "Data & Analytics",
    title: "Data & Analytics",
    tagline: "Transform raw data into business intelligence",
    services: [
      "Dataset Curation",
      "Business Analytics",
      "Data Cleaning & Structuring",
      "AI/ML Data Preparation",
    ],
    subServices: [
      "Data collection",
      "Dataset annotation",
      "Analytics dashboards",
      "Data optimization",
      "Insights & reporting",
    ],
    metaTitle: "Data Curation and Business Analytics | AdMark Digitals",
    metaDescription:
      "Dataset curation, data cleaning, annotation and analytics dashboards for teams that need numbers they can trust. See what you receive and how we start.",
    overview: [
      "Data & Analytics is the work underneath useful reporting and working machine-learning models: collecting data, cleaning and structuring it, annotating it where a model needs labels, and turning it into dashboards and reports that people act on.",
      "Most analytics problems are data problems first. A dashboard on messy data gives confident wrong answers, so we begin with what you actually hold and how it was collected.",
    ],
    audience: {
      intro: "This pillar fits you if one of these sounds familiar.",
      points: [
        "You own a business whose sales, stock or customer records are spread across spreadsheets and tools, and a simple question takes a day of manual work to answer.",
        "You are preparing training data for an AI or machine-learning project and need datasets collected, cleaned, annotated and structured consistently.",
        "You manage a team and want a dashboard to run the weekly review from, not a report nobody opens.",
        "You plan to build something predictive and need to know whether your data can support it.",
      ],
      notAFit:
        "It is a poor fit if you want a one-off chart and have no plan to keep the underlying data clean afterwards. The chart will be out of date within weeks, and we would raise that at the start.",
    },
    deliverables: [
      {
        title: "Dataset curation",
        body: "Datasets collected and assembled with a recorded source and a consistent structure, so the next person can understand where each field came from.",
      },
      {
        title: "Data cleaning and structuring",
        body: "Duplicates, gaps and inconsistent formats resolved, and your records brought into one structure that your tools and your team can rely on.",
      },
      {
        title: "AI and ML data preparation",
        body: "Datasets annotated and prepared in the form a training pipeline needs, with labelling rules written down so the work stays consistent.",
      },
      {
        title: "Business analytics",
        body: "Analytics dashboards, insights and regular reporting built around the decisions you actually make, not around the charts that are easiest to draw.",
      },
      {
        title: "Data optimization",
        body: "Changes that make your existing data faster to query and cheaper to keep, once we have seen how it is used.",
      },
    ],
    engagement: {
      intro:
        "We start by looking at your data and the questions you need answered, in that order.",
      steps: [
        {
          title: "Send a brief",
          body: "Use the contact form on the homepage and tell us what you want to know or what you want to build with the data. We reply within one business day.",
        },
        {
          title: "Data audit",
          body: "We review the data you hold: where it lives, how it was collected, how complete it is and where it contradicts itself. You get a plain account of its condition.",
        },
        {
          title: "Agree the questions and outputs",
          body: "We settle which questions the work must answer and what form the result takes: a cleaned dataset, a dashboard, a recurring report or a prepared training set.",
        },
        {
          title: "Build with checkpoints",
          body: "We work in stages and share intermediate results, so errors in the data or in our understanding of it surface early.",
        },
      ],
    },
    example: {
      name: "DEE Events",
      url: "https://www.deeevents.in",
      summary:
        "DEE Events is an events company whose website appears in the case studies on our homepage. The client said it was \"a vibrant and well-structured website that showcases our events perfectly.\"",
      fit: "None of the work on our homepage is a pure analytics engagement, and DEE Events is a website. What carries over is the discipline of organising a large amount of varied information so a reader can find what they need. That discipline decides whether a dataset or a dashboard turns out to be usable.",
    },
  },
  {
    id: "04",
    slug: "business-growth",
    navLabel: "Business Growth",
    title: "Business Growth & Strategy",
    tagline: "Helping businesses scale smarter",
    services: [
      "Business Consultancy",
      "Digital Transformation Consulting",
      "Growth Strategy",
      "Process Optimization",
    ],
    subServices: [
      "Market analysis",
      "Performance improvement",
      "Technology consulting",
      "Business planning",
    ],
    metaTitle: "Business Growth and Digital Strategy | AdMark Digitals",
    metaDescription:
      "Research-led market analysis, digital transformation advice and growth planning for founders and MSMEs. Who it helps, what you receive, how it begins.",
    overview: [
      "Business Growth & Strategy is for owners and leadership teams who know the business works but are unsure what to do next: which market to enter, which process is slowing growth, and where technology would pay for itself and where it would not.",
      "We are a research-led studio, so advice here comes from analysis rather than templates. That means market analysis, performance review, technology consulting and a written plan you can carry out with us or without us.",
    ],
    audience: {
      intro: "This pillar fits you if one of these sounds familiar.",
      points: [
        "You are the founder of an early company deciding where to spend limited budget and engineering time.",
        "You own an MSME that still runs on paper or spreadsheets, and you do not know which process to digitise first.",
        "You lead a team whose performance has stalled, and you want a clear read on why.",
        "You plan a digital product or website and want the business case settled before anything is built.",
      ],
      notAFit:
        "It is a poor fit if you already know what you need and only want it built. The Digital Solutions pillar is the right place for that, and we will point you there.",
    },
    deliverables: [
      {
        title: "Market analysis",
        body: "A written picture of your competitors, your users' intent and the gap you can occupy, drawn from research rather than opinion.",
      },
      {
        title: "Business consultancy and planning",
        body: "A business plan that sets goals, priorities and sequence, so each decision has a reason you can explain to your team.",
      },
      {
        title: "Digital transformation consulting",
        body: "Technology advice that says which processes to digitise first, what to build, what to buy and what to leave alone.",
      },
      {
        title: "Growth strategy",
        body: "A view of where growth is most likely to come from for you, and which measures will show whether it is happening.",
      },
      {
        title: "Process optimization",
        body: "A map of how work currently moves through your business, the bottlenecks in it and recommended changes with the measures to judge them by.",
      },
    ],
    engagement: {
      intro:
        "An engagement starts with a conversation about where the business is headed.",
      steps: [
        {
          title: "Send a brief",
          body: "Use the contact form on the homepage and describe the decision or the problem in front of you. We reply within one business day.",
        },
        {
          title: "Discovery",
          body: "We audit your business model, the market gap and user intent, without assumptions, and agree what question the engagement has to answer.",
        },
        {
          title: "Research and findings",
          body: "We carry out the research, then give you written findings and a recommended plan, including the options we advise against and why.",
        },
        {
          title: "Decide the next step",
          body: "You can run the plan yourself, or have us build the parts that need engineering. Either way the plan stands on its own.",
        },
      ],
    },
    example: {
      name: "Dronark Aerospace",
      url: "https://dronarkaerospace.com",
      summary:
        "Dronark Aerospace is the drone and aerospace company founded by Drone Prathap, shown in the case studies on our homepage. We built its digital presence to match the scale of the company's ambition.",
      fit: "That sentence is also a fair summary of how we approach a growth brief. Start from where the business is headed, then decide what has to exist online and in operations for it to look and work the part.",
    },
  },
  {
    id: "05",
    slug: "workforce-solutions",
    navLabel: "Workforce Solutions",
    title: "Workforce & Tech Hiring",
    tagline: "On-demand skilled professionals for your business",
    services: [
      "Workforce [Tech]",
      "Dedicated Developers",
      "QA & DevOps Teams",
      "Flexible Hiring Models",
    ],
    subServices: [
      "Staff augmentation",
      "Dedicated tech teams",
      "Contract-based hiring",
      "Project-based resources",
    ],
    metaTitle: "Dedicated Developers and Tech Hiring | AdMark Digitals",
    metaDescription:
      "Add developers, QA and DevOps to your team without a full hiring cycle. Compare staff augmentation, dedicated teams and project hiring, and see how we begin.",
    overview: [
      "Workforce & Tech Hiring gives you skilled technology people without a full recruitment cycle. That can be individual developers added to your team, a dedicated team for a product, QA and DevOps capacity, or short project-based resources.",
      "You choose the model, whether staff augmentation, a dedicated tech team, contract-based hiring or project-based resources, and we are clear about what each one commits you to before anyone starts.",
    ],
    audience: {
      intro: "This pillar fits you if one of these sounds familiar.",
      points: [
        "You have a roadmap and a hiring gap, and you need developers now while you recruit permanent staff.",
        "You are a founder who needs a small dedicated team to build a product without first hiring an in-house department.",
        "Your releases are slowed by missing QA or DevOps skills.",
        "You have a defined project with an end date and want resources for that period only.",
      ],
      notAFit:
        "It is a poor fit if you need someone to decide what to build. The Business Growth & Strategy and Digital Solutions pillars cover that, and hiring works best once the direction is set.",
    },
    deliverables: [
      {
        title: "Workforce [Tech]",
        body: "Technology professionals matched to your stack and to the task, instead of a general pool of candidates.",
      },
      {
        title: "Dedicated developers",
        body: "Engineers who work on your product on a continuing basis and build up knowledge of it, available on a remote-first basis.",
      },
      {
        title: "QA and DevOps teams",
        body: "Testing and deployment capacity for teams that ship without enough of either: end-to-end QA, release practice and monitoring.",
      },
      {
        title: "Flexible hiring models",
        body: "Staff augmentation, dedicated tech teams, contract-based hiring or project-based resources, chosen to suit how long you need the capacity.",
      },
    ],
    engagement: {
      intro:
        "We start by defining the role clearly, because most hiring problems begin with a vague one.",
      steps: [
        {
          title: "Send a brief",
          body: "Use the contact form on the homepage and tell us the roles, the stack and how long you need them. We reply within one business day.",
        },
        {
          title: "Define the role",
          body: "We pin down the technology, the scope of work, the duration, the working hours and how you will judge whether it is going well.",
        },
        {
          title: "Match and meet",
          body: "We propose people for the role, and you meet them before anything is agreed.",
        },
        {
          title: "Start and review",
          body: "Work begins under the hiring model you chose, with a regular review so the arrangement can change as your needs do.",
        },
      ],
    },
    example: {
      name: "Naidile",
      url: "https://www.naidile.com",
      summary:
        "Naidile is a client website in the case studies on our homepage. The client described it as \"professional execution with a strong understanding of our brand vision. Clean, modern, and delivered on time.\"",
      fit: "This was a website project, not a staffing engagement. We cite it as the standard of delivery you can examine before you decide. When you evaluate a hiring arrangement, ask who worked on a project like this and what they would do on yours.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceGroup | undefined {
  return SERVICE_GROUPS.find((g) => g.slug === slug);
}
