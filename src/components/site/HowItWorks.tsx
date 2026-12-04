import { Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Button, Eyebrow, GetQuoteButton, Heading } from "@/components/system";
import { INSTAGRAM_ITEMS, type InstagramItem } from "@/data/instagram";
import { PREVIEW_INSTAGRAM } from "@/data/preview-landing";
import { useAutoScroll } from "@/lib/auto-scroll";

/* -----------------------------------------------------------------------------------------
 * Edit all copy for this section here. Timeframes and "who does it" come from the owner (Q67 to Q69).
 * ----------------------------------------------------------------------------------------- */

type Step = {
  title: string;
  /** Short duration or commitment shown under the title. */
  timeframe?: string;
  /** What happens in this step. */
  body: string;
  /** Who does this step. */
  who: string;
};

const COPY = {
  eyebrow: "How we work",
  heading: "Four steps, from first call to launch.",
  accent: "launch.",
  intro:
    "Not sure what happens after you get in touch? This is the path from first message to launch.",
  /** Shown below the steps. Q94: only the initial consultation is free. Audits and build work are not. */
  note: "The initial consultation is free.",
};

const STEPS: readonly Step[] = [
  {
    title: "Tell us what you need",
    timeframe: "About one week",
    body: "You tell us your requirement. We sit with your team for almost a week, and within that week we reach a clear view of how we can start the project and where we can reduce cost and improve your operations.",
    who: "The founders analyse the problem and come back to you with a solution.",
  },
  {
    title: "We plan it together",
    timeframe: "About two weeks",
    body: "If the project goes ahead, we plan it together. Planning takes around two weeks.",
    who: "The founders and the developers plan the project.",
  },
  {
    title: "We build it",
    timeframe: "Varies by project",
    body: "We build the solution. Build time depends on the project, so we don't give a fixed duration.",
    who: "The developers build it. A project manager stays in sync with you until the project is over.",
  },
  {
    title: "We launch and support",
    timeframe: "Two months after every project",
    body: "We launch the project and stay with you through its first months live.",
    who: "The team stays in sync with you for at least two months after deployment.",
  },
];

/** Show the first five Instagram items: one row on desktop, a sideways snap row on smaller screens. */
const MAX_INSTAGRAM_ITEMS = 5;

/* ----------------------------------------------------------------------------------------- */

const SHEET =
  "type-body min-w-0 overflow-hidden rounded-sheet bg-tone-bg px-[var(--ds-pad-x)] py-[clamp(1.75rem,3.5svh,2.75rem)] text-tone-fg";

