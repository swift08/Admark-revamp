import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CONTACT_PROJECT_ID } from "@/components/system/cta";
import {
  PREVIEW_NAV_LOGO,
  PREVIEW_NAV_LOGO_INK,
  PREVIEW_NAV_LOGO_INK_MOBILE,
  PREVIEW_NAV_LOGO_MOBILE,
  densitySrc,
} from "@/data/preview-landing";
import { useFixedNav } from "@/hooks/use-fixed-nav";
import { cn } from "@/lib/utils";

/**
 * The one main navigation, used on the homepage and every inner page.
 * Flat list, real routes, no dropdowns. Careers, Research and Partnerships are
 * reached from the Contact page and the footer, not from the top bar.
 */
export const MAIN_NAV = [
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/products", label: "Products & Tools" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

type MainNavProps = {
  /** Load the logo at high priority. Set on the homepage, where it sits above the fold. */
  priorityLogo?: boolean;
};

export function MainNav({ priorityLogo = false }: MainNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { hidden: navHidden, onDark } = useFixedNav(menuOpen);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const isCurrent = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const closeMenu = () => setMenuOpen(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Open menu = a modal drawer: page behind it is dimmed, cannot scroll and cannot take focus;
  // Escape closes it, Tab stays inside it, and focus goes back to the Menu button on close.
  useEffect(() => {
    if (!menuOpen) return;
    const toggle = toggleRef.current;
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    // Everything outside the header (the page, the footer, the floating WhatsApp controls) goes
    // inert: walk up from the header and mark every sibling on the way. The header sits inside
    // <main> on the homepage, so marking <main> itself would switch the menu off too.
    const behind: HTMLElement[] = [];
    for (
      let node: HTMLElement | null = headerRef.current;
      node && node !== body;
      node = node.parentElement
    ) {
      for (const sibling of Array.from(node.parentElement?.children ?? [])) {
        if (
          sibling !== node &&
          sibling instanceof HTMLElement &&
          sibling.tagName !== "SCRIPT" &&
          !sibling.hasAttribute("inert")
        ) {
          sibling.setAttribute("inert", "");
          behind.push(sibling);
        }
      }
    }

    const focusables = () =>
      Array.from(
        headerRef.current?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? [],
      ).filter((el) => el.offsetParent !== null || el === document.activeElement);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !headerRef.current?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !headerRef.current?.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    // A tablet turned sideways reaches the desktop bar, which has no drawer.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", onDesktop);
    document.addEventListener("keydown", onKeyDown);

    // Move focus into the drawer: its first link.
    headerRef.current?.querySelector<HTMLElement>("#main-nav-menu a")?.focus();

    return () => {
      html.style.overflow = previousHtmlOverflow;
      body.style.overflow = previousBodyOverflow;
      behind.forEach((el) => el.removeAttribute("inert"));
      desktop.removeEventListener("change", onDesktop);
      document.removeEventListener("keydown", onKeyDown);
      toggle?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  return (
    // Fixed: stays at the top of the screen while the page scrolls. Only the bar itself takes clicks.
    <header
      ref={headerRef}
      role="banner"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-0 z-50 px-[var(--ds-gutter)] pt-[calc(var(--ds-gutter)+1.5rem)] transition-[translate,visibility] duration-300 ease-out sm:pt-[calc(var(--ds-gutter)+2rem)] motion-reduce:transition-none",
        navHidden && "invisible -translate-y-full",
        menuOpen && "z-[70]",
      )}
    >
      {menuOpen ? (
        // Dimmed backdrop: a tap anywhere outside the bar and the menu closes it.
        <div
          aria-hidden
          onClick={closeMenu}
          className="nav-backdrop pointer-events-auto fixed inset-0 -z-10 bg-black/50 backdrop-blur-[2px] lg:hidden"
        />
      ) : null}
      <div className="mx-auto w-full max-w-sheet px-[var(--ds-pad-x)]">
        {/* Black bar on light sections, white bar on dark ones. data-tone flips the button to match. */}
        <div
          data-tone={onDark ? "light" : "dark"}
          className="pointer-events-auto relative mx-auto flex w-full items-center gap-3 rounded-full border border-tone-line bg-tone-bg py-2 pr-1.5 pl-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-colors duration-300 lg:w-[90%] lg:max-w-[calc(var(--ds-w-content)*0.9)] lg:pr-2 lg:pl-4 xl:gap-4"
        >
          <Link
            to="/"
            hash="top"
            aria-label="Admark Digitals"
            className="relative z-10 flex shrink-0 items-center"
            onClick={(event) => {
              closeMenu();
              // Already on the homepage: a same-route click would stay put. Jump to the top.
              if (pathname === "/") {
                event.preventDefault();
                const root = document.documentElement;
                const previous = root.style.scrollBehavior;
                root.style.scrollBehavior = "auto";
                window.scrollTo(0, 0);
                root.style.scrollBehavior = previous;
              }
            }}
          >
            <picture>
              <source
                media="(min-width: 1024px)"
                srcSet={densitySrc(onDark ? PREVIEW_NAV_LOGO_INK.src : PREVIEW_NAV_LOGO.src).srcSet}
              />
              <img
                {...densitySrc(onDark ? PREVIEW_NAV_LOGO_INK_MOBILE.src : PREVIEW_NAV_LOGO_MOBILE.src)}
                alt="Admark Digitals"
                width={PREVIEW_NAV_LOGO_MOBILE.w}
                height={PREVIEW_NAV_LOGO_MOBILE.h}
                {...(priorityLogo ? { fetchPriority: "high" as const } : {})}
                decoding="async"
                className="h-11 w-auto lg:h-12"
              />
            </picture>
          </Link>

          <nav
            aria-label="Main"
            className="relative z-10 hidden flex-1 items-stretch justify-center gap-4 self-stretch text-base xl:gap-7 text-tone-fg/90 lg:flex"
          >
            {MAIN_NAV.map((item) => {
              const active = isCurrent(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex items-center transition-colors hover:text-tone-fg",
                    active &&
                      "font-medium text-tone-fg underline decoration-brand-red decoration-2 underline-offset-8",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <span className="hidden h-5 w-px shrink-0 bg-tone-fg/25 lg:block" aria-hidden />
          <Link
            to="/contact"
            hash={CONTACT_PROJECT_ID}
            activeOptions={{ includeHash: true }}
            className="ds-btn ds-btn--primary relative z-10 hidden shrink-0 lg:inline-flex"
          >
            Book a Free Consultation
            <ArrowUpRight aria-hidden />
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="relative z-10 ml-auto inline-flex size-11 shrink-0 touch-manipulation items-center justify-center rounded-full text-tone-fg select-none lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "main-nav-menu" : undefined}
            aria-label={menuOpen ? "Close menu" : "Menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" strokeWidth={2} aria-hidden />
            ) : (
              <Menu className="size-5" strokeWidth={2} aria-hidden />
            )}
          </button>
        </div>

        {menuOpen ? (
          <nav
            id="main-nav-menu"
            aria-label="Main"
            className="ds-inner pointer-events-auto mt-2 flex max-h-[calc(100svh-7rem)] flex-col overflow-y-auto rounded-card border border-black/10 bg-white px-5 py-2 text-base shadow-lg lg:hidden"
          >
            {MAIN_NAV.map((item) => {
              const active = isCurrent(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center border-b border-black/10 py-3",
                    active && "font-semibold text-brand-red",
                  )}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/contact"
              hash={CONTACT_PROJECT_ID}
              activeOptions={{ includeHash: true }}
              className="ds-btn ds-btn--primary my-3 justify-center"
              onClick={closeMenu}
            >
              Book a Free Consultation
              <ArrowUpRight aria-hidden />
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
