import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_CASES } from "@/data/preview-landing";
import { useMotionAllowed } from "@/lib/motion";
import { cn } from "@/lib/utils";

type CaseStat = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
};

type CaseSlide = {
  id: string;
  name: string;
  stats: readonly [CaseStat, CaseStat];
  problem: string;
  built: string;
  result: string;
  /** Set true while placeholder copy is in place so it is easy to spot and replace. */
  isDraft?: boolean;
};

const REAL_RADIOLOGY = PREVIEW_CASES[0];

/**
 * Three case studies rendered in the slider below.
 * Slide 1 uses the verified Trust & Hope Radiology figures.
 * TODO(case studies 2 & 3): Replace the dummy figures and copy for Safe Wheels Group
 * and Srivatsanka Events with verified client data when ready.
 */
const CASE_SLIDES: readonly CaseSlide[] = [
  {
    id: "trust-and-hope-radiology",
    name: REAL_RADIOLOGY.name,
    stats: [
      { to: 2, prefix: "₹", suffix: "L+", label: "saved every month" },
      { to: 80, suffix: "%", label: "less manual work" },
    ],
    problem: REAL_RADIOLOGY.problem,
    built: REAL_RADIOLOGY.built,
    result: REAL_RADIOLOGY.result,
  },
  {
    // TODO(dummy data): replace Safe Wheels Group figures and copy with real client metrics.
    id: "safe-wheels-group",
    name: "Safe Wheels Group",
    stats: [
      { to: 100, suffix: "%", label: "paperless daily logs" },
      { to: 15, suffix: " hrs", label: "saved every week" },
    ],
    problem: "Paper trip sheets, manual branch reconciliation, and slow end-of-day reporting.",
    built: "A custom fleet and branch operations system with mobile check-ins and live dashboards.",
    result: "Removed daily paper dependency and gave management real-time branch visibility.",
    isDraft: true,
  },
  {
    // TODO(dummy data): replace Srivatsanka Events figures and copy with real client metrics.
    id: "srivatsanka-events",
    name: "Srivatsanka Events",
    stats: [
      { to: 3, suffix: "x", label: "faster lead response" },
      { to: 0, suffix: "", label: "missed enquiries" },
    ],
    problem: "Enquiries scattered across WhatsApp chats and calls with no follow-up tracking.",
    built: "A custom CRM pipeline wired to WhatsApp automation and instant quote tracking.",
    result: "Every enquiry is captured, assigned, and followed up on time with zero lost leads.",
    isDraft: true,
  },
];

/** Count-up length. Long enough to read as motion, short enough not to make anyone wait. */
const COUNT_MS = 1400;

/**
 * Big number that counts up once, the first time it comes into view. It is the exact final value
 * before that, with no JavaScript, and under reduced motion; it always ends on the exact value.
 * The final value is always in the DOM so crawlers and assistive tech never see an intermediate number.
 * Under reduced motion nothing animates.
 */
function CountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const motionAllowed = useMotionAllowed();
  const ref = useRef<HTMLSpanElement>(null);
  const final = `${prefix}${to}${suffix}`;
  const [shown, setShown] = useState(final);

  useEffect(() => {
    const element = ref.current;
    if (!motionAllowed || to === 0 || !element || typeof IntersectionObserver === "undefined") {
      setShown(final);
      return;
    }
    const at = (value: number) => `${prefix}${value.toFixed(decimals)}${suffix}`;
    // The exact value stays on screen until the number is really in view: nothing that has not
    // been seen yet ever shows a half-counted figure (a screenshot, a print, a number off-screen).
    setShown(final);

    let frame = 0;
    let settle = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        setShown(at(0));
        // Safety net: if the tab is hidden mid-count the browser pauses animation frames, which
        // would leave a half-counted number on screen. This timer always lands on the exact value.
        settle = window.setTimeout(() => {
          cancelAnimationFrame(frame);
          setShown(final);
        }, COUNT_MS + 150);
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / COUNT_MS);
          if (t < 1) {
            setShown(at(to * (1 - (1 - t) ** 3)));
            frame = requestAnimationFrame(step);
          } else {
            setShown(final);
          }
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(settle);
    };
  }, [motionAllowed, to, prefix, suffix, decimals, final]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={ref} aria-hidden>
        {shown}
      </span>
    </>
  );
}

