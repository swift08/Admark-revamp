import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";

const PATH = "/work/trust-and-hope";
const TITLE = "Trust & Hope Radiology Case Study | Admark Digitals";
const DESCRIPTION =
  "How Admark Digitals built a custom hospital management system for Trust & Hope Radiology — ₹2L+ monthly savings and 80% less manual work.";

const STATS = [
  { value: "₹2L+", label: "saved every month" },
  { value: "80%", label: "less manual work" },
] as const;

const STEPS = [
  {
    label: "Problem",
    text: "Manual processes, scattered reports and high operational cost across day-to-day radiology operations.",
  },
  {
    label: "What we built",
    text: "A custom hospital management system with automation, designed around how the centre actually works.",
  },
  {
    label: "Result",
    text: "Saved over ₹2 lakh every month and reduced manual work by 80%.",
  },
] as const;

export const Route = createFileRoute("/work_/trust-and-hope")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: absoluteUrl(PATH) },
      ...ogImageTags(
        "Trust & Hope Radiology case study: custom hospital management system by Admark Digitals",
        OG_IMAGE.work,
      ),
    ],
    links: [{ rel: "canonical", href: absoluteUrl(PATH) }],
  }),
  component: TrustAndHopeCasePage,
});

function buildCaseSchema() {
  const url = absoluteUrl(PATH);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "WebPage",
          path: PATH,
          name: TITLE,
          description: DESCRIPTION,
        }),
        mainEntity: { "@id": `${url}#casestudy` },
      },
      {
        "@type": "CaseStudy",
        "@id": `${url}#casestudy`,
        name: "Trust & Hope Radiology — custom hospital management system",
        description: DESCRIPTION,
        url,
        about: {
          "@type": "Organization",
          name: "Trust & Hope Radiology",
        },
        author: orgRef(),
        publisher: orgRef(),
        abstract:
          "Manual processes and scattered reports were driving high operational cost. Admark Digitals built a custom hospital management system with automation. The centre saved over ₹2 lakh every month and reduced manual work by 80%.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Work",
            item: absoluteUrl("/work"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Trust & Hope Radiology",
            item: url,
          },
        ],
      },
    ],
  };
}

function TrustAndHopeCasePage() {
  return (
    <>
      <JsonLd data={buildCaseSchema()} />
      <PageShell>
        <Section id="case-hero" label="Case study" tone="light" pad="roomy" cta={false}>
          <nav
            aria-label="Breadcrumb"
            className="type-caption mb-6 flex flex-wrap items-center gap-2 text-tone-muted"
          >
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-tone-fg"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Work
            </Link>
            <span aria-hidden>/</span>
            <span className="text-tone-fg" aria-current="page">
              Trust &amp; Hope Radiology
            </span>
          </nav>

          <Eyebrow>Case study · Healthcare</Eyebrow>
          <Heading
            size="display"
            as="h1"
            text="Trust & Hope Radiology: one system for the whole operation."
            accent="one system"
            className="mt-4 max-w-4xl max-sm:text-[2rem]"
          />
          <p className="type-body-lg mt-4 max-w-2xl text-tone-muted sm:mt-5">
            A custom hospital management system that replaced manual processes and scattered
            reports — cutting over ₹2 lakh in monthly cost and 80% of the manual work.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-tone-line pt-6 sm:mt-10 sm:max-w-xl">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt className="type-caption text-tone-muted">{stat.label}</dt>
                <dd className="font-display mt-1 text-3xl font-bold tracking-tight text-tone-fg tabular-nums sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="case-story" label="The engagement" tone="tint" pad="roomy" cta={false}>
          <Eyebrow className="max-sm:hidden">The engagement</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="From scattered reports to one operational system."
            accent="one operational system."
            className="max-w-3xl max-sm:text-[1.625rem] sm:mt-3"
          />

          <div className="type-body-lg mt-4 max-w-2xl space-y-4 text-tone-muted sm:mt-6 sm:space-y-5">
            <p>
              Trust &amp; Hope Radiology needed technology that matched how a busy diagnostic
              centre actually runs — not another spreadsheet layer on top of the same manual
              work.
            </p>
            <p>
              Day-to-day operations depended on manual processes. Reports lived in different
              places. That scatter created delay, rework and a high operational cost the team
              felt every month.
            </p>
            <p>
              Admark Digitals started with the business problem: where time and money were being
              lost, and which steps could be automated without disrupting clinical work. From
              that, we designed and built a custom hospital management system around their
              workflows.
            </p>
            <p>
              The system brought the centre&apos;s core operational flows into one place and
              automated the repetitive hand-offs that used to burn staff hours. The verified
              outcome: over ₹2 lakh saved every month, and 80% less manual work.
            </p>
          </div>

          <dl className="mt-8 grid gap-6 border-t border-tone-line pt-6 sm:mt-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step) => (
              <div key={step.label}>
                <dt className="type-caption font-medium text-tone-fg">{step.label}</dt>
                <dd className="type-body mt-2 text-tone-muted">{step.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="case-fit" label="Who this is for" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Fit</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Built for operations, not slide decks."
            accent="not slide decks."
            className="max-w-3xl max-sm:text-[1.625rem] sm:mt-3"
          />
          <p className="type-body-lg mt-4 max-w-2xl text-tone-muted sm:mt-5">
            The same approach applies when your team is stuck in manual reporting, disconnected
            tools or processes that only the longest-serving staff understand. We map the
            operational problem first, then ship the software that removes it.
          </p>
          <ul className="mt-6 max-w-2xl space-y-3">
            {[
              "Diagnostic centres and clinics running on paper or fragmented software",
              "Teams paying for rework because reports and records live in multiple places",
              "Founders who need measurable cost and time outcomes, not another unfinished pilot",
            ].map((item) => (
              <li key={item} className="type-body flex items-start gap-3 text-tone-fg">
                <span
                  aria-hidden
                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="case-cta" label="Start a project" tone="red" pad="regular" cta={false}>
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow className="max-sm:hidden">Your operation next?</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Want the same kind of system for your business?"
                accent="for your business?"
                className="max-w-2xl max-sm:text-[1.75rem] sm:mt-3"
              />
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              <Button variant="secondary" to="/work">
                More work
              </Button>
            </div>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
