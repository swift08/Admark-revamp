import { MapPin } from "lucide-react";
import { useRef } from "react";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_AEO_LEAD, PREVIEW_KPIS } from "@/data/preview-landing";
import { useAutoScroll } from "@/lib/auto-scroll";

/** Phone version of PREVIEW_AEO_LEAD: same facts, one short sentence. */
const AEO_LEAD_SHORT =
  "Admark Digitals is a business technology consultancy. We fix operational problems with ERP, CRM, billing, websites, apps and WhatsApp automation.";

const ABOUT_STEPS = [
  { title: "Better Operations", line: "Automate repetitive work and save time." },
  { title: "Higher Margins", line: "Reduce waste. Improve profitability." },
  { title: "Right Technology", line: "Build what the business actually needs." },
] as const;

/**
 * "Apps" (4) is left out of the band on purpose: it is a weak number next to the others.
 * To bring it back, delete the filter below. The figure still lives in PREVIEW_KPIS
 * (src/data/preview-landing.ts), so nothing else needs to change.
 */
const BAND_STATS = PREVIEW_KPIS.filter((item) => item.label !== "Apps");

/** "56+" becomes the numeral and its plus sign, so the plus can take the accent colour. */
function splitPlus(value: string) {
  return value.endsWith("+")
    ? { digits: value.slice(0, -1), plus: "+" }
    : { digits: value, plus: "" };
}

export function Studio() {
  const approachRef = useRef<HTMLOListElement>(null);
  useAutoScroll(approachRef);
  return (
    <Section label="About the studio" tone="dark" pad="compact" cta={false}>
      <Eyebrow className="max-sm:hidden">About</Eyebrow>
      <Heading
        size="display"
        as="h2"
        text="We don’t build software for the sake of it."
        accent="the sake of it."
        className="max-w-4xl max-sm:text-[2rem] sm:mt-2.5"
      />

      <div className="mt-3 grid items-start gap-5 sm:mt-5 sm:gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col items-start">
          <p className="type-body-lg max-w-[60ch] text-tone-muted">
            <span className="sm:hidden">{AEO_LEAD_SHORT}</span>
            <span className="max-sm:hidden">{PREVIEW_AEO_LEAD}</span>
          </p>
          <p className="type-caption mt-2 inline-flex sm:mt-3 flex-wrap items-center gap-x-2 gap-y-1 text-tone-fg">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-tone-accent" aria-hidden />
              Based in Mysuru
            </span>
            <span aria-hidden>·</span>
            <span>Founded 2024</span>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 sm:mt-5 sm:gap-y-2">
            <Button to="/about">About Admark</Button>
            <a
              href="#approach"
              className="type-body inline-flex min-h-11 items-center text-tone-fg underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
            >
              Our Approach
            </a>
          </div>
        </div>

        {/* Fixed-width number column: every title and line starts on the same left edge. */}
        <ol
          ref={approachRef}
          id="approach"
          aria-label="Our approach"
          className="-mr-[var(--ds-pad-x)] flex gap-3 overflow-x-auto pr-[var(--ds-pad-x)] [scrollbar-width:none] sm:mr-0 sm:block sm:overflow-visible sm:border-b sm:border-tone-line sm:pr-0 sm:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {ABOUT_STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex w-[68%] shrink-0 flex-col gap-0.5 rounded-2xl border border-tone-line p-3 sm:grid sm:w-auto sm:grid-cols-[4rem_minmax(0,1fr)] sm:items-baseline sm:gap-x-2 sm:gap-y-0 sm:rounded-none sm:border-0 sm:border-t sm:p-0 sm:py-3"
            >
              <span className="type-h3 text-tone-accent tabular-nums max-sm:text-lg">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-display text-lg font-medium tracking-tight text-tone-fg sm:text-xl">
                  {step.title}
                </p>
                <p className="type-caption mt-0.5 text-tone-muted sm:type-body">{step.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* One treatment for every figure: white numeral, red plus. All numerals share one size,
          taken from the band width (cqw) so they are as large as fits: 2x2 on phones, 4 across on desktop. */}
      <dl
        id="figures"
        className="@container mt-4 grid grid-cols-4 sm:mt-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {BAND_STATS.map((item) => {
          const { digits, plus } = splitPlus(item.value);
          return (
            <div
              key={item.label}
              className="flex min-w-0 flex-col border-t border-tone-line py-3.5 max-sm:border-l max-sm:py-2.5 max-sm:pl-3 max-sm:first:border-l-0 max-sm:first:pl-0 sm:max-lg:even:border-l sm:max-lg:even:pl-5 lg:border-l lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dd className="order-1 font-display text-[clamp(2.5rem,18cqw,4.25rem)] max-sm:text-[clamp(1.5rem,9cqw,2.25rem)] lg:text-[clamp(2.5rem,6.2cqw,4.25rem)] leading-[0.95] font-bold tracking-[-0.05em] text-tone-fg tabular-nums">
                {digits}
                {plus ? <span className="text-tone-accent">{plus}</span> : null}
              </dd>
              <dt className="type-caption order-2 mt-1 text-tone-muted sm:type-body">
                {item.label}
              </dt>
            </div>
          );
        })}
      </dl>
    </Section>
  );
}
