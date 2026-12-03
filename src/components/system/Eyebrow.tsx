import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The one eyebrow style: small red dot and a caption-size label.
 * Inside dark and red sections the label turns white (red section: dot turns white too,
 * a red dot on a red ground would disappear). Colours come from the section tone.
 */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("ds-eyebrow type-caption", className)}>
      <i className="ds-eyebrow__dot" aria-hidden />
      {children}
    </span>
  );
}
