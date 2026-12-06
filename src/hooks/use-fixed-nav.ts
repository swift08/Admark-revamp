import { useEffect, useState } from "react";

/** Scroll position (px) below which the bar is always shown. */
const SHOW_NEAR_TOP_PX = 120;
/** Ignore tiny movements so trackpad bounce does not flicker the bar. */
const MIN_MOVE_PX = 2;
/** Height (px) from the viewport top to test which section sits behind the bar. Inside the pill. */
const PROBE_Y_PX = 60;

export type FixedNavState = {
  /** True while the user scrolls down past the top of the page. The bar slides away. */
  hidden: boolean;
  /** True when the section under the bar is dark. The bar then turns white. */
  onDark: boolean;
};

function sectionUnderProbe(): HTMLElement | null {
  let found: HTMLElement | null = null;
  // Document order puts ancestors before descendants, so the last match is the innermost.
  for (const el of document.querySelectorAll<HTMLElement>("section, footer")) {
    const rect = el.getBoundingClientRect();
    if (rect.top <= PROBE_Y_PX && rect.bottom > PROBE_Y_PX) found = el;
  }
  return found;
}

function isDarkTone(el: HTMLElement | null): boolean {
  if (!el) return false;
  const tone = el.closest<HTMLElement>("[data-tone]")?.dataset.tone;
  return tone === "dark";
}

/**
 * Drives the fixed site header.
 * - Hides while the page scrolls down, and returns as soon as it scrolls up.
 * - Reports whether the section behind the bar is dark, so the bar can flip to white.
 * `locked` keeps the bar visible, for example while the mobile menu is open.
 */
export function useFixedNav(locked: boolean): FixedNavState {
  const [hidden, setHidden] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;

      if (y <= SHOW_NEAR_TOP_PX) {
        setHidden(false);
      } else if (delta >= MIN_MOVE_PX) {
        setHidden(true);
      } else if (delta <= -MIN_MOVE_PX) {
        setHidden(false);
      }
      if (Math.abs(delta) >= MIN_MOVE_PX) lastY = y;

      setOnDark(isDarkTone(sectionUnderProbe()));
    };

    const onScrollOrResize = () => {
      if (frame === 0) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, []);

  return { hidden: hidden && !locked, onDark };
}
