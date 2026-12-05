import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/system";
import { PREVIEW_PAPERS } from "@/data/preview-landing";

/** "IEEE Xplore and IJERT", built from the papers so the line cannot drift from the list. */
function venueList(): string {
  const venues = [...new Set(PREVIEW_PAPERS.map((paper) => paper.source))];
  return venues.length > 1
    ? `${venues.slice(0, -1).join(", ")} and ${venues[venues.length - 1]}`
    : (venues[0] ?? "");
}

/** Homepage teaser only: one line of proof + path to /research. Full paper list lives there. */
export function ResearchList() {
  if (PREVIEW_PAPERS.length === 0) return null;

  return (
    <Section id="research" label="Research" tone="tint" pad="compact" cta={false}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p className="type-body-lg max-w-2xl text-tone-fg">
          Research by our founders, published in {venueList()}.
        </p>
        <Link
          to="/research"
          className="type-body group inline-flex min-h-11 w-fit shrink-0 items-center gap-1.5 font-medium text-tone-fg underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
        >
          All research
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        </Link>
      </div>
    </Section>
  );
}
