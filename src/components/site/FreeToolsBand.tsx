import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_TOOLS, PREVIEW_TOOLS_URL } from "@/data/preview-landing";

/** A slim, one-row band: heading and one line on the left, the live tool as a compact card on the right. */
export function FreeToolsBand() {
  const live = PREVIEW_TOOLS.find((tool) => !tool.soon);

  return (
    // No Get a Quote here on purpose: the band is a single row and its own link is "Open the tool".
    <Section id="tools" label="Free tools" tone="red" pad="compact" cta={false}>
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <Eyebrow>Free tools</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Free tools for small businesses"
            accent="small businesses"
            className="mt-3 max-w-xl"
          />
          <p className="type-body mt-3 max-w-md text-tone-muted">
            Simple tools to save time and run your business smoothly. More launching soon.
          </p>
          <Link
            to="/products"
            hash="tools"
            className="type-body mt-2 inline-flex min-h-11 items-center gap-1 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            See products &amp; tools
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>

        {live ? (
          <div
            data-tone="light"
            className="flex flex-col gap-4 rounded-2xl bg-white p-5 text-tone-fg sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full bg-[#e11d48] px-2.5 py-0.5 text-sm font-medium text-white">
                Available
              </span>
              <p className="mt-2 font-display text-xl font-medium tracking-tight text-tone-fg">{live.name}</p>
              <p className="type-body mt-1 text-tone-muted">{live.line}</p>
            </div>
            <Button variant="secondary" href={PREVIEW_TOOLS_URL} arrow className="self-start sm:shrink-0 sm:self-center">
              Open the tool
            </Button>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
