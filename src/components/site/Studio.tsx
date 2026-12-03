import { MapPin } from "lucide-react";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_AEO_LEAD, PREVIEW_KPIS } from "@/data/preview-landing";

const ABOUT_STEPS = [
  { title: "Better Operations", line: "Automate repetitive work and save time." },
  { title: "Higher Margins", line: "Reduce waste. Improve profitability." },
  { title: "Right Technology", line: "Build what the business actually needs." },
] as const;

/**
 * The stats band shows four figures. "Apps" (4) is left out on purpose: it is a weak number
 * next to the others. To bring it back, delete this filter. The figure itself still lives in
 * PREVIEW_KPIS (src/data/preview-landing.ts), so nothing else needs to change.
 */
const BAND_STATS = PREVIEW_KPIS.filter((item) => item.label !== "Apps");

/** "56+" becomes the numeral and its plus sign, so the plus can take the accent colour. */
function splitPlus(value: string) {
  return value.endsWith("+") ? { digits: value.slice(0, -1), plus: "+" } : { digits: value, plus: "" };
}

export function Studio() {
  return (
    <Section label="About the studio" tone="dark" pad="compact" cta={false}>
      <Eyebrow>About</Eyebrow>
      <Heading
        size="display"
        as="h2"
        text="We don’t build software for the sake of it."
        accent="the sake of it."
        className="mt-2.5 max-w-4xl"
      />

      <div className="mt-5 grid items-start gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col items-start">
          <p className="type-body-lg max-w-[60ch] text-tone-muted">{PREVIEW_AEO_LEAD}</p>
          <p className="type-caption mt-3 inline-flex items-center gap-2 text-tone-fg">
            <MapPin className="size-4 text-tone-accent" aria-hidden />
            Based in Mysuru
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button to="/about">About AdMark</Button>
            <a
              href="#approach"
              className="type-body inline-flex min-h-11 items-center text-tone-fg underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              Our Approach
            </a>
          </div>
        </div>

        {/* Fixed-width number column: every title and line starts on the same left edge. */}
        <ol id="approach" aria-label="Our approach" className="border-b border-tone-line">
          {ABOUT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-2 border-t border-tone-line py-3 sm:grid-cols-[4rem_minmax(0,1fr)]"
            >
              <span className="type-h3 text-tone-accent tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-display text-xl font-medium tracking-tight text-tone-fg">{step.title}</p>
                <p className="type-body mt-0.5 text-tone-muted">{step.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* One treatment for every figure: white numeral, red plus. All numerals share one size,
          taken from the band width (cqw) so they are as large as fits: 2x2 on phones, 4 across on desktop. */}
      <dl id="figures" className="@container mt-6 grid grid-cols-2 lg:grid-cols-4">
        {BAND_STATS.map((item) => {
          const { digits, plus } = splitPlus(item.value);
          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col border-t border-tone-line py-3.5 max-lg:even:border-l max-lg:even:pl-5 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dd className="order-1 font-display text-[clamp(2.5rem,18cqw,4.25rem)] lg:text-[clamp(2.5rem,6.2cqw,4.25rem)] leading-[0.95] font-bold tracking-[-0.05em] text-tone-fg tabular-nums">
                {digits}
                {plus ? <span className="text-tone-accent">{plus}</span> : null}
              </dd>
              <dt className="type-body order-2 mt-1 text-tone-muted">{item.label}</dt>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
