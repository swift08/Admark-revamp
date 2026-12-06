import { createFileRoute, Link } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MobileRow, ROW_ITEM } from "@/components/site/MobileRow";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getPublishedCaseStudies } from "@/cms/public";
import { CLIENT_WEBSITES, FEATURED_PROJECT, SOFTWARE_PROJECTS } from "@/data/work";
import { useAutoScroll } from "@/lib/auto-scroll";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";
import { cn } from "@/lib/utils";

const TRUST_AND_HOPE_PATH = "/work/trust-and-hope";

export const Route = createFileRoute("/work")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("work");
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: "https://www.admarkdigitals.com/work" },
        ...ogImageTags(
          "Admark Digitals work: case studies and shipped software projects",
          OG_IMAGE.work,
        ),
      ],
      links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/work" }],
    };
  },
  component: WorkPage,
});

function buildWorkSchema() {
  const projects = [
    {
      name: FEATURED_PROJECT.name,
      url: FEATURED_PROJECT.url,
      description: FEATURED_PROJECT.body,
    },
    ...SOFTWARE_PROJECTS.map((project) => ({
      name: project.name,
      url: absoluteUrl("/work"),
      description: project.body,
    })),
    ...CLIENT_WEBSITES.map((site) => ({
      name: site.name,
      url: site.url ?? absoluteUrl("/work"),
      description: site.quote,
    })),
    ...getPublishedCaseStudies().map((item) => ({
      name: item.display.name,
      url: absoluteUrl(item.slug === "trust-and-hope" ? TRUST_AND_HOPE_PATH : "/work#case-studies"),
      description: item.display.result || item.display.problem,
    })),
  ];
  const listId = `${absoluteUrl("/work")}#itemlist`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "CollectionPage",
          path: "/work",
          name: getPageSeo("work").title,
          description: getPageSeo("work").description,
        }),
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Admark Digitals work",
        numberOfItems: projects.length,
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            name: project.name,
            description: project.description,
            url: project.url,
            creator: orgRef(),
          },
        })),
      },
    ],
  };
}

