import { useReducedMotion } from "framer-motion";

/**
 * Motion rules
 * 1. CSS first: `ds-enter` and `ds-lift` (design-system.css) cover entrances and hover lifts.
 * 2. framer-motion (already a dependency) only for what CSS cannot do, such as animating
 *    between layouts or driven values. Use the tokens below so timings stay consistent.
 * 3. Every animation must respect prefers-reduced-motion. CSS utilities are gated already;
 *    for framer-motion call `useMotionAllowed()` and skip the animation when it is false.
 */
export const MOTION = {
  ease: [0.16, 1, 0.3, 1],
  duration: { fast: 0.2, base: 0.5, slow: 0.8 },
} as const;

/** True when the visitor has not asked for reduced motion. */
export function useMotionAllowed(): boolean {
  return !useReducedMotion();
}
