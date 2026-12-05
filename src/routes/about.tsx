import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useState } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FounderAvatar } from "@/components/site/FounderAvatar";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { AEO_FACTS, PREVIEW_KPIS } from "@/data/preview-landing";
import { SCAN_PROFILES } from "@/data/scan-profiles";
import { absoluteUrl, localBusinessNode, orgRef, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";

const TITLE = "About Admark Digitals | Business Technology Consultancy in Mysuru";
const DESCRIPTION =
  "Admark Digitals is a Mysuru business technology consultancy. We find the operational problem first, then build the software or automation that solves it.";

/** Phone version of POSITIONING. */
const POSITIONING_SHORT =
  "A business technology consultancy in Mysuru. We find the operational problem first, then build the software or automation that solves it.";

const POSITIONING =
  "Admark Digitals is a business technology consultancy based in Mysuru, helping businesses identify operational problems and implement software, automation, and digital systems that improve efficiency and support sustainable growth.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/about" },
      ...ogImageTags("About Admark Digitals, business technology consultancy in Mysuru", OG_IMAGE.about),
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/about" }],
  }),
  component: AboutPage,
});

function buildAboutSchema() {
  const founderNodes = SCAN_PROFILES.map((profile) => {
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
          name: TITLE,
          description: DESCRIPTION,
        }),
        mainEntity: orgRef(),
      },
      {
        ...localBusinessNode(),
        description: DESCRIPTION,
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

/** Story paragraphs after the first two are tucked behind a "Read full story" button on phones. */
function AboutPage() {
  const [storyOpen, setStoryOpen] = useState(false);
  const later = storyOpen ? undefined : "max-md:hidden";
  return (
    <>
      <JsonLd data={buildAboutSchema()} />
      <PageShell>
      <Section id="about-hero" label="About Admark Digitals" tone="light" pad="roomy" cta={false}>
        <Eyebrow className="max-sm:hidden">About</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="We start with the business problem."
          accent="the business problem."
          className="max-w-4xl max-sm:text-[2rem] sm:mt-4"
        />
        <p className="type-body-lg mt-3 max-w-2xl text-tone-muted sm:mt-5">
          <span className="sm:hidden">{POSITIONING_SHORT}</span>
          <span className="max-sm:hidden">{POSITIONING}</span>
        </p>
        <p className="type-caption mt-4 inline-flex items-center gap-2 text-tone-fg max-sm:hidden">
          <MapPin className="size-4 text-tone-accent" aria-hidden />
          Based in Mysuru · Working across India
        </p>

        <dl className="mt-5 grid grid-cols-3 gap-x-4 gap-y-4 border-t border-tone-line pt-5 sm:mt-10 sm:gap-6 sm:pt-8 lg:grid-cols-5">
          {PREVIEW_KPIS.map((kpi) => (
            <div key={kpi.label}>
              <dt className="type-caption text-tone-muted">{kpi.label}</dt>
              <dd className="font-display mt-1 text-2xl font-bold tracking-tight text-tone-fg tabular-nums sm:text-4xl">
                {kpi.value}
              </dd>
            </div>
          ))}
        </dl>

        <dl className="mt-6 grid gap-x-6 gap-y-3 sm:mt-8 sm:grid-cols-2">
          {[
            ["Founded", AEO_FACTS.foundedYear],
            ["Headquarters", AEO_FACTS.headquarters],
            ["Founders", String(AEO_FACTS.founders)],
            ["Team", `${AEO_FACTS.employees} (${AEO_FACTS.employeesNote})`],
            ["Legal form", AEO_FACTS.legalForm],
            ["Industries", AEO_FACTS.industries.join(", ")],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="type-caption text-tone-muted">{label}</dt>
              <dd className="type-body mt-1 text-tone-fg">{value}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="our-story" label="Our story" tone="light" pad="regular" cta={false}>
        <Eyebrow className="max-sm:hidden">Our story</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="From Marketing to Technology. Built Around What We Do Best."
          accent="What We Do Best."
          className="max-w-3xl max-sm:text-[1.625rem] sm:mt-3"
        />
        <div className="type-body-lg mt-3 max-w-2xl space-y-3 text-tone-muted sm:mt-6 sm:space-y-5">
          <p>
            Admark Digitals began its journey in 2024 as a digital marketing agency. But as we
            worked with businesses and understood their challenges, we realised that our strengths
            went beyond marketing.
          </p>
          <p className={later}>
            We were more interested in understanding how businesses operated, identifying
            inefficiencies and building technology that could solve real problems.
          </p>
          <p className={later}>That realisation changed our direction.</p>
          <p className={later}>
            We evolved from a marketing-focused agency into a{" "}
            <strong className="font-medium text-tone-fg">business technology consultancy</strong>,
            bringing together software development, business automation and digital transformation
            to help businesses work smarter.
          </p>
          <p className={later}>
            Today, we help businesses turn operational challenges into practical technology
            solutions, from custom software and web applications to AI-powered automation and
            connected digital systems.
          </p>
          <p className={later}>
            Based in Mysuru, Karnataka, we work with businesses across India and beyond.
          </p>
          <p
            className={`font-display text-xl font-medium tracking-tight text-tone-fg ${later ?? ""}`}
          >
            We didn&apos;t just change what we offer. We found what we do best.
          </p>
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
          text="Meet the founders."
          accent="founders."
          className="sm:mt-3"
        />
        <p className="type-body-lg mt-4 max-w-2xl text-tone-muted max-sm:hidden">
          The four people who lead Admark Digitals.
        </p>

        <ul className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {SCAN_PROFILES.map((person, index) => (
            <li key={person.slug}>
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
        </ul>

        <div className="mt-6">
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
          <div className="flex flex-wrap gap-3">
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
