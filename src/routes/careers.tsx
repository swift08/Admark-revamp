import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { CAREER_OPENINGS } from "@/data/careers";

const TITLE = "Careers & Internships | Admark Digitals";
const DESCRIPTION =
  "Join Admark Digitals. Open internships in web development, UI/UX, business development, and digital marketing in Mysuru and remote.";

/** The Careers block on the Contact page: where to send a CV or portfolio. */
const APPLY_HREF = "/contact#careers";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/careers" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <PageShell>
      <Section id="careers-hero" label="Careers overview" tone="light" pad="roomy" cta={false}>
        <Eyebrow>Open positions</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Build alongside us."
          accent="alongside us."
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">
          Admark is a research-led studio. Interns work on real client and product work, not slide
          decks. {CAREER_OPENINGS.length} internships open across four disciplines.
        </p>
      </Section>

      <Section id="open-roles" label="Open roles" tone="tint" pad="regular" cta={false}>
        <Eyebrow>Internships</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Current openings."
          accent="openings."
          className="mt-3"
        />

        <ol className="mt-8 divide-y divide-tone-line border-y border-tone-line">
          {CAREER_OPENINGS.map((opening, idx) => (
            <li
              key={opening.id}
              className="grid gap-4 py-6 lg:grid-cols-[3rem_minmax(0,1fr)_auto] lg:items-center lg:gap-8"
            >
              <span className="type-caption font-medium text-tone-accent tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="type-h3 text-tone-fg">{opening.role}</h3>
                  <span className="type-caption text-tone-muted">{opening.type}</span>
                </div>
                <p className="type-body mt-2 max-w-2xl text-tone-muted">{opening.description}</p>
              </div>
              <a
                href={APPLY_HREF}
                className="type-caption inline-flex min-h-11 shrink-0 items-center gap-1 font-medium text-tone-fg hover:underline"
              >
                Apply
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="how-to-apply" label="How to apply" tone="red" pad="regular" cta={false}>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>How to apply</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Send your portfolio or CV with the role title in your message."
              accent="your message."
              className="mt-3 max-w-2xl"
            />
          </div>
          <Button href={APPLY_HREF}>Apply via contact</Button>
        </div>
      </Section>
    </PageShell>
  );
}
