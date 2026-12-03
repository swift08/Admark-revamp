import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { LandingFooter } from "@/components/site/LandingPage";
import { Button, CONTACT_HREF } from "@/components/system";
import { PREVIEW_NAV_LOGO, PREVIEW_NAV_LOGO_INK } from "@/data/preview-landing";
import { useFixedNav } from "@/hooks/use-fixed-nav";
import { cn } from "@/lib/utils";

type NavItem =
  | { kind: "route"; to: "/services" | "/products" | "/work" | "/about" | "/careers"; label: string }
  | { kind: "hash"; href: string; label: string };

const PRIMARY_NAV: readonly NavItem[] = [
  { kind: "route", to: "/services", label: "Services" },
  { kind: "route", to: "/products", label: "Products & Tools" },
  { kind: "route", to: "/work", label: "Work" },
  { kind: "route", to: "/about", label: "About" },
  { kind: "route", to: "/careers", label: "Careers" },
];

type PageShellProps = {
  children: ReactNode;
};

/**
 * Shared layout shell for inner marketing pages (/services, /work, /research, /about, /careers).
 * Matches the landing page's dark rounded pill bar, ground colour, and dark footer.
 */
export function PageShell({ children }: PageShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { hidden: navHidden, onDark } = useFixedNav(menuOpen);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  const isCurrent = (to: string) => pathname === to || pathname.startsWith(`${to}/`);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-ground font-body text-black">
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[60] focus-visible:rounded-full focus-visible:bg-black focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-medium focus-visible:text-white"
      >
        Skip to main content
      </a>

      {/* Takes the place of the fixed header in the page flow, so the content starts where it always did. */}
      <div
        aria-hidden
        className="h-[calc(var(--ds-gutter)+1.5rem+4.1rem)] sm:h-[calc(var(--ds-gutter)+2rem+4.1rem)]"
      />

      {/* Fixed: stays at the top of the screen while the page scrolls. Only the bar itself takes clicks. */}
      <header
        role="banner"
        className={cn(
          "pointer-events-none fixed inset-x-0 top-0 z-50 px-[var(--ds-gutter)] pt-[calc(var(--ds-gutter)+1.5rem)] transition-[translate,visibility] duration-300 ease-out sm:pt-[calc(var(--ds-gutter)+2rem)] motion-reduce:transition-none",
          navHidden && "invisible -translate-y-full",
        )}
      >
        <div className="mx-auto w-full max-w-sheet px-[var(--ds-pad-x)]">
          {/* Black bar on light sections, white bar on dark ones. data-tone flips the button to match. */}
          <div
            data-tone={onDark ? "light" : "dark"}
            className="pointer-events-auto mx-auto flex w-[90%] max-w-[calc(var(--ds-w-content)*0.9)] items-center gap-4 rounded-full border border-tone-line bg-tone-bg py-2 pr-2 pl-4 shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-colors duration-300"
          >
            <Link
              to="/"
              className="relative z-10 flex shrink-0 items-center"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src={onDark ? PREVIEW_NAV_LOGO_INK.src : PREVIEW_NAV_LOGO.src}
                alt="AdMark Digitals"
                width={PREVIEW_NAV_LOGO.w}
                height={PREVIEW_NAV_LOGO.h}
                decoding="async"
                className="h-12 w-auto"
              />
            </Link>

            <nav
              aria-label="Main"
              className="relative z-10 hidden flex-1 items-stretch justify-center gap-7 self-stretch text-base text-tone-fg/90 lg:flex"
            >
              {PRIMARY_NAV.map((item) => {
                if (item.kind === "hash") {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center transition-colors hover:text-tone-fg"
                    >
                      {item.label}
                    </a>
                  );
                }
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
            <Button href={CONTACT_HREF} className="relative z-10 hidden shrink-0 lg:inline-flex">
              Get a Quote
            </Button>

            <button
              type="button"
              className="relative z-10 ml-auto inline-flex min-h-11 items-center rounded-full px-4 text-sm text-tone-fg lg:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "page-nav-menu" : undefined}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Close" : "Menu"}
            </button>
          </div>

          {menuOpen ? (
            <nav
              id="page-nav-menu"
              aria-label="Main"
              className="ds-inner pointer-events-auto mt-2 flex max-h-[calc(100svh-7rem)] flex-col overflow-y-auto rounded-card border border-black/10 bg-white px-5 py-2 text-base shadow-lg lg:hidden"
            >
              {PRIMARY_NAV.map((item) =>
                item.kind === "hash" ? (
                  <a
                    key={item.href}
                    href={item.href}
                    className="inline-flex min-h-11 items-center border-b border-black/10 py-3"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isCurrent(item.to) ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center border-b border-black/10 py-3",
                      isCurrent(item.to) && "font-semibold text-brand-red",
                    )}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ),
              )}
              <a
                href={CONTACT_HREF}
                className="inline-flex min-h-11 items-center py-3 font-medium"
                onClick={() => setMenuOpen(false)}
              >
                Get a Quote
              </a>
            </nav>
          ) : null}
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>

      <LandingFooter />
    </div>
  );
}
