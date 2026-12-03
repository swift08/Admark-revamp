import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_AEO_LEAD, PREVIEW_KPIS } from "@/data/preview-landing";
import { SCAN_PROFILES } from "@/data/scan-profiles";

const TITLE = "About | AdMark Digitals";
const DESCRIPTION =
  "Meet the four founders of AdMark Digitals in Mysuru — building ERP, CRM, billing software, websites, apps, and automation for real businesses.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/about" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <Section id="about-hero" label="About AdMark Digitals" tone="light" pad="roomy" cta={false}>
        <Eyebrow>About</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="We don’t build software for the sake of it."
          accent="the sake of it."
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">{PREVIEW_AEO_LEAD}</p>
        <p className="type-caption mt-4 inline-flex items-center gap-2 text-tone-fg">
          <MapPin className="size-4 text-tone-accent" aria-hidden />
          Based in Mysuru · Working across India
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-tone-line pt-8 sm:grid-cols-3 lg:grid-cols-5">
          {PREVIEW_KPIS.map((kpi) => (
            <div key={kpi.label}>
              <dt className="type-caption text-tone-muted">{kpi.label}</dt>
              <dd className="font-display mt-1 text-3xl font-bold tracking-tight text-tone-fg tabular-nums sm:text-4xl">
                {kpi.value}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="founders" label="Meet the founders" tone="tint" pad="roomy" cta={false}>
        <Eyebrow>Leadership</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Meet the founders."
          accent="founders."
          className="mt-3"
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {SCAN_PROFILES.map((person) => (
            <article
              key={person.slug}
              className="flex flex-col overflow-hidden rounded-card border border-tone-line bg-white"
            >
              {person.image ? (
                <img
                  src={person.image}
                  alt={person.name}
                  width={800}
                  height={640}
                  loading="lazy"
                  decoding="async"
                  className="h-80 w-full object-cover object-top"
                />
              ) : null}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="type-h3 text-tone-fg">{person.name}</h3>
                  <p className="type-caption mt-1 text-tone-muted">{person.role}</p>
                  <p className="type-body mt-3 max-w-md text-tone-muted">{person.description}</p>
                </div>
                <Link
                  to="/scan/$slug"
                  params={{ slug: person.slug }}
                  className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg hover:underline"
                >
                  Connect
                  <ArrowUpRight className="size-4" aria-hidden />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <Button variant="secondary" to="/scan">
            See the full team
          </Button>
        </div>
      </Section>

      <Section id="about-cta" label="Work with us" tone="red" pad="regular" cta={false}>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Start a conversation</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Ready to replace manual work with clean software?"
              accent="clean software?"
              className="mt-3 max-w-2xl"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={CONTACT_HREF}>Get a Quote</Button>
            <Button variant="secondary" to="/careers">
              View careers
            </Button>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
