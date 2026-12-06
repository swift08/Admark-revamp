import type { ReactNode } from "react";
import { GetQuoteButton } from "@/components/system/Button";
import { cn } from "@/lib/utils";

export type SectionTone = "light" | "tint" | "dark" | "red";
export type SectionPad = "compact" | "regular" | "roomy";

type SectionProps = {
  /** Anchor id, e.g. "services" gives /#services. */
  id?: string;
  /** Accessible name for the region. */
  label?: string;
  /** light: white sheet. tint: grey sheet. dark: ink sheet. red: signal-red sheet. */
  tone?: SectionTone;
  /** Vertical density from the spacing scale. */
  pad?: SectionPad;
  /**
   * End the section with the "Start a Project" path to the project enquiry on /contact. On by default, because every
   * section must contain or end with one. Set false when the section already has its own
   * Start a Project button, and for the contact section itself (never added there).
   */
  cta?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Rounded section sheet on the page ground. Handles background, text colour, padding,
 * max width and the anchor id. Dark and red tones flip text, eyebrow, accent and button
 * colours for everything inside, through CSS variables set by data-tone.
 */
export function Section({
  id,
  label,
  tone = "light",
  pad = "regular",
  cta = true,
  className,
  children,
}: SectionProps) {
  const showCta = cta && id !== "contact";
  return (
    <section
      id={id}
      aria-label={label}
      data-tone={tone}
      className="px-[var(--ds-gutter)] pt-[var(--ds-gutter)]"
    >
      <div className={cn("ds-sheet type-body", className)} data-pad={pad}>
        <div className="ds-inner">
          {children}
          {showCta ? (
            <div className="mt-8 flex">
              <GetQuoteButton />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
