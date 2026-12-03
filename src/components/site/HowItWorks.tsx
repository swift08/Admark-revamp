import type { CSSProperties } from "react";
import { Button, Eyebrow, GetQuoteButton, Heading } from "@/components/system";
import { INSTAGRAM_ITEMS, type InstagramItem } from "@/data/instagram";
import { PREVIEW_INSTAGRAM } from "@/data/preview-landing";

/* -----------------------------------------------------------------------------------------
 * Edit all copy for this section here.
 * TODO(timelines/pricing): add any real duration or commitment in `timeframe` / `note`
 * once decided. Leave undefined while undecided; nothing renders for empty fields.
 * ----------------------------------------------------------------------------------------- */

type Step = {
  title: string;
  /** TODO(timeline): e.g. "Day 1" — leave undefined until verified. */
  timeframe?: string;
};

const COPY = {
  eyebrow: "How it works",
  heading: "How we work with you, in four steps.",
  accent: "four steps.",
  intro: "Not sure what happens after you get in touch? This is the path from first message to launch.",
  /** TODO(guarantee/note): optional footnote below the steps. Leave undefined until decided. */
  note: undefined as string | undefined,
};

const STEPS: readonly Step[] = [
  { title: "Tell us what you need" },
  { title: "We plan it together" },
  { title: "We build it" },
  { title: "We launch and support" },
];

/** Show the first five Instagram items: one row on desktop, a sideways snap row on smaller screens. */
const MAX_INSTAGRAM_ITEMS = 5;

/* ----------------------------------------------------------------------------------------- */

const SHEET =
  "type-body min-w-0 overflow-hidden rounded-sheet bg-tone-bg px-[var(--ds-pad-x)] py-[clamp(1.75rem,3.5svh,2.75rem)] text-tone-fg";

export function HowItWorks() {
  const instaItems = INSTAGRAM_ITEMS.slice(0, MAX_INSTAGRAM_ITEMS);

  return (
    <div className="px-[var(--ds-gutter)] pt-[var(--ds-gutter)]">
      <div className="mx-auto grid w-full max-w-sheet grid-cols-1 gap-[var(--ds-gutter)]">
        {/* How it works: heading and Get a Quote on one row, the four steps in one row below. */}
        <section id="how-it-works" aria-label="How it works" data-tone="dark" className={SHEET}>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <Eyebrow>{COPY.eyebrow}</Eyebrow>
              <Heading
                size="h1"
                as="h2"
                text={COPY.heading}
                accent={COPY.accent}
                className="mt-2.5 max-w-[24ch] text-[clamp(2.25rem,3vw,3.35rem)] leading-[1.04] lg:max-w-none"
              />
              <p className="type-body-lg mt-2 max-w-2xl text-tone-muted">{COPY.intro}</p>
            </div>
            <div className="flex shrink-0">
              <GetQuoteButton />
            </div>
          </div>

          <ol className="mt-7 grid grid-cols-1 gap-x-7 gap-y-0 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-col border-t border-tone-line py-4 lg:pb-0">
                <span
                  className="font-display text-2xl font-bold tracking-tight text-tone-accent tabular-nums"
                  aria-hidden
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1 font-display text-[clamp(1.25rem,1.6vw,1.6rem)] leading-snug font-medium tracking-tight text-tone-fg">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                {step.timeframe ? <p className="type-caption mt-1 text-tone-fg">{step.timeframe}</p> : null}
              </li>
            ))}
          </ol>

          {COPY.note ? <p className="type-body mt-4 text-tone-muted">{COPY.note}</p> : null}
        </section>

        {/* Instagram: title and Follow on one row, all five tiles in one row below. */}
        <section id="instagram" aria-label="Latest from Instagram" data-tone="tint" className={SHEET}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Instagram</Eyebrow>
              <h2 className="type-h2 mt-2.5 min-w-0 text-[clamp(1.75rem,2.4vw,2.6rem)] leading-[1.08] text-tone-fg">
                Latest from <span className="inline-block text-tone-accent">@admarkdigitals</span>
              </h2>
            </div>
            <Button href={PREVIEW_INSTAGRAM} className="shrink-0 self-start sm:self-auto">
              Follow
            </Button>
          </div>

          {instaItems.length > 0 ? (
            <ul className="mt-6 -mr-[var(--ds-pad-x)] flex snap-x snap-mandatory items-start gap-2.5 overflow-x-auto pr-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mr-0 lg:overflow-visible lg:pr-0 lg:pb-0">
              {instaItems.map((item) => {
                const ratio = (item.width ?? 4) / (item.height ?? 5);
                return (
                  <li
                    key={item.imageSrc}
                    // On desktop each tile grows in proportion to its own shape, so every tile ends up the same height.
                    style={{ "--tile-ratio": ratio } as CSSProperties}
                    className={
                      item.type === "reel"
                        ? "w-[42%] shrink-0 snap-start sm:w-[26%] lg:w-auto lg:min-w-0 lg:[flex:var(--tile-ratio)_1_0%]"
                        : "w-[62%] shrink-0 snap-start sm:w-[36%] lg:w-auto lg:min-w-0 lg:[flex:var(--tile-ratio)_1_0%]"
                    }
                  >
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open on Instagram: ${item.alt}`}
                      style={{ aspectRatio: `${item.width ?? 4} / ${item.height ?? 5}` }}
                      className="ds-lift group relative block w-full overflow-hidden rounded-2xl bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ds-outline)]"
                    >
                      <img
                        src={item.imageSrc}
                        alt={item.alt}
                        width={item.width ?? 400}
                        height={item.height ?? 500}
                        loading="lazy"
                        decoding="async"
                        style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
                        className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          ) : null}
        </section>
      </div>
    </div>
  );
}
