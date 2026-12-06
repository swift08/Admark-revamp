import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageShell } from "@/components/site/PageShell";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getCareersPage, getPublishedCareerOpenings } from "@/cms/public";
import type { CmsCareerOpening } from "@/cms/types";
import { absoluteUrl, orgRef, postalAddress, webPageNode } from "@/lib/schema";

export const Route = createFileRoute("/careers")({
  head: () => {
    const page = getCareersPage();
    return {
      meta: [
        { title: page.metaTitle },
        { name: "description", content: page.metaDescription },
        { property: "og:title", content: page.metaTitle },
        { property: "og:description", content: page.metaDescription },
        { property: "og:url", content: "https://www.admarkdigitals.com/careers" },
      ],
      links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/careers" }],
    };
  },
  component: CareersPage,
});

function jobLocationFields(opening: CmsCareerOpening) {
  const remote = opening.type.toLowerCase().includes("remote");
  if (remote) {
    return {
      jobLocationType: "TELECOMMUTE",
      applicantLocationRequirements: { "@type": "Country", name: "India" },
    };
  }
  return {
    jobLocation: {
      "@type": "Place",
      address: postalAddress(),
    },
  };
}

function buildCareersSchema() {
  const page = getCareersPage();
  const openings = getPublishedCareerOpenings();
  // JobPosting.url must be a web page; a mailto apply link points at the careers page instead.
  const applyUrl = page.applyHref.startsWith("mailto:")
    ? absoluteUrl("/careers")
    : absoluteUrl(page.applyHref);
  const postings = openings.map((opening) => ({
    "@type": "JobPosting" as const,
    "@id": absoluteUrl(`/careers#${opening.id}`),
    title: opening.role,
    description: opening.description,
    datePosted: opening.datePosted,
    employmentType: "INTERN",
    hiringOrganization: {
      "@type": "Organization",
      "@id": orgRef()["@id"],
      name: "Admark Digitals",
      sameAs: absoluteUrl("/"),
    },
    identifier: {
      "@type": "PropertyValue",
      name: "Admark Digitals",
      value: opening.id,
    },
    directApply: true,
    url: applyUrl,
    ...jobLocationFields(opening),
  }));
  const listId = `${absoluteUrl("/careers")}#itemlist`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "CollectionPage",
          path: "/careers",
          name: page.metaTitle,
          description: page.metaDescription,
        }),
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Open roles at Admark Digitals",
        numberOfItems: postings.length,
        itemListElement: postings.map((posting, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": posting["@id"] },
        })),
      },
      ...postings,
    ],
  };
}

function CareersPage() {
  useCmsSnapshot();
  const page = getCareersPage();
  const openings = getPublishedCareerOpenings();

  return (
    <>
      <JsonLd data={buildCareersSchema()} />
      <PageShell>
        <Section id="careers-hero" label="Careers overview" tone="light" pad="roomy" cta={false}>
          <Breadcrumbs items={[{ label: "Careers", path: "/careers" }]} />
          <Eyebrow className="max-sm:hidden">Open positions</Eyebrow>
          <Heading
            size="display"
            as="h1"
            text={page.heroHeading}
            accent={page.heroAccent}
            className="max-w-4xl max-sm:text-[2rem] sm:mt-4"
          />
          <p className="type-body-lg mt-3 max-w-2xl text-tone-muted sm:mt-5">{page.heroLead}</p>
        </Section>

        <Section id="open-roles" label="Open roles" tone="tint" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Internships</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Current openings."
            accent="openings."
            className="sm:mt-3"
          />

          {/* Phones: no index numbers and no per-role Apply link (the Apply section below is the one way in). */}
          <ol className="mt-3 divide-y divide-tone-line border-y border-tone-line sm:mt-8">
            {openings.map((opening, idx) => (
              <li
                key={opening.id}
                className="grid gap-4 py-4 sm:py-6 lg:grid-cols-[3rem_minmax(0,1fr)_auto] lg:items-center lg:gap-8"
              >
                <span className="type-caption font-medium text-tone-accent-text tabular-nums max-sm:hidden">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="type-h3 text-tone-fg">{opening.role}</h3>
                    <span className="type-caption text-tone-muted">{opening.type}</span>
                  </div>
                  <p className="type-body mt-2 max-w-2xl text-tone-muted max-sm:line-clamp-3">
                    {opening.description}
                  </p>
                </div>
                <a
                  href={page.applyHref}
                  className="type-caption inline-flex min-h-11 shrink-0 items-center gap-1 font-medium text-tone-fg hover:underline max-sm:hidden"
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
              <Eyebrow className="max-sm:hidden">How to apply</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text={page.applyHeading}
                accent={page.applyAccent}
                className="max-w-2xl sm:mt-3"
              />
            </div>
            <Button href={page.applyHref}>{page.applyCtaLabel}</Button>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
