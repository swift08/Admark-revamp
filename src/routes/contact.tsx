import { createFileRoute } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { ArrowUpRight, MapPin, Plus } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ContactSection } from "@/components/site/ContactSection";
import { FaqSection } from "@/components/site/FaqSection";
import { PageShell } from "@/components/site/PageShell";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { CONTACT_PROJECT_ID } from "@/components/system/cta";
import { useAutoScroll } from "@/lib/auto-scroll";
import {
  CONTACT_CONNECT_EMAIL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_URL,
  CONTACT_WHATSAPP_URL,
  GOOGLE_MAPS_DIRECTIONS_URL,
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_URL,
  OFFICE_ADDRESS,
} from "@/lib/contact";
import { LOCAL_BUSINESS_ID, localBusinessNode, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";
import { cn } from "@/lib/utils";

const SITE_URL = "https://www.admarkdigitals.com/contact";

export const Route = createFileRoute("/contact")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("contact");
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: SITE_URL },
        ...ogImageTags("Contact Admark Digitals in Mysuru", OG_IMAGE.contact),
      ],
      links: [{ rel: "canonical", href: SITE_URL }],
    };
  },
  component: ContactPage,
});

/** Jump chips in the hero. Project form is first so desktop visitors reach it faster. */
const TOPIC_ORDER = [
  CONTACT_PROJECT_ID,
  "general-enquiries",
  "business-partnerships",
  "careers",
  "research-and-innovation",
  "other-enquiries",
  "faq",
] as const;

const TOPIC_LABELS: Record<(typeof TOPIC_ORDER)[number], string> = {
  [CONTACT_PROJECT_ID]: "Start a Project",
  "general-enquiries": "General Enquiries",
  "business-partnerships": "Business Partnerships",
  careers: "Careers",
  "research-and-innovation": "Research & Innovation",
  "other-enquiries": "Other Enquiries",
  faq: "FAQ",
};

type TopicAction = {
  label: string;
  href?: string;
  to?: "/careers" | "/research";
  variant?: "primary" | "secondary" | "whatsapp";
};

type Topic = {
  id: string;
  title: string;
  body: string;
  actions: readonly TopicAction[];
};

