import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const PHRASES = [
  "SaaS that scales",
  "growth engines",
  "websites that convert",
] as const;

const CYCLE_MS = 3200;

type HeroHeadlineProps = {
  className?: string;
};

export function HeroHeadline({ className }: HeroHeadlineProps) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % PHRASES.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  const phrase = PHRASES[index];

  return (
    <div className={className}>
      <h1>
        <span className="block">We build </span>
        <span className="block text-brand-red">digital foundations </span>
        <span className="block">that grow with you.</span>
      </h1>
      <div
        className="relative mt-2 min-h-[1.05em] text-[0.62em] font-medium text-brand-red"
        aria-hidden="true"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phrase}
            className="block"
            initial={
              reduceMotion ? false : { opacity: 0, y: "45%", scale: 0.88, filter: "blur(4px)" }
            }
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={
              reduceMotion ? undefined : { opacity: 0, y: "-35%", scale: 0.94, filter: "blur(2px)" }
            }
            transition={{
              duration: reduceMotion ? 0 : 0.5,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {phrase}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
