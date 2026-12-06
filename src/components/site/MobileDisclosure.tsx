import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type MobileDisclosureProps = {
  /** Names the toggle for screen readers, and is the button text when there is no heading. */
  label: string;
  /** Button text while open, when there is no heading. Defaults to the label. */
  openLabel?: string;
  /** Put the toggle after the content instead of before it (for a "Read more" under text). */
  toggleAfter?: boolean;
  /** When set, this heading stays visible and tapping it opens or closes the content (phones only). */
  heading?: ReactNode;
  as?: "h2" | "h3";
  headingClassName?: string;
  /** Wrapper classes, for example the card styling. */
  className?: string;
  /** Start open on phones. */
  defaultOpen?: boolean;
  children: ReactNode;
};

/**
 * Closed by default on phones, always open from 640px up. The heading and content are the same
 * markup at every width; only a phone-only toggle and a CSS class differ, so desktop does not change.
 */
export function MobileDisclosure({
  label,
  openLabel,
  toggleAfter = false,
  heading,
  as: Heading = "h3",
  headingClassName,
  className,
  defaultOpen = false,
  children,
}: MobileDisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const contentId = useId();
  const chevron = (
    <ChevronDown
      className={cn(
        "size-5 shrink-0 text-tone-muted transition-transform motion-reduce:transition-none",
        open && "rotate-180",
      )}
      aria-hidden
    />
  );

  const content = (
    <div id={contentId} className={cn(!open && "max-sm:hidden")}>
      {children}
    </div>
  );

  if (heading) {
    return (
      <div className={className}>
        <div className="relative max-sm:flex max-sm:min-h-11 max-sm:items-center">
          <Heading className={cn(headingClassName, "max-sm:pr-8")}>{heading}</Heading>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={contentId}
            aria-label={label}
            onClick={() => setOpen((value) => !value)}
            className="absolute inset-0 flex items-center justify-end sm:hidden"
          >
            {chevron}
          </button>
        </div>
        {content}
      </div>
    );
  }

  const toggle = (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={contentId}
      onClick={() => setOpen((value) => !value)}
      className="type-body inline-flex min-h-11 items-center gap-2 font-medium text-tone-fg underline decoration-black/30 underline-offset-4 sm:hidden"
    >
      {open && openLabel ? openLabel : label}
      {chevron}
    </button>
  );

  return (
    <div className={className}>
      {toggleAfter ? null : toggle}
      {content}
      {toggleAfter ? toggle : null}
    </div>
  );
}
