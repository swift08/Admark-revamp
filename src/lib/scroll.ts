import { useEffect } from "react";

/**
 * Scroll to a section on the current page, then move focus to it for keyboard and screen-reader users.
 * The address bar keeps its query string, so utm_* and gclid stay in the URL.
 */
export function scrollToSection(id: string): boolean {
  const target = document.getElementById(id);
  if (!target) return false;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  // replaceState with the router's own state object, so its history bookkeeping is untouched.
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}#${id}`,
  );

  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  return true;
}

/**
 * Home page only. A link written as "/#contact" looks like a different address whenever the URL
 * has a query string (every ad click does), so the browser reloads the page instead of scrolling.
 * This turns those clicks into a plain scroll. One listener covers every CTA, nav and footer link.
 */
export function useInPageHashLinks(): void {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (window.location.pathname !== "/") return;

      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>(
        'a[href^="/#"], a[href^="#"]',
      );
      if (!anchor || (anchor.target && anchor.target !== "_self")) return;

      const href = anchor.getAttribute("href") ?? "";
      const hashIndex = href.indexOf("#");
      const id = hashIndex >= 0 ? decodeURIComponent(href.slice(hashIndex + 1)) : "";
      if (id && scrollToSection(id)) event.preventDefault();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}
