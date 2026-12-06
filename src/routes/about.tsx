import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FounderAvatar } from "@/components/site/FounderAvatar";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MobileDisclosure } from "@/components/site/MobileDisclosure";
import { MobileRow } from "@/components/site/MobileRow";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getAboutPage, getPublishedKpis, getScanProfilesFromCms } from "@/cms/public";
import { AEO_FACTS } from "@/data/preview-landing";
import { absoluteUrl, localBusinessNode, orgRef, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () => {
    const page = getAboutPage();
    return {
      meta: [
        { title: page.metaTitle },
        { name: "description", content: page.metaDescription },
        { property: "og:title", content: page.metaTitle },
        { property: "og:description", content: page.metaDescription },
        { property: "og:url", content: "https://www.admarkdigitals.com/about" },
        ...ogImageTags(
          "About Admark Digitals, business technology consultancy in Mysuru",
          OG_IMAGE.about,
        ),
      ],
      links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/about" }],
    };
  },
  component: AboutPage,
});

function buildAboutSchema() {
  const page = getAboutPage();
  const founderNodes = getScanProfilesFromCms().map((profile) => {
    const profileUrl = absoluteUrl(`/scan/${profile.slug}`);
    return {
      "@type": "Person" as const,
      "@id": `${profileUrl}#person`,
      name: profile.name,
      jobTitle: profile.designation,
      url: profileUrl,
      ...(profile.image ? { image: absoluteUrl(profile.image) } : {}),
      sameAs: [profile.linkedin],
      worksFor: orgRef(),
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "AboutPage",
          path: "/about",
          name: page.metaTitle,
          description: page.metaDescription,
        }),
        mainEntity: orgRef(),
      },
      {
        ...localBusinessNode(),
        description: page.metaDescription,
        foundingDate: AEO_FACTS.foundedYear,
        numberOfEmployees: {
          "@type": "QuantitativeValue",
          value: AEO_FACTS.employees,
        },
        knowsAbout: [...AEO_FACTS.industries],
        sameAs: [absoluteUrl("/scan")],
        founder: founderNodes.map((node) => ({ "@id": node["@id"] })),
      },
      ...founderNodes,
    ],
  };
}