export function CaseProof() {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const total = CASE_SLIDES.length;

  const prev = () => setIndex((current) => (current === 0 ? total - 1 : current - 1));
  const next = () => setIndex((current) => (current === total - 1 ? 0 : current + 1));

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      prev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) next();
    else prev();
  };

  return (
    <Section id="case-studies" label="Case studies" tone="red" pad="regular" cta={false}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Client case studies"
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* Header row: heading left, slide counter & prev/next controls right */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow className="max-sm:hidden">Case studies</Eyebrow>
            <Heading
              size="h1"
              as="h2"
              text="Real business problems. Measurable results."
              accent="Measurable results"
              className="max-w-3xl max-sm:text-[1.875rem] sm:mt-3"
            />
          </div>

          <div className="flex items-center justify-end gap-2 self-start max-sm:hidden sm:min-w-[10.5rem] sm:self-end">
            <span
              className="type-caption mr-1.5 font-medium text-tone-fg tabular-nums"
              aria-live="polite"
            >
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous case study"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 text-tone-fg transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next case study"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 text-tone-fg transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        </div>

        {/* Sliding viewport */}
        <div className="mt-4 overflow-hidden sm:mt-6">
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {CASE_SLIDES.map((slide, slideIdx) => {
              const isCurrent = slideIdx === index;
              const steps = [
                ["Problem", slide.problem],
                ["What we built", slide.built],
                ["Result", slide.result],
              ] as const;

              return (
                <article key={slide.id} aria-hidden={!isCurrent} className="w-full shrink-0">
                  <p className="type-h3 text-tone-fg">{slide.name}</p>

                  {/* Numerals size from their own column (cqw), so they are as large as fits at any width. */}
                  <div className="mt-3 grid grid-cols-2 sm:mt-5 sm:gap-0">
                    {slide.stats.map((stat, statIdx) => (
                      <div
                        key={stat.label}
                        className={cn(
                          "@container min-w-0",
                          statIdx === 0
                            ? "pr-4 sm:pr-10"
                            : "border-l border-white/40 pl-4 sm:pl-10",
                        )}
                      >
                        <p className="font-display text-[clamp(2.25rem,30cqw,7.75rem)] leading-[0.9] font-bold tracking-[-0.06em] text-tone-fg tabular-nums">
                          <CountUp
                            to={stat.to}
                            prefix={stat.prefix}
                            suffix={stat.suffix}
                            decimals={stat.decimals}
                          />
                        </p>
                        <p className="type-caption mt-1.5 text-tone-fg sm:type-body-lg sm:mt-2">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <dl className="mt-3 sm:mt-7 md:grid md:grid-cols-3 md:border-t md:border-white/40 md:pt-6">
                    {steps.map(([label, text]) => (
                      <div
                        key={label}
                        // Phones keep only the result; the problem and what we built are on the full case study.
                        className={cn(
                          label !== "Result" && "max-md:hidden",
                          "border-t border-white/40 py-3 sm:py-4 md:border-t-0 md:border-l md:py-0 md:pr-8 md:pl-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0",
                        )}
                      >
                        <dt className="type-caption font-medium text-tone-fg">{label}</dt>
                        <dd className="type-body mt-1 text-tone-fg sm:type-body-lg sm:mt-1.5">
                          {text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom row: CTAs left, slide selector pills right */}
        <div className="mt-4 flex items-center justify-between gap-3 sm:mt-7 sm:flex-row">
          <div className="flex flex-wrap items-center gap-3">
            <Button
              to={
                CASE_SLIDES[index]?.id === "trust-and-hope-radiology"
                  ? "/work/trust-and-hope"
                  : "/work"
              }
            >
              Read case study
            </Button>
            <Button variant="secondary" href={CONTACT_HREF} className="max-sm:hidden">
              Get the same for your business
            </Button>
          </div>

          {/* Phones: counter and arrows next to the button instead of a second row of pills. */}
          <div className="flex items-center gap-1.5 sm:hidden">
            <span className="type-caption mr-1 font-medium text-tone-fg tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous case study"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next case study"
              className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>

          <div
            className="flex items-center justify-end gap-2 self-start max-sm:hidden sm:min-w-[10.5rem] sm:self-auto"
            role="tablist"
            aria-label="Choose a case study"
          >
            {CASE_SLIDES.map((slide, slideIdx) => {
              const active = slideIdx === index;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${slide.name}`}
                  onClick={() => setIndex(slideIdx)}
                  className={cn(
                    "type-caption inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
                    active
                      ? "border-white bg-white text-[#0a0a0a]"
                      : "border-white/50 text-tone-fg hover:bg-white/15",
                  )}
                >
                  {String(slideIdx + 1).padStart(2, "0")}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}
