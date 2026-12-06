import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_TOOLS, PREVIEW_TOOLS_URL } from "@/data/preview-landing";

/** A slim, one-row band: heading and one line on the left, the live tool as a compact card on the right. */
export function FreeToolsBand() {
  const live = PREVIEW_TOOLS.find((tool) => !tool.soon);

  return (
    // No Start a Project here on purpose: the band is a single row and its own link is "Open the tool".
    <Section id="tools" label="Free tools" tone="red" pad="compact" cta={false}>
      {/* Phones: one white card holding the heading, the tool and both links. */}
      <div data-tone="light" className="rounded-2xl bg-white p-4 text-tone-fg sm:hidden">
        <Heading
          size="h2"
          as="h2"
          text="Free tools for small businesses"
          accent="small businesses"
          className="max-w-xl text-[min(5.6vw,1.6rem)] whitespace-nowrap"
        />
        {live ? (
          <div className="mt-3 flex items-center justify-between gap-3 border-t border-tone-line pt-3">
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full bg-brand-red px-2.5 py-0.5 text-sm font-medium text-white">
                Available
              </span>
              <p className="mt-2 font-display text-xl font-medium tracking-tight text-tone-fg">
                {live.name}
              </p>
            </div>
            <Button variant="secondary" href={PREVIEW_TOOLS_URL} arrow className="shrink-0">
              Open the tool
            </Button>
          </div>
        ) : null}
        <Link
          to="/tools"
          className="type-body mt-1 inline-flex min-h-11 items-center gap-1 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          See all free tools
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="grid items-center gap-3 max-sm:hidden sm:gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
        <div>
          <Eyebrow className="max-sm:hidden">Free tools</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Free tools for small businesses"
            accent="small businesses"
            className="max-w-xl max-sm:text-[min(5.6vw,1.6rem)] max-sm:whitespace-nowrap sm:mt-3"
          />
          <p className="type-body mt-3 max-w-md text-tone-muted max-sm:hidden">
            Simple tools to save time and run your business smoothly. More launching soon.
          </p>
          <Link
            to="/tools"
            className="type-body inline-flex min-h-11 items-center gap-1 font-medium max-sm:mt-0 sm:mt-2 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            See all free tools
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>

        {live ? (
          <div
            data-tone="light"
            className="flex flex-col gap-3 rounded-2xl bg-white p-4 text-tone-fg sm:gap-4 sm:p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center rounded-full bg-brand-red px-2.5 py-0.5 text-sm font-medium text-white">
                Available
              </span>
              <p className="mt-2 font-display text-xl font-medium tracking-tight text-tone-fg">
                {live.name}
              </p>
              <p className="type-body mt-1 text-tone-muted max-sm:hidden">{live.line}</p>
            </div>
            <Button
              variant="secondary"
              href={PREVIEW_TOOLS_URL}
              arrow
              className="self-start sm:shrink-0 sm:self-center"
            >
              Open the tool
            </Button>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