export function HowItWorks() {
  const instaItems = INSTAGRAM_ITEMS.slice(0, MAX_INSTAGRAM_ITEMS);
  const instaRef = useRef<HTMLUListElement>(null);
  useAutoScroll(instaRef);

  // Phones show the four step titles only; a tap opens the detail in a pop-up.
  const [openStep, setOpenStep] = useState<number | null>(null);
  const stepDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = stepDialog.current;
    if (openStep !== null && dialog && !dialog.open) dialog.showModal();
  }, [openStep]);
  const step = openStep === null ? null : STEPS[openStep];

  return (
    <div className="px-[var(--ds-gutter)] pt-[var(--ds-gutter)]">
      <div className="mx-auto grid w-full max-w-sheet grid-cols-1 gap-[var(--ds-gutter)]">
        {/* How it works: heading and Start a Project on one row, the four steps in one row below. */}
        <section id="how-it-works" aria-label="How it works" data-tone="dark" className={SHEET}>
          <div className="flex flex-col gap-5 max-sm:gap-0 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0">
              <Eyebrow className="max-sm:hidden">{COPY.eyebrow}</Eyebrow>
              <Heading
                size="h1"
                as="h2"
                text={COPY.heading}
                accent={COPY.accent}
                className="mt-2 max-w-[24ch] text-[clamp(1.875rem,3vw,3.35rem)] leading-[1.04] lg:max-w-none"
              />
              <p className="type-body-lg mt-2 max-w-2xl text-tone-muted max-sm:hidden">
                {COPY.intro}
              </p>
            </div>
            <div className="flex shrink-0 max-sm:hidden">
              <GetQuoteButton />
            </div>
          </div>

          {/* Phones: titles only. A tap opens the detail in a pop-up. */}
          <ol className="mt-4 border-b border-tone-line sm:hidden">
            {STEPS.map((item, index) => (
              <li key={item.title} className="border-t border-tone-line">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setOpenStep(index)}
                  className="flex min-h-14 w-full items-center gap-3 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <span
                    className="font-display text-lg font-bold tracking-tight text-tone-accent tabular-nums"
                    aria-hidden
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 font-display text-lg leading-snug font-medium tracking-tight text-tone-fg">
                    <span className="sr-only">Step {index + 1}: </span>
                    {item.title}
                  </span>
                  <Plus className="size-5 shrink-0 text-tone-muted" aria-hidden />
                </button>
              </li>
            ))}
          </ol>

          {/* From 640px: the 2-column and 4-column grids with the full detail. */}
          <ol className="mt-7 hidden gap-x-7 gap-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-4">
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
                {step.timeframe ? (
                  <p className="type-caption mt-1 text-tone-accent">{step.timeframe}</p>
                ) : null}
                <p className="type-body mt-3 text-tone-muted">{step.body}</p>
                <p className="type-caption mt-3 text-tone-fg">
                  <span className="text-tone-muted">Who: </span>
                  {step.who}
                </p>
              </li>
            ))}
          </ol>

          {COPY.note ? (
            <p className="type-caption mt-3 text-tone-muted sm:mt-4 sm:text-base">{COPY.note}</p>
          ) : null}

          {step ? (
            <dialog
              ref={stepDialog}
              data-tone="light"
              aria-labelledby="how-step-title"
              onClose={() => setOpenStep(null)}
              onClick={(event) => {
                // A click on the dimmed backdrop lands on the dialog element itself.
                if (event.target === event.currentTarget) event.currentTarget.close();
              }}
              className="m-auto w-[min(92vw,26rem)] rounded-card bg-tone-bg p-5 text-tone-fg shadow-2xl backdrop:bg-black/60"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-display text-sm font-bold text-tone-accent tabular-nums">
                  Step {(openStep ?? 0) + 1} of {STEPS.length}
                </p>
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => stepDialog.current?.close()}
                  className="-mt-1.5 -mr-1.5 grid size-11 shrink-0 place-items-center rounded-full text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <h3
                id="how-step-title"
                className="font-display text-2xl leading-tight font-medium tracking-tight"
              >
                {step.title}
              </h3>
              {step.timeframe ? (
                <p className="type-caption mt-1 font-medium text-tone-accent">{step.timeframe}</p>
              ) : null}
              <p className="type-body mt-3 text-tone-muted">{step.body}</p>
              <p className="type-body mt-3 text-tone-fg">
                <span className="text-tone-muted">Who: </span>
                {step.who}
              </p>
            </dialog>
          ) : null}
        </section>

        {/* Instagram: title and Follow on one row, all five tiles in one row below. */}
        <section
          id="instagram"
          aria-label="Latest from Instagram"
          data-tone="tint"
          className={SHEET}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between max-sm:gap-3">
            <div>
              <Eyebrow className="max-sm:hidden">Instagram</Eyebrow>
              <h2 className="type-h2 mt-2.5 min-w-0 text-[clamp(1.75rem,2.4vw,2.6rem)] leading-[1.08] text-tone-fg">
                Latest from <span className="inline-block text-tone-accent">Instagram</span>
              </h2>
            </div>
            <Button href={PREVIEW_INSTAGRAM} className="shrink-0 self-start sm:self-auto">
              Follow us
            </Button>
          </div>

          {instaItems.length > 0 ? (
            <ul
              ref={instaRef}
              className="mt-4 -mr-[var(--ds-pad-x)] flex items-start gap-2.5 overflow-x-auto pr-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mr-0 lg:overflow-visible lg:pr-0 lg:pb-0"
            >
              {instaItems.map((item) => {
                const ratio = (item.width ?? 4) / (item.height ?? 5);
                return (
                  <li
                    key={item.imageSrc}
                    // On desktop each tile grows in proportion to its own shape, so every tile ends up the same height.
                    style={{ "--tile-ratio": ratio } as CSSProperties}
                    className={
                      item.type === "reel"
                        ? "w-[42%] shrink-0 sm:w-[26%] lg:w-auto lg:min-w-0 lg:[flex:var(--tile-ratio)_1_0%]"
                        : "w-[62%] shrink-0 sm:w-[36%] lg:w-auto lg:min-w-0 lg:[flex:var(--tile-ratio)_1_0%]"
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
                        style={
                          item.objectPosition ? { objectPosition: item.objectPosition } : undefined
                        }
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
