import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for the /preview redesign.
 * Design language: light page, large rounded section cards, small tag pills,
 * two-tone headings (dark then grey), dark + white bento cards, soft short shadows.
 */

/** A large rounded section card sitting on the light page. */
export function SectionCard({
  id,
  label,
  children,
  className,
}: {
  id?: string;
  label?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-label={label} className="scroll-mt-24 px-3 pt-3 sm:px-4">
      <div
        className={cn(
          "preview-sheet rounded-[1.75rem] bg-[#f5f5f6] p-5 shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_14px_36px_rgba(15,23,42,0.045)] sm:rounded-[2.25rem] sm:p-10",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}

/** Small white pill with a red dot, e.g. "About". */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-black/5 bg-white px-3 py-1 text-xs font-medium text-black shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
      <span className="size-1.5 rounded-full bg-brand-red" aria-hidden />
      {children}
    </span>
  );
}

/** Heading with a dark first line and a lighter second line. */
export function TwoToneTitle({
  id,
  first,
  second,
  className,
}: {
  id?: string;
  first: ReactNode;
  second: ReactNode;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        "font-display text-[clamp(2.1rem,4vw,3.4rem)] leading-[1.04] font-bold tracking-[-0.03em] text-balance",
        className,
      )}
    >
      <span className="block text-black">{first}</span>
      <span className="block text-black/45">{second}</span>
    </h2>
  );
}

/** Near-black bento card. */
export function DarkCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-[#202023] to-[#121214] text-white shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_16px_32px_rgba(15,23,42,0.18)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** White bento card. */
export function LightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] border border-black/5 bg-white shadow-[0_1px_0_#fff_inset,0_8px_22px_rgba(15,23,42,0.05)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
