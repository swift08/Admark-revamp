import { useEffect, useState } from "react";

/**
 * Motion rules
 * 1. CSS first: `ds-enter` and `ds-lift` (design-system.css) cover entrances and hover lifts.
 * 2. Every animation must respect prefers-reduced-motion. CSS utilities are gated already;
 *    for JS-driven animations call `useMotionAllowed()` and skip motion when it is false.
 */
export const MOTION = {
  ease: [0.16, 1, 0.3, 1],
  duration: { fast: 0.2, base: 0.5, slow: 0.8 },
} as const;

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** True when the visitor has not asked for reduced motion. */
export function useMotionAllowed(): boolean {
  const [allowed, setAllowed] = useState(true);

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY);
    setAllowed(!media.matches);
    const onChange = (event: MediaQueryListEvent) => setAllowed(!event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return allowed;
}
