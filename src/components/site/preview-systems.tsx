import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const MARQUEE_LINES = [
  { words: ["ERP", "CRM", "Billing", "WhatsApp"], outline: false, seconds: 38, reverse: false },
  { words: ["Websites", "Mobile Apps", "Automation"], outline: true, seconds: 42, reverse: true },
] as const;

function MarqueeLine({
  line,
  className,
}: {
  line: (typeof MARQUEE_LINES)[number];
  className?: string;
}) {
  return (
    <div className={cn("word-marquee", line.outline && "is-outline", className)} aria-hidden>
      <div
        className="word-marquee-track"
        style={{
          animationDuration: `${line.seconds}s`,
          animationDirection: line.reverse ? "reverse" : "normal",
        }}
      >
        {[0, 1].map((copy) => (
          <span key={copy} className="flex items-center">
            {line.words.map((word) => (
              <span key={`${copy}-${word}`} className="flex items-center">
                <span className="word">{word}</span>
                <em>·</em>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ServiceMarquees({ children }: { children?: ReactNode }) {
  return (
    // The big decorative word strips are skipped on phones: they only add about 230px of empty scrolling.
    <div className="overflow-hidden sm:pt-4 sm:pb-2">
      <MarqueeLine line={MARQUEE_LINES[0]} className="max-sm:hidden sm:pt-4 sm:pb-2" />
      {children}
      <MarqueeLine line={MARQUEE_LINES[1]} className="max-sm:hidden sm:pt-6 sm:pb-4" />
    </div>
  );
}
