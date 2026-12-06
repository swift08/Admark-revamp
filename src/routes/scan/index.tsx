import { createFileRoute, Link } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FounderAvatar } from "@/components/site/FounderAvatar";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageShell } from "@/components/site/PageShell";
import { Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getScanProfilesFromCms } from "@/cms/public";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";

const URL = "https://www.admarkdigitals.com/scan";

export const Route = createFileRoute("/scan/")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("scan");
    return {
      meta: [
        { name: "robots", content: "index, follow" },
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: URL },
      ],
      links: [{ rel: "canonical", href: URL }],
    };
  },
  component: ScanIndexPage,
});

function buildScanIndexSchema() {
  const listId = `${URL}#itemlist`;
  const people = getScanProfilesFromCms().map((profile) => {
    const profileUrl = absoluteUrl(`/scan/${profile.slug}`);
    return {
      "@type": "Person" as const,
      "@id": `${profileUrl}#person`,
      name: profile.name,
      jobTitle: profile.designation,
      description: profile.summary,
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
          path: "/scan",
          name: getPageSeo("scan").title,
          description: getPageSeo("scan").description,
        }),
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Admark Digitals founders",
        numberOfItems: people.length,
        itemListElement: people.map((person, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": person["@id"] },
        })),
      },
      ...people,
    ],
  };
}

function ScanIndexPage() {
  useCmsSnapshot();
  const profiles = getScanProfilesFromCms();

  return (
    <PageShell>
      <JsonLd data={buildScanIndexSchema()} />
      <Section id="team-hero" label="Meet the founders" tone="light" pad="roomy" cta={false}>
        <Breadcrumbs items={[{ label: "Founders", path: "/scan" }]} />
        <Eyebrow>Founders</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Meet the founders of Admark."
          accent="the founders"
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">
          Select a founder to read their background, responsibilities and published research.
        </p>
      </Section>

      <Section id="team-profiles" label="Founder profiles" tone="tint" pad="roomy" cta={false}>
        <ul className="grid gap-6 sm:grid-cols-2">
          {profiles.map((person, personIndex) => (
            <li key={person.slug}>
              <Link
                to="/scan/$slug"
                params={{ slug: person.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-card border border-tone-line bg-white transition-colors hover:border-tone-fg/30"
              >
                {person.image ? (
                  <img
                    src={person.image}
                    alt={person.name}
                    width={800}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/4] w-full object-cover object-[center_20%]"
                  />
                ) : (
                  <div className="px-6 pt-6 sm:px-7 sm:pt-7">
                    <FounderAvatar
                      name={person.name}
                      initials={person.initials}
                      index={personIndex}
                      size="lg"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h2 className="type-h3 text-tone-fg">{person.name}</h2>
                    <p className="type-caption mt-1 text-tone-muted">
                      {person.shortTitle} · {person.designation}
                    </p>
                    <p className="type-body mt-3 max-w-md text-tone-muted">{person.summary}</p>
                  </div>
                  <span className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg group-hover:underline">
                    View profile
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}
