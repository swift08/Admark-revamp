import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_PAPERS } from "@/data/preview-landing";

/** "IEEE Xplore and IJERT", built from the papers themselves so the line cannot drift from the list. */
function venueList(): string {
  const venues = [...new Set(PREVIEW_PAPERS.map((paper) => paper.source))];
  return venues.length > 1
    ? `${venues.slice(0, -1).join(", ")} and ${venues[venues.length - 1]}`
    : (venues[0] ?? "");
}

/** Credibility support, not a headline act: a compact editorial list of published papers. */
export function ResearchList() {
  if (PREVIEW_PAPERS.length === 0) return null;

  return (
    // No Start a Project here: this is supporting proof, and "All research" is its own path.
    // Tint, so it does not sit white-on-white against the FAQ right after it.
    <Section id="research" label="Research" tone="tint" pad="compact" cta={false}>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div>
          <Eyebrow className="max-sm:hidden">Research</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Research by our founders"
            accent="our founders"
            className="sm:mt-3"
          />
          <p className="type-body mt-2 text-tone-muted max-sm:hidden">Published in {venueList()}</p>
        </div>
        <Link
          to="/research"
          className="type-body group inline-flex min-h-11 w-fit items-center gap-1.5 text-tone-fg underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
        >
          All research
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        </Link>
      </div>

      <ol className="mt-3 border-b border-tone-line sm:mt-6">
        {PREVIEW_PAPERS.map((paper, index) => (
          <li key={paper.href} className="border-t border-tone-line">
            <a
              href={paper.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-baseline gap-x-3 py-3 focus-visible sm:py-4:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-outline)] lg:grid-cols-[3rem_minmax(0,1.7fr)_minmax(0,0.8fr)_8rem_1.5rem] lg:gap-x-5"
            >
              <span className="type-caption text-tone-muted tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0">
                <span className="block font-display text-lg leading-snug font-medium tracking-tight text-tone-fg decoration-black/40 underline-offset-4 group-hover:underline">
                  {paper.title}
                </span>
                {/* Phone: author and venue sit under the title. Desktop: they get their own columns. */}
                <span className="type-caption mt-1 block text-tone-muted max-sm:hidden lg:hidden">
                  {paper.authors} · {paper.source}
                </span>
              </span>

              <span className="type-body hidden text-tone-muted lg:block">{paper.authors}</span>
              <span className="type-body hidden text-tone-fg lg:block">{paper.source}</span>

              <ArrowUpRight
                className="size-5 shrink-0 self-center text-tone-fg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none lg:justify-self-end"
                aria-hidden
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ol>
    </Section>
  );
}
