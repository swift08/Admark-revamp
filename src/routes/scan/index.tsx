import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { Eyebrow, Heading, Section } from "@/components/system";
import { SCAN_PROFILES } from "@/data/scan-profiles";

const TITLE = "Meet the Team | AdMark Digitals & REXU";
const DESCRIPTION =
  "Connect with the AdMark Digitals leadership team — Tejasvi Jois, Harshith V Malipatil, Revanth Kumar S, and Prajwal BP.";
const URL = "https://www.admarkdigitals.com/scan";

export const Route = createFileRoute("/scan/")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: ScanIndexPage,
});

function ScanIndexPage() {
  return (
    <PageShell>
      <Section id="team-hero" label="Meet the team" tone="light" pad="roomy" cta={false}>
        <Eyebrow>Team</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Meet the team behind AdMark."
          accent="the team"
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">
          Select a profile to connect with the leadership team of AdMark Digitals and REXU.
        </p>
      </Section>

      <Section id="team-profiles" label="Team profiles" tone="tint" pad="roomy" cta={false}>
        <ul className="grid gap-6 sm:grid-cols-2">
          {SCAN_PROFILES.map((person) => (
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
                    className="h-80 w-full object-cover object-top"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="font-display flex h-80 items-center justify-center bg-black/5 text-5xl font-bold text-tone-muted"
                  >
                    {person.initials}
                  </div>
                )}
                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h2 className="type-h3 text-tone-fg">{person.name}</h2>
                    <p className="type-caption mt-1 text-tone-muted">{person.role}</p>
                    <p className="type-body mt-3 max-w-md text-tone-muted">{person.description}</p>
                  </div>
                  <span className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg group-hover:underline">
                    Connect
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