/** Non-project topics. Collapsed in an accordion under the form so the form stays high. */
const TOPICS: readonly Topic[] = [
  {
    id: "general-enquiries",
    title: "General Enquiries",
    body: "Questions about our services, how we work, or whether we are the right fit. Email, call or message us on WhatsApp.",
    actions: [
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
      {
        label: CONTACT_PHONE_DISPLAY,
        href: CONTACT_PHONE_URL,
        variant: "secondary",
      },
      { label: "WhatsApp", href: CONTACT_WHATSAPP_URL, variant: "whatsapp" },
    ],
  },
  {
    id: "business-partnerships",
    title: "Business Partnerships",
    body: "Collaborations, referrals and professional connections. Write to our business enquiries address and tell us what you have in mind.",
    actions: [{ label: CONTACT_CONNECT_EMAIL, href: `mailto:${CONTACT_CONNECT_EMAIL}` }],
  },
  {
    id: "careers",
    title: "Careers",
    body: "Internships and openings across web development, design, business development and marketing. Read the open roles, then send your CV or portfolio with the role title in the subject.",
    actions: [
      { label: "View open roles", to: "/careers" },
      { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, variant: "secondary" },
    ],
  },
  {
    id: "research-and-innovation",
    title: "Research & Innovation",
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

function TopicsAccordion({ topics }: { topics: readonly Topic[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const baseId = useId();

  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace(/^#/, "");
      if (topics.some((topic) => topic.id === id)) setOpen(id);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, [topics]);

  return (
    <Section id="other-ways" label="Other ways to reach us" tone="tint" pad="compact" cta={false}>
      <Eyebrow className="max-sm:hidden">Other ways to reach us</Eyebrow>
      <Heading
        size="h2"
        as="h2"
        text="Looking for something else?"
        accent="something else?"
        className="mt-3 max-w-2xl"
      />
      <p className="type-body mt-2 max-w-2xl text-tone-muted">
        Partnerships, careers, research and general questions — open a topic below.
      </p>

      <ul className="mt-6 border-b border-tone-line sm:mt-8">
        {topics.map((topic) => {
          const isOpen = open === topic.id;
          const buttonId = `${baseId}-${topic.id}-btn`;
          const panelId = `${baseId}-${topic.id}-panel`;
          return (
            <li key={topic.id} id={topic.id} className="scroll-mt-24 border-t border-tone-line">
              <h3>
                <button
                  type="button"
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : topic.id)}
                  className="type-body-lg group flex min-h-14 w-full items-center justify-between gap-4 py-3.5 text-left font-medium text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-outline)] sm:min-h-16 sm:py-5"
                >
                  <span className="min-w-0 group-hover:underline group-hover:decoration-black/40 group-hover:underline-offset-4">
                    {topic.title}
                  </span>
                  <Plus
                    className={cn(
                      "size-6 shrink-0 text-tone-fg transition-transform duration-300 ease-out motion-reduce:transition-none",
                      isOpen && "rotate-45",
                    )}
                    aria-hidden
                  />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none",
                  isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4 pb-5 sm:pb-6">
                    <p className="type-body max-w-2xl text-tone-muted">{topic.body}</p>
                    <TopicActions actions={topic.actions} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function buildContactSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "ContactPage",
          path: "/contact",
          name: getPageSeo("contact").title,
          description: getPageSeo("contact").description,
        }),
        mainEntity: { "@id": LOCAL_BUSINESS_ID },
      },
      localBusinessNode(),
    ],
  };
}

function OfficeVisit() {
  return (
    <Section
      id="visit"
      label="Office location and directions"
      tone="tint"
      pad="regular"
      cta={false}
    >
      <div className="grid items-start gap-5 sm:gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <Eyebrow className="max-sm:hidden">Visit</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Find the Mysuru office."
            accent="Mysuru office."
            className="max-w-xl sm:mt-3"
          />
          <address className="type-body-lg mt-4 text-tone-fg not-italic">
            {OFFICE_ADDRESS.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          {/* Phones: the address and the map already say where we are; the steps are desktop-only. */}
          <ol className="type-body mt-5 list-decimal space-y-2 pl-5 text-tone-muted max-sm:hidden">
            <li>Come to Saraswathipuram, Mysuru 570009.</li>
            <li>The building is Prashanth Plaza, on 5th Cross, 4th Main.</li>
            <li>The pin on the map is the same point as our Google listing.</li>
          </ol>
          <p className="type-body mt-4 max-w-xl text-tone-muted max-sm:hidden">
            We also work with clients across India and remotely. For a visit, open directions and
            the route starts from wherever you are.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 sm:mt-6">
            <Button href={GOOGLE_MAPS_DIRECTIONS_URL}>Get directions</Button>
            <Button
              variant="secondary"
              href={GOOGLE_MAPS_URL}
              arrow={false}
              className="max-sm:hidden"
            >
              View on Google Maps
            </Button>
          </div>
        </div>
        <iframe
          title="Map showing Admark Digitals at Prashanth Plaza, Saraswathipuram, Mysuru"
          src={GOOGLE_MAPS_EMBED_URL}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full rounded-card border border-tone-line bg-white"
        />
      </div>
    </Section>
  );
}

function ContactPage() {
  const topicsRef = useRef<HTMLUListElement>(null);
  useAutoScroll(topicsRef);

  return (
    <>
      <JsonLd data={buildContactSchema()} />
      <PageShell>
        <Section id="contact-hero" label="Contact overview" tone="light" pad="compact" cta={false}>
          <Breadcrumbs items={[{ label: "Contact", path: "/contact" }]} />
          <Eyebrow className="max-sm:hidden">Contact</Eyebrow>
          <Heading
            size="display"
            as="h1"
            text="Contact Admark Digitals."
            accent="Admark Digitals."
            className="max-w-4xl max-sm:text-[2rem] sm:mt-3"
          />
          <p className="type-body-lg mt-3 max-w-2xl text-tone-muted">
            We are based in Mysuru, Karnataka, and work with businesses across India and remotely.
            <span className="max-sm:hidden"> Start a project below, or open another topic.</span>
          </p>
          {/* Phones: the Visit section further down has the address and map, so not twice. */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-tone-muted max-sm:hidden">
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
          <nav aria-label="Contact topics" className="mt-4 sm:mt-6">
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

        {/* Form first so desktop visitors do not scroll past five topic blocks. */}
        <ContactSection
          id={CONTACT_PROJECT_ID}
          eyebrow="Project enquiry"
          heading="Start a Project."
        />
        <TopicsAccordion topics={TOPICS} />
        <OfficeVisit />
        <FaqSection />
      </PageShell>
    </>
  );
}
