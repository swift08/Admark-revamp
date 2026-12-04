import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useRef } from "react";
import { ContactSection } from "@/components/site/ContactSection";
import { PageShell } from "@/components/site/PageShell";
import { Button, Eyebrow, Heading, Section, type SectionTone } from "@/components/system";
import { CONTACT_PROJECT_ID } from "@/components/system/cta";
import { useAutoScroll } from "@/lib/auto-scroll";
import {
  CONTACT_CONNECT_EMAIL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_URL,
  CONTACT_WHATSAPP_URL,
  GOOGLE_MAPS_URL,
  OFFICE_ADDRESS,
} from "@/lib/contact";

const SITE_URL = "https://www.admarkdigitals.com/contact";
const TITLE = "Contact Admark Digitals | Start a Project, Partnerships, Careers";
const DESCRIPTION =
  "Contact Admark Digitals in Mysuru, Karnataka. Start a software or automation project, ask a general question, discuss a partnership, or enquire about careers and research.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE_URL },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: ContactPage,
});

/** The six ways to reach us, in the order the page shows them. The project form sits second. */
const TOPIC_ORDER = [
  "general-enquiries",
  CONTACT_PROJECT_ID,
  "business-partnerships",
  "careers",
  "research-and-innovation",
  "other-enquiries",
] as const;

const TOPIC_LABELS: Record<(typeof TOPIC_ORDER)[number], string> = {
  "general-enquiries": "General Enquiries",
  [CONTACT_PROJECT_ID]: "Start a Project",
  "business-partnerships": "Business Partnerships",
  careers: "Careers",
  "research-and-innovation": "Research & Innovation",
  "other-enquiries": "Other Enquiries",
};

type TopicAction = {
  label: string;
  href?: string;
  to?: "/careers" | "/research";
  external?: boolean;
  variant?: "primary" | "secondary" | "whatsapp";
  lead?: "phone" | "whatsapp";
};

type Topic = {
  id: string;
  title: string;
  accent: string;
  body: string;
  actions: readonly TopicAction[];
};

const TOPICS: readonly Topic[] = [
  {
    id: "general-enquiries",
    title: "General Enquiries",
    accent: "Enquiries",
    body: "Questions about our services, how we work, or whether we are the right fit. Email, call or message us on WhatsApp.",
    actions: [
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      {
        label: CONTACT_PHONE_DISPLAY,
        href: CONTACT_PHONE_URL,
        variant: "secondary",
        lead: "phone",
      },
      { label: "WhatsApp", href: CONTACT_WHATSAPP_URL, variant: "whatsapp", lead: "whatsapp" },
    ],
  },
  {
    id: "business-partnerships",
    title: "Business Partnerships",
    accent: "Partnerships",
    body: "Collaborations, referrals and professional connections. Write to our business enquiries address and tell us what you have in mind.",
    actions: [{ label: CONTACT_CONNECT_EMAIL, href: `mailto:${CONTACT_CONNECT_EMAIL}` }],
  },
  {
    id: "careers",
    title: "Careers",
    accent: "Careers",
    body: "Internships and openings across web development, design, business development and marketing. Read the open roles, then send your CV or portfolio with the role title in the subject.",
    actions: [
      { label: "View open roles", to: "/careers" },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, variant: "secondary" },
    ],
  },
  {
    id: "research-and-innovation",
    title: "Research & Innovation",
    accent: "Innovation",
    body: "Our published research and the problems we are working on. Get in touch for academic collaboration or to discuss applied research.",
    actions: [
      { label: "See our research", to: "/research" },
      {
        label: CONTACT_CONNECT_EMAIL,
        href: `mailto:${CONTACT_CONNECT_EMAIL}`,
        variant: "secondary",
      },
    ],
  },
  {
    id: "other-enquiries",
    title: "Other Enquiries",
    accent: "Enquiries",
    body: "Press, feedback, or anything that does not fit above. Write to us and we will point it to the right person.",
    actions: [{ label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }],
  },
];

function TopicActions({ actions }: { actions: readonly TopicAction[] }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {actions.map((action) => {
        const variant = action.variant ?? "primary";
        const arrow = variant === "primary";
        if (action.to) {
          return (
            <Button key={action.label} to={action.to} variant={variant} arrow={arrow}>
              {action.label}
            </Button>
          );
        }
        if (variant === "whatsapp") {
          // The shared WhatsApp button already records the lead event.
          return (
            <Button key={action.label} variant="whatsapp" href={action.href} arrow={false}>
              {action.label}
            </Button>
          );
        }
        return (
          <Button key={action.label} href={action.href} variant={variant} arrow={arrow}>
            {action.label}
          </Button>
        );
      })}
    </div>
  );
}

function TopicSection({ topic, tone }: { topic: Topic; tone: SectionTone }) {
  return (
    <Section id={topic.id} label={topic.title} tone={tone} pad="compact" cta={false}>
      <div className="grid gap-3 sm:gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <Heading size="h2" as="h2" text={topic.title} accent={topic.accent} />
          <p className="type-body-lg mt-3 max-w-2xl text-tone-muted max-sm:hidden">{topic.body}</p>
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <TopicActions actions={topic.actions} />
        </div>
      </div>
    </Section>
  );
}

function ContactPage() {
  const [general, partnerships, careers, research, other] = TOPICS;
  const topicsRef = useRef<HTMLUListElement>(null);
  useAutoScroll(topicsRef);

  return (
    <PageShell>
      <Section id="contact-hero" label="Contact overview" tone="light" pad="roomy" cta={false}>
        <Eyebrow className="max-sm:hidden">Contact</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Contact Admark Digitals."
          accent="Admark Digitals."
          className="max-w-4xl max-sm:text-[2rem] sm:mt-4"
        />
        <p className="type-body-lg mt-3 max-w-2xl text-tone-muted sm:mt-5">
          We are based in Mysuru, Karnataka, and work with businesses across India and remotely.
          <span className="max-sm:hidden">
            {" "}
            Choose the option that fits and your message goes to the right place.
          </span>
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-tone-muted">
          <span className="inline-flex items-center gap-1.5 text-tone-fg">
            <MapPin className="size-4 shrink-0 text-tone-accent" aria-hidden />
            {OFFICE_ADDRESS.lines.join(" ")}
          </span>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-tone-fg underline underline-offset-4 hover:text-tone-accent"
          >
            View on Google Maps
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
        <nav aria-label="Contact topics" className="mt-4 sm:mt-8">
          <ul
            ref={topicsRef}
            className="-mx-[var(--ds-pad-x)] flex gap-2 overflow-x-auto px-[var(--ds-pad-x)] [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {TOPIC_ORDER.map((id) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="type-caption inline-flex min-h-11 items-center whitespace-nowrap rounded-full border border-tone-line px-4 font-medium text-tone-fg transition-colors hover:bg-black/5"
                >
                  {TOPIC_LABELS[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <TopicSection topic={general} tone="tint" />
      <ContactSection
        id={CONTACT_PROJECT_ID}
        eyebrow="Project enquiry"
        heading="Start a Project."
        showDirectContacts={false}
      />
      <TopicSection topic={partnerships} tone="light" />
      <TopicSection topic={careers} tone="tint" />
      <TopicSection topic={research} tone="light" />
      <TopicSection topic={other} tone="tint" />
    </PageShell>
  );
}
