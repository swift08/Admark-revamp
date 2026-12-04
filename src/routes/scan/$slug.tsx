import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { FounderAvatar } from "@/components/site/FounderAvatar";
import { PageShell } from "@/components/site/PageShell";
import { Button, Eyebrow, Section } from "@/components/system";
import { SCAN_PROFILES, getScanProfileBySlug } from "@/data/scan-profiles";

const SITE_URL = "https://www.admarkdigitals.com";
const ORG_ID = `${SITE_URL}/#organization`;

export const Route = createFileRoute("/scan/$slug")({
  loader: ({ params }) => {
    const profile = getScanProfileBySlug(params.slug);
    if (!profile) throw notFound();
    return profile;
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ name: "robots", content: "index, follow" }] };
    const title = `${loaderData.name} | ${loaderData.shortTitle}, Admark Digitals`;
    const url = `${SITE_URL}/scan/${loaderData.slug}`;
    return {
      meta: [
        { name: "robots", content: "index, follow" },
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "profile" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: ScanProfilePage,
});

function absoluteUrl(path: string) {
  return path.startsWith("/") ? `${SITE_URL}${path}` : path;
}

function ScanProfilePage() {
  const profile = Route.useLoaderData();
  const profileUrl = `${SITE_URL}/scan/${profile.slug}`;
  const personId = `${profileUrl}#person`;

  // Person schema: only verified facts. No alumniOf (institutions not confirmed), no REXU authorship.
  const scanSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.designation,
        description: profile.summary,
        url: profileUrl,
        ...(profile.image ? { image: absoluteUrl(profile.image) } : {}),
        sameAs: [profile.linkedin],
        worksFor: { "@id": ORG_ID },
      },
      ...profile.publications.map((publication) => ({
        "@type": "ScholarlyArticle",
        "@id": publication.url,
        headline: publication.title,
        url: publication.url,
        datePublished: String(publication.year),
        publisher: { "@type": "Organization", name: publication.publisher },
        author: { "@id": personId },
      })),
    ],
  };

  return (
    <PageShell>
      <JsonLd data={scanSchema} />

      <Section id="profile" label={profile.name} tone="light" pad="roomy" cta={false}>
        <nav aria-label="Breadcrumb" className="type-caption flex items-center gap-2 text-tone-muted">
          <Link to="/scan" className="inline-flex items-center gap-1.5 hover:text-tone-fg">
            <ArrowLeft className="size-4" aria-hidden />
            Founders
          </Link>
          <span aria-hidden>/</span>
          <span className="text-tone-fg" aria-current="page">
            {profile.name}
          </span>
        </nav>

        <div
          className={
            profile.image
              ? "mt-8 grid items-start gap-10 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-16"
              : "mt-8 grid items-start gap-6"
          }
        >
          {profile.image ? (
            <div className="overflow-hidden rounded-card border border-tone-line bg-white">
              <img
                src={profile.image}
                alt={profile.name}
                width={800}
                height={1000}
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-top"
              />
            </div>
          ) : (
            <FounderAvatar
              name={profile.name}
              initials={profile.initials}
              index={SCAN_PROFILES.findIndex((item) => item.slug === profile.slug)}
              size="lg"
            />
          )}
          <div>
            <Eyebrow>{profile.designation}</Eyebrow>
            <h1 className="type-display mt-4 text-tone-fg">{profile.name}</h1>
            <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">{profile.summary}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-btn ds-btn--primary"
              >
                LinkedIn
                <ArrowUpRight aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <Button variant="secondary" to="/contact" arrow={false}>
                Contact Admark
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section id="about" label="About" tone="tint" pad="roomy" cta={false}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          <div className="max-w-2xl">
            <Eyebrow>At Admark Digitals</Eyebrow>
            <div className="mt-5 space-y-5">
              {profile.bio.map((paragraph) => (
                <p key={paragraph} className="type-body-lg text-tone-muted">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div>
              <h2 className="type-h3 text-tone-fg">Areas of responsibility</h2>
              <ul className="mt-4 space-y-3">
                {profile.areas.map((area) => (
                  <li key={area} className="type-body flex items-start gap-3 text-tone-fg">
                    <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-accent" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="type-h3 text-tone-fg">Background</h2>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="type-caption text-tone-muted">Education</dt>
                  <dd className="type-body mt-1 text-tone-fg">{profile.education}</dd>
                </div>
                {profile.experience ? (
                  <div>
                    <dt className="type-caption text-tone-muted">Experience</dt>
                    <dd className="type-body mt-1 text-tone-fg">{profile.experience}</dd>
                  </div>
                ) : null}
              </dl>
              {profile.experience ? (
                <p className="type-caption mt-4 text-tone-muted">Experience figures are approximate.</p>
              ) : null}
            </div>
          </div>
        </div>
      </Section>

      {profile.publications.length > 0 ? (
        <Section id="research" label="Research" tone="light" pad="regular" cta={false}>
          <Eyebrow>Published research</Eyebrow>
          <ul className="mt-6 grid gap-6">
            {profile.publications.map((publication) => (
              <li
                key={publication.url}
                className="rounded-card border border-tone-line bg-white p-6 sm:p-7"
              >
                <p className="type-caption text-tone-muted">
                  {publication.publisher} · {publication.date ?? publication.year}
                </p>
                <h2 className="type-h3 mt-2 text-tone-fg">{publication.title}</h2>
                <p className="type-body mt-3 text-tone-muted">{publication.venue}</p>
                <p className="type-caption mt-3 text-tone-muted">Listed author: {profile.name}</p>
                <a
                  href={publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg hover:underline"
                >
                  Read the publication
                  <ArrowUpRight className="size-4" aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <Section id="back" label="Founders" tone="light" pad="compact" cta={false}>
        <Link
          to="/scan"
          className="type-caption inline-flex min-h-11 items-center gap-1.5 font-medium text-tone-fg hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to all founders
        </Link>
      </Section>
    </PageShell>
  );
}