function WorkPage() {
  useCmsSnapshot();
  const projectCount = 1 + SOFTWARE_PROJECTS.length;
  const websiteCount = CLIENT_WEBSITES.length;
  const cases = getPublishedCaseStudies();
  const featuredCase = cases[0];
  const moreCases = cases.slice(1);
  const websitesRef = useRef<HTMLDivElement>(null);
  useAutoScroll(websitesRef);

  return (
    <>
      <JsonLd data={buildWorkSchema()} />
      <PageShell>
        <Section id="work-hero" label="Our work" tone="light" pad="roomy" cta={false}>
          <Breadcrumbs items={[{ label: "Work", path: "/work" }]} />
          <Eyebrow className="max-sm:hidden">Our work</Eyebrow>
          <Heading
            size="display"
            as="h1"
            text="Case studies and shipped projects."
            accent="shipped projects."
            className="max-w-4xl max-sm:text-[2rem] sm:mt-4"
          />
          <p className="type-body-lg mt-3 max-w-2xl text-tone-muted sm:mt-5">
            <span className="max-sm:hidden">
              Software products we ship for real operations, and websites we designed for founders,
              MSMEs, and organisations across India.{" "}
            </span>
            {projectCount} software products · {websiteCount} websites.
          </p>
        </Section>

        {/* Case studies */}
        <Section id="case-studies" label="Case studies" tone="red" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Case studies</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Case studies, with the numbers."
            accent="with the numbers."
            className="max-w-3xl max-sm:text-[1.875rem] sm:mt-3"
          />

          {featuredCase ? (
            <div className="mt-4 grid gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
              <article className="rounded-card border border-tone-line bg-black/15 p-4 sm:p-8">
                <p className="type-caption font-medium text-tone-muted">
                  {featuredCase.display.name}
                </p>
                <p className="font-display mt-2 text-3xl font-bold tracking-tight text-tone-fg sm:text-4xl">
                  {featuredCase.display.result}
                </p>
                <dl className="mt-4 grid gap-4 border-t border-tone-line pt-4 sm:mt-6 sm:grid-cols-3 sm:pt-5">
                  <div className="max-sm:hidden">
                    <dt className="type-caption text-tone-muted">Problem</dt>
                    <dd className="type-body mt-1 text-tone-fg">{featuredCase.display.problem}</dd>
                  </div>
                  <div className="max-sm:hidden">
                    <dt className="type-caption text-tone-muted">What we built</dt>
                    <dd className="type-body mt-1 text-tone-fg">{featuredCase.display.built}</dd>
                  </div>
                  <div>
                    <dt className="type-caption text-tone-muted">Result</dt>
                    <dd className="type-body mt-1 text-tone-fg">{featuredCase.display.result}</dd>
                  </div>
                </dl>
                {featuredCase.slug === "trust-and-hope" ? (
                  <Link
                    to={TRUST_AND_HOPE_PATH}
                    className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    Read full case study
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                ) : (
                  <Link
                    to="/work"
                    hash="case-studies"
                    className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    Read full case study
                    <ArrowUpRight className="size-4" aria-hidden />
                  </Link>
                )}
              </article>

              {/* Phones: the other case studies slide sideways instead of stacking. */}
              <MobileRow desktopClassName="sm:flex sm:flex-col sm:gap-4">
                {moreCases.map((item) => (
                  <article
                    key={item.id}
                    className={cn(
                      "flex flex-col justify-center rounded-card border border-tone-line bg-black/15 p-4 sm:flex-1 sm:p-6",
                      ROW_ITEM,
                    )}
                  >
                    <p className="type-caption text-tone-muted">{item.display.name}</p>
                    <p className="type-h3 mt-2 text-tone-fg">{item.display.result}</p>
                  </article>
                ))}
              </MobileRow>
            </div>
          ) : null}
        </Section>

        {/* Shipped software products */}
        <Section
          id="software-projects"
          label="Shipped software projects"
          tone="dark"
          pad="roomy"
          cta={false}
        >
          <Eyebrow className="max-sm:hidden">Software products</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Products built for real-world operations."
            accent="real-world operations."
            className="max-w-3xl max-sm:text-[1.875rem] sm:mt-3"
          />

          <article className="mt-4 grid items-center gap-4 overflow-hidden rounded-card border border-tone-line bg-white/[0.04] p-4 sm:mt-8 sm:gap-8 sm:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div>
              <p className="type-caption text-tone-accent-text">{FEATURED_PROJECT.tag}</p>
              <h3 className="type-h2 mt-2 text-tone-fg">{FEATURED_PROJECT.name}</h3>
              <p className="type-body-lg mt-2 font-medium text-tone-fg">
                {FEATURED_PROJECT.headline}
              </p>
              <p className="type-body mt-3 text-tone-muted max-sm:hidden">
                {FEATURED_PROJECT.body}
              </p>
              <div className="mt-3 sm:mt-6">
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
                className="aspect-[16/10] w-full rounded-xl object-cover object-top max-sm:hidden"
              />
            ) : null}
          </article>

          {SOFTWARE_PROJECTS.length > 0 ? (
            <div className="mt-3 grid gap-3 sm:mt-6 sm:gap-5 md:grid-cols-2">
              {SOFTWARE_PROJECTS.map((project) => (
                <article
                  key={project.name}
                  className="rounded-card border border-tone-line bg-white/[0.04] p-4 sm:p-7 md:odd:last:col-span-2"
                >
                  <p className="type-caption text-tone-accent-text">
                    {project.ref} · {project.tag}
                  </p>
                  <h3 className="type-h3 mt-2 text-tone-fg">{project.name}</h3>
                  <p className="type-body mt-2 max-w-3xl text-tone-muted max-sm:line-clamp-2">
                    {project.body}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </Section>

        {/* Client websites */}
        <Section id="websites" label="Client websites" tone="light" pad="roomy" cta={false}>
          <Eyebrow className="max-sm:hidden">Websites</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Client websites designed to convert."
            accent="convert."
            className="sm:mt-3"
          />

          {/* Phones: one slowly moving row of cards. From 768px: the usual 2 and 3 column grid. */}
          <div
            ref={websitesRef}
            className="mt-4 -mr-[var(--ds-pad-x)] flex gap-4 overflow-x-auto pr-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] md:mt-8 md:mr-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:pr-0 md:pb-0 lg:grid-cols-3 [&::-webkit-scrollbar]:hidden"
          >
            {CLIENT_WEBSITES.map((site) => (
              <article
                key={site.name}
                className="flex w-[78%] shrink-0 flex-col overflow-hidden rounded-card border border-tone-line bg-[#f5f5f6] md:w-auto"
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
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div>
                    <h3 className="type-h3 text-tone-fg">{site.name}</h3>
                    {site.location ? (
                      <p className="type-caption mt-0.5 text-tone-muted">{site.location}</p>
                    ) : null}
                    <p className="type-body mt-2 text-tone-muted max-sm:line-clamp-3 sm:mt-3">
                      “{site.quote}”
                    </p>
                  </div>
                  {site.url ? (
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="type-caption mt-3 inline-flex min-h-11 sm:mt-5 items-center gap-1 font-medium text-tone-fg hover:underline"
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
              <Eyebrow className="max-sm:hidden">Your project next?</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Tell us what you're building. We reply within one business day."
                accent="one business day."
                className="max-w-2xl max-sm:text-[1.75rem] sm:mt-3"
              />
            </div>
            <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
