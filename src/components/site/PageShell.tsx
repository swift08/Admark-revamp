import type { ReactNode } from "react";
import { LandingFooter } from "@/components/site/LandingPage";
import { MainNav } from "@/components/site/MainNav";

type PageShellProps = {
  children: ReactNode;
};

/**
 * Shared layout shell for inner marketing pages (/services, /work, /products, /about,
 * /contact, /research, /careers, /privacy). Uses the same main navigation as the homepage,
 * the same ground colour, and the dark footer.
 */
export function PageShell({ children }: PageShellProps) {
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

      <MainNav />

      <main id="main" tabIndex={-1} className="flex-1">
        {children}
      </main>

      <LandingFooter />
    </div>
  );
}
