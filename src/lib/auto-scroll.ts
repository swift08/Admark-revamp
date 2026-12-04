import { useEffect, type RefObject } from "react";

type AutoScrollOptions = {
  /** Pixels per second. */
  speed?: number;
  /** How long after the last touch, wheel or key press the row starts moving again. */
  resumeAfterMs?: number;
};

/**
 * Slowly scrolls a sideways row back and forth, so nothing that runs off the screen is hidden
 * behind a swipe nobody knows to make.
 *
 * - Only moves while the row is on screen and actually wider than its box (so on desktop, where
 *   the same list is a grid, it does nothing).
 * - Stops as soon as a finger, pointer, wheel or keyboard focus touches it, and starts again
 *   after a short pause. The visitor can still swipe at any time.
 * - Does nothing under prefers-reduced-motion: the row stays a normal swipe row.
 * Do not put scroll-snap on the row: snapping fights the slow movement.
 */
export function useAutoScroll(
  ref: RefObject<HTMLElement | null>,
  { speed = 28, resumeAfterMs = 2500 }: AutoScrollOptions = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    let frame = 0;
    let resume = 0;
    let last = 0;
    let direction = 1;
    let position = el.scrollLeft;
    let paused = false;
    let visible = false;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (paused || !visible) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 2) return;
      position += direction * speed * dt;
      if (position >= max) {
        position = max;
        direction = -1;
      } else if (position <= 0) {
        position = 0;
        direction = 1;
      }
      el.scrollLeft = position;
    };

    const pause = () => {
      paused = true;
      window.clearTimeout(resume);
    };
    const later = () => {
      window.clearTimeout(resume);
      resume = window.setTimeout(() => {
        position = el.scrollLeft;
        paused = false;
      }, resumeAfterMs);
    };
    const touchDown = () => pause();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) position = el.scrollLeft;
    });
    observer.observe(el);

    el.addEventListener("pointerdown", touchDown, { passive: true });
    el.addEventListener("pointerup", later, { passive: true });
    el.addEventListener("pointercancel", later, { passive: true });
    el.addEventListener("touchstart", touchDown, { passive: true });
    el.addEventListener("touchend", later, { passive: true });
    el.addEventListener(
      "wheel",
      () => {
        pause();
        later();
      },
      { passive: true },
    );
    el.addEventListener("focusin", pause);
    el.addEventListener("focusout", later);
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", later);

    frame = requestAnimationFrame((now) => {
      last = now;
      tick(now);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resume);
      observer.disconnect();
      el.removeEventListener("pointerdown", touchDown);
      el.removeEventListener("pointerup", later);
      el.removeEventListener("pointercancel", later);
      el.removeEventListener("touchstart", touchDown);
      el.removeEventListener("touchend", later);
      el.removeEventListener("focusin", pause);
      el.removeEventListener("focusout", later);
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", later);
    };
  }, [ref, speed, resumeAfterMs]);
}
