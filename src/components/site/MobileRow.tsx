import { useRef, type ElementType, type ReactNode } from "react";
import { useAutoScroll } from "@/lib/auto-scroll";
import { cn } from "@/lib/utils";

/** Put this on each child so phones show a card and a bit of the next one. */
export const ROW_ITEM = "max-sm:w-[78%] max-sm:shrink-0";

type MobileRowProps = {
  /** Wrapper element. Use "ul" or "ol" when the children are list items. */
  as?: ElementType;
  /** What the row becomes from 640px up, for example "sm:grid sm:grid-cols-2 lg:grid-cols-3". */
  desktopClassName: string;
  /** Extra classes, usually the top margin. */
  className?: string;
  children: ReactNode;
};

/**
 * Phones: one slowly moving sideways row, so a long list takes one card of height instead of
 * a whole screen per item. From 640px up it is whatever layout the page already had.
 * The visitor can still swipe at any time; the movement pauses while they touch it.
 */
export function MobileRow({
  as: Tag = "div",
  desktopClassName,
  className,
  children,
}: MobileRowProps) {
  const ref = useRef<HTMLElement>(null);
  useAutoScroll(ref);
  return (
    <Tag
      ref={ref}
      className={cn(
        "-mr-[var(--ds-pad-x)] flex gap-3 overflow-x-auto pr-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        "sm:mr-0 sm:overflow-visible sm:pr-0 sm:pb-0",
        desktopClassName,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
