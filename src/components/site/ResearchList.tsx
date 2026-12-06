import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getPublishedPublications } from "@/cms/public";

/** "IEEE Xplore and IJERT", built from the papers so the line cannot drift from the list. */
function venueList(sources: string[]): string {
  const venues = [...new Set(sources)];
  return venues.length > 1
    ? `${venues.slice(0, -1).join(", ")} and ${venues[venues.length - 1]}`
    : (venues[0] ?? "");
}

/** Homepage teaser only: one line of proof + path to /research. Full paper list lives there. */
export function ResearchList() {
  useCmsSnapshot();
  const papers = getPublishedPublications();
  if (papers.length === 0) return null;

  return (
    <Section id="research" label="Research" tone="tint" pad="compact" cta={false}>
      <p className="type-body-lg max-w-3xl text-tone-fg">
        Research by our founders, published in {venueList(papers.map((paper) => paper.source))}.{" "}
        <Link
          to="/research"
          className="group inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg underline decoration-black/30 underline-offset-4 transition-colors hover:decoration-black"
        >
          All research
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden
          />
        </Link>
      </p>
    </Section>
  );
}
