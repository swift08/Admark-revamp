import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_CASES } from "@/data/preview-landing";
import {
  CLIENT_WEBSITES,
  FEATURED_PROJECT,
  SOFTWARE_PROJECTS,
} from "@/data/work";

const TITLE = "Our Work · Case Studies & Shipped Projects | AdMark Digitals";
const DESCRIPTION =
  "Case studies, custom software products, and client websites by AdMark Digitals: Trust & Hope Radiology, REXU, Rent Flow, Dronark Aerospace, Vivid Infrastructures, Naidile, Nandini Decor, and DEE Events.";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/work" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  const projectCount = 1 + SOFTWARE_PROJECTS.length;
  const websiteCount = CLIENT_WEBSITES.length;
  const [featuredCase, ...moreCases] = PREVIEW_CASES;

  return (
    <PageShell>
      <Section id="work-hero" label="Our work" tone="light" pad="roomy" cta={false}>
        <Eyebrow>Our work</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Case studies and shipped projects."
          accent="shipped projects."
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">
          Software products we ship for real operations, and websites we designed for founders,
          MSMEs, and organisations across India. {projectCount} software products · {websiteCount}{" "}
          websites.
        </p>
      </Section>

      {/* Case studies */}
      <Section id="case-studies" label="Case studies" tone="red" pad="regular" cta={false}>
        <Eyebrow>Case studies</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Real business problems. Measurable results."
          accent="Measurable results."
          className="mt-3 max-w-3xl"
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
          <article className="rounded-card border border-tone-line bg-black/15 p-6 sm:p-8">
            <p className="type-caption font-medium text-tone-muted">{featuredCase.name}</p>
            <p className="font-display mt-2 text-3xl font-bold tracking-tight text-tone-fg sm:text-4xl">
              {featuredCase.outcome}
            </p>
            <dl className="mt-6 grid gap-4 border-t border-tone-line pt-5 sm:grid-cols-3">
              <div>
                <dt className="type-caption text-tone-muted">Problem</dt>
                <dd className="type-body mt-1 text-tone-fg">{featuredCase.problem}</dd>
              </div>
              <div>
                <dt className="type-caption text-tone-muted">What we built</dt>
                <dd className="type-body mt-1 text-tone-fg">{featuredCase.built}</dd>
              </div>
              <div>
                <dt className="type-caption text-tone-muted">Result</dt>
                <dd className="type-body mt-1 text-tone-fg">{featuredCase.result}</dd>
              </div>
            </dl>
          </article>

          <div className="flex flex-col gap-4">
            {moreCases.map((item) => (
              <article
                key={item.name}
                className="flex flex-1 flex-col justify-center rounded-card border border-tone-line bg-black/15 p-6"
              >
                <p className="type-caption text-tone-muted">{item.name}</p>
                <p className="type-h3 mt-2 text-tone-fg">{item.outcome}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      {/* Shipped software products */}
      <Section id="software-projects" label="Shipped software projects" tone="dark" pad="roomy" cta={false}>
        <Eyebrow>Software products</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Products built for real-world operations."
          accent="real-world operations."
          className="mt-3 max-w-3xl"
        />

        <article className="mt-8 grid items-center gap-8 overflow-hidden rounded-card border border-tone-line bg-white/[0.04] p-6 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <p className="type-caption text-tone-accent">{FEATURED_PROJECT.tag}</p>
            <h3 className="type-h2 mt-2 text-tone-fg">{FEATURED_PROJECT.name}</h3>
            <p className="type-body-lg mt-2 font-medium text-tone-fg">{FEATURED_PROJECT.headline}</p>
            <p className="type-body mt-3 text-tone-muted">{FEATURED_PROJECT.body}</p>
            <div className="mt-6">
              <a
                href={FEATURED_PROJECT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body inline-flex min-h-11 items-center gap-1.5 font-medium text-tone-fg underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                Visit {FEATURED_PROJECT.domain}
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </div>
          </div>
          {FEATURED_PROJECT.previewImage ? (
            <img
              src={FEATURED_PROJECT.previewImage}
              alt={`${FEATURED_PROJECT.name} platform preview`}
              width={1200}
              height={750}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full rounded-xl object-cover object-top"
            />
          ) : null}
        </article>

        {SOFTWARE_PROJECTS.length > 0 ? (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {SOFTWARE_PROJECTS.map((project) => (
              <article
                key={project.name}
                className="rounded-card border border-tone-line bg-white/[0.04] p-6 sm:p-7"
              >
                <p className="type-caption text-tone-accent">
                  {project.ref} · {project.tag}
                </p>
                <h3 className="type-h3 mt-2 text-tone-fg">{project.name}</h3>
                <p className="type-body mt-2 text-tone-muted">{project.body}</p>
              </article>
            ))}
          </div>
        ) : null}
      </Section>

      {/* Client websites */}
      <Section id="websites" label="Client websites" tone="light" pad="roomy" cta={false}>
        <Eyebrow>Websites</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Client websites designed to convert."
          accent="convert."
          className="mt-3"
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CLIENT_WEBSITES.map((site) => (
            <article
              key={site.name}
              className="flex flex-col overflow-hidden rounded-card border border-tone-line bg-[#f5f5f6]"
            >
              {site.previewImage ? (
                <img
                  src={site.previewImage}
                  alt={`${site.name} website preview`}
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full border-b border-tone-line object-cover object-top"
                />
              ) : null}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="type-h3 text-tone-fg">{site.name}</h3>
                  {site.location ? (
                    <p className="type-caption mt-0.5 text-tone-muted">{site.location}</p>
                  ) : null}
                  <p className="type-body mt-3 text-tone-muted">“{site.quote}”</p>
                </div>
                {site.url ? (
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg hover:underline"
                  >
                    Visit website
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section id="work-cta" label="Start a project" tone="tint" pad="regular" cta={false}>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Your project next?</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Tell us what you're building. We reply within one business day."
              accent="one business day."
              className="mt-3 max-w-2xl"
            />
          </div>
          <Button href={CONTACT_HREF}>Get a Quote</Button>
        </div>
      </Section>
    </PageShell>
  );
}
