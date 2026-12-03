import { useState } from "react";
import { FAQ_ITEMS } from "@/data/faq";

const items = FAQ_ITEMS;

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ul className="border-t border-border-dim">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={i} className="border-b border-border-dim">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full min-h-14 items-start justify-between gap-4 py-6 sm:gap-8 sm:py-8 text-left transition-colors hover:bg-muted/40"
              suppressHydrationWarning
            >
              <div className="flex min-w-0 items-start gap-3 sm:gap-6">
                <span className="mt-1.5 w-7 shrink-0 text-xs tabular-nums text-brand-red sm:w-8">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg sm:text-xl md:text-2xl font-medium tracking-tight text-foreground text-pretty">
                  {it.q}
                </span>
              </div>
              <span className="mt-1 w-6 shrink-0 text-center text-lg text-muted-foreground">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              className="grid transition-[grid-template-rows] duration-500 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-8 pl-10 pr-4 text-sm leading-relaxed text-muted-foreground sm:pb-10 sm:pl-[3.5rem] sm:pr-12 sm:text-base">
                  {it.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