/** Story paragraphs after the first are tucked behind a "Read full story" button on phones. */
function AboutPage() {
  useCmsSnapshot();
  const page = getAboutPage();
  const kpis = getPublishedKpis();
  const founders = getScanProfilesFromCms();
  const [storyOpen, setStoryOpen] = useState(false);
  const later = storyOpen ? undefined : "max-md:hidden";
  const [firstStoryParagraph, ...restStoryParagraphs] = page.storyParagraphs;

  return (
    <>
      <JsonLd data={buildAboutSchema()} />
      <PageShell>
        <Section id="about-hero" label="About Admark Digitals" tone="light" pad="roomy" cta={false}>
          <Breadcrumbs items={[{ label: "About", path: "/about" }]} />
          <Eyebrow className="max-sm:hidden">About</Eyebrow>
          <Heading
            size="display"
            as="h1"
            text={page.heroHeading}
            accent={page.heroAccent}
            className="max-w-4xl max-sm:text-[2rem] sm:mt-4"
          />
          <p className="type-body-lg mt-3 max-w-2xl text-tone-muted sm:mt-5">
            <span className="sm:hidden">{page.positioningShort}</span>
            <span className="max-sm:hidden">{page.positioning}</span>
          </p>
          <p className="type-caption mt-4 inline-flex items-center gap-2 text-tone-fg max-sm:hidden">
            <MapPin className="size-4 text-tone-accent" aria-hidden />
            {page.locationLine}
          </p>

          <dl className="mt-5 grid grid-cols-3 gap-x-4 gap-y-4 border-t border-tone-line pt-5 sm:mt-10 sm:gap-6 sm:pt-8 lg:grid-cols-5">
            {kpis.map((kpi) => (
              <div key={kpi.label}>
                <dt className="type-caption text-tone-muted">{kpi.label}</dt>
                <dd className="font-display mt-1 text-2xl font-bold tracking-tight text-tone-fg tabular-nums sm:text-4xl">
                  {kpi.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Phones: the company facts sit behind one toggle. */}
          <MobileDisclosure label="Company facts" className="mt-2 sm:mt-8">
            <dl className="mt-3 grid gap-x-6 gap-y-3 sm:mt-0 sm:grid-cols-2">
              {page.facts
                .filter((fact) => fact.label !== "Legal form" && fact.label !== "Industries")
                .map(({ label, value }) => (
                  <div key={label}>
                    <dt className="type-caption text-tone-muted">{label}</dt>
                    <dd className="type-body mt-1 text-tone-fg">{value}</dd>
                  </div>
                ))}
            </dl>
          </MobileDisclosure>
        </Section>

        <Section id="our-story" label="Our story" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">{page.storyEyebrow}</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={page.storyHeading}
            accent={page.storyAccent}
            className="max-w-3xl max-sm:text-[1.625rem] sm:mt-3"
          />
          <div className="type-body-lg mt-3 max-w-2xl space-y-3 text-tone-muted sm:mt-6 sm:space-y-5">
            {firstStoryParagraph ? <p>{firstStoryParagraph}</p> : null}
            {restStoryParagraphs.map((paragraph) => (
              <p key={paragraph} className={later}>
                {paragraph}
              </p>
            ))}
            {page.storyClosing ? (
              <p
                className={`font-display text-xl font-medium tracking-tight text-tone-fg ${later ?? ""}`}
              >
                {page.storyClosing}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            aria-expanded={storyOpen}
            onClick={() => setStoryOpen((value) => !value)}
            className="type-body mt-4 inline-flex min-h-11 cursor-pointer items-center font-medium text-tone-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 md:hidden"
          >
            {storyOpen ? "Show less" : "Read full story"}
          </button>
          <div className="mt-4 max-md:hidden md:mt-8">
            <Button href="#founders">Explore Our Journey</Button>
          </div>
        </Section>

        <Section id="founders" label="Founders" tone="tint" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Founders</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={page.foundersHeading}
            accent={page.foundersAccent}
            className="sm:mt-3"
          />
          <p className="type-body-lg mt-4 max-w-2xl text-tone-muted max-sm:hidden">
            {page.foundersLead}
          </p>

          <MobileRow
            as="ul"
            className="mt-4 sm:mt-8"
            desktopClassName="sm:grid sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-6"
          >
            {founders.map((person, index) => (
              <li key={person.slug} className="max-sm:w-[64%] max-sm:shrink-0">
                <Link
                  to="/scan/$slug"
                  params={{ slug: person.slug }}
                  className="group flex h-full flex-col gap-4 rounded-card border border-tone-line bg-white p-4 transition-colors hover:border-tone-fg/30 sm:p-5"
                >
                  <FounderAvatar
                    name={person.name}
                    initials={person.initials}
                    image={person.image}
                    index={index}
                    size="lg"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-lg font-medium tracking-tight text-tone-fg">
                      {person.name}
                    </p>
                    <p className="type-caption mt-1 text-tone-muted">{person.designation}</p>
                    <span className="type-caption mt-3 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg group-hover:underline">
                      View profile
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </MobileRow>

          <div className="mt-4 sm:mt-6">
            <Button variant="secondary" to="/scan">
              All founder profiles
            </Button>
          </div>
        </Section>

        <Section id="about-cta" label="Work with us" tone="red" pad="regular" cta={false}>
          <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow className="max-sm:hidden">Start a conversation</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Ready to replace manual work with clean software?"
                accent="clean software?"
                className="max-w-2xl max-sm:text-[1.75rem] sm:mt-3"
              />
            </div>
            <div className="ds-btn-row">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              <Button variant="secondary" to="/careers" className="max-sm:hidden">
                View careers
              </Button>
            </div>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
