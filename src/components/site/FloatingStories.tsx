import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getPublishedTestimonials } from "@/cms/public";
import { useMotionAllowed } from "@/lib/motion";

const ROTATE_MS = 6500;

/**
 * Homepage client stories. Copy and screenshots come from the CMS.
 * The sheet, type, and red accent are the same system as the rest of the page.
 */
export function FloatingStories() {
  useCmsSnapshot();
  const stories = getPublishedTestimonials();
  const motionAllowed = useMotionAllowed();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [copyOn, setCopyOn] = useState(true);
  const [paused, setPaused] = useState(false);

  const count = stories.length;
  const index = count === 0 ? 0 : ((active % count) + count) % count;

  useEffect(() => {
    if (shown === index) return;
    if (!motionAllowed) {
      setShown(index);
      setCopyOn(true);
      return;
    }
    setCopyOn(false);
    const fadeOut = window.setTimeout(() => {
      setShown(index);
      setCopyOn(false);
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setCopyOn(true));
      });
    }, 160);
    return () => window.clearTimeout(fadeOut);
  }, [index, shown, motionAllowed]);

  useEffect(() => {
    if (!motionAllowed || paused || count < 2) return;
    const id = window.setInterval(() => {
      setActive((current) => current + 1);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [motionAllowed, paused, count, index]);

  if (count === 0) return null;
  const story = stories[shown] ?? stories[0];
  if (!story) return null;

  function choose(next: number) {
    setActive(next);
  }

  return (
    <Section id="stories" label="Client stories" tone="light" pad="regular" cta={false}>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <Eyebrow>Client stories</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Real results."
            accent="results."
            className="mt-2 max-w-[16ch]"
          />
        </div>
        <div className="flex items-center gap-2">
          <StoryButton
            label="Previous story"
            disabled={count < 2}
            onClick={() => choose(index - 1)}
          >
            <ChevronLeft className="size-4" strokeWidth={1.75} />
          </StoryButton>
          <StoryButton label="Next story" disabled={count < 2} onClick={() => choose(index + 1)}>
            <ChevronRight className="size-4" strokeWidth={1.75} />
          </StoryButton>
        </div>
      </div>

      <figure
        className="mt-8 border-t border-tone-line pt-8 sm:mt-10 sm:pt-10"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <blockquote
          className="story-quote max-w-[18em] font-display text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.03em] text-balance text-tone-fg"
          data-state={copyOn ? "in" : "out"}
          aria-live="polite"
        >
          “{story.quote}”
        </blockquote>
        <figcaption className="mt-6">
          <p className="font-display text-lg font-medium tracking-tight text-tone-fg">
            {story.name}
          </p>
          <p className="type-caption mt-1 text-tone-muted">{story.role}</p>
        </figcaption>
      </figure>
    </Section>
  );
}

function StoryButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-tone-line bg-white text-tone-fg transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-brand-red hover:bg-black/[0.03] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-focus)] disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      {children}
    </button>
  );
}
