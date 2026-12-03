import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo-admark.webp";
import {
  PREVIEW_INSTAGRAM,
  PREVIEW_LOGOS,
  PREVIEW_NAV_LOGO,
  PREVIEW_NAV_LOGO_INK,
  PREVIEW_PRODUCTS,
  PREVIEW_PROOF,
  PREVIEW_SERVICES,
  PREVIEW_TOOLS_URL,
} from "@/data/preview-landing";
import { Button, CTA, Eyebrow, GetQuoteButton } from "@/components/system";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_URL,
  CONTACT_SECONDARY_PHONE_DISPLAY,
  CONTACT_SECONDARY_PHONE_URL,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";
import { pushGenerateLead } from "@/lib/gtm";
import { useInPageHashLinks } from "@/lib/scroll";
import { useFixedNav } from "@/hooks/use-fixed-nav";
import { cn } from "@/lib/utils";
import { ScarletSilverWallpaper } from "@/components/site/ScarletSilverWallpaper";
import { ServiceMarquees } from "@/components/site/preview-systems";
import { WhatWeBuild } from "@/components/site/WhatWeBuild";
import { HowItWorks } from "@/components/site/HowItWorks";
import { FreeToolsBand } from "@/components/site/FreeToolsBand";
import { ResearchList } from "@/components/site/ResearchList";
import { FaqSection } from "@/components/site/FaqSection";
import { ContactSection } from "@/components/site/ContactSection";
import { CaseProof } from "@/components/site/CaseProof";
import { Studio } from "@/components/site/Studio";
import { TeamWall } from "@/components/site/TeamWall";

export function LandingPage() {
  // "/#contact" style links scroll in place instead of reloading when the URL carries utm_* params.
  useInPageHashLinks();

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ground font-body text-black">
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[60] focus-visible:rounded-full focus-visible:bg-black focus-visible:px-5 focus-visible:py-3 focus-visible:text-sm focus-visible:font-medium focus-visible:text-white"
      >
        Skip to main content
      </a>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Studio />
        <TeamWall />
        <CaseProof />
        <WhatWeBuild />
        <ServiceMarquees>
          <FreeToolsBand />
        </ServiceMarquees>
        <HowItWorks />
        <ResearchList />
        <FaqSection />
        <ContactSection />
      </main>
      <LandingFooter />
    </div>
  );
}

export function PreviewHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const solid = scrolled || menuOpen || pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color] duration-300",
        solid
          ? "border-b border-border-dim bg-black"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="site-container flex min-h-16 items-center justify-between gap-4 py-2">
        <Link to="/" hash="top" className="flex min-w-0 items-center gap-2" onClick={closeMenu}>
          <img src={logo} alt="" className="h-9 w-9 object-contain" />
          <span className="leading-none">
            <span className="block font-display text-lg font-semibold tracking-tight text-white">
              AdMark
            </span>
            <span className="block text-[9px] font-medium tracking-[0.22em] text-white/80">
              DIGITALS
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/85 lg:flex">
          <a href="/#services" className="transition-colors hover:text-white">
            Services
          </a>
          <Link to="/work" className="transition-colors hover:text-white">
            Work
          </Link>
          <a
            href="https://print.admarkdigitals.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Free Tools
          </a>
          <Link to="/about" className="transition-colors hover:text-white">
            About
          </Link>
          <a
            href="/#contact"
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-red px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-red"
          >
            Start a project
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center border border-border-dim lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="preview-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="text-sm">{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </div>

      <div
        id="preview-nav"
        className={cn(
          "border-t border-border-dim bg-background lg:hidden",
          menuOpen ? "block" : "hidden",
        )}
      >
        <nav className="site-container flex flex-col py-2 text-base">
          {[
            ["/#services", "Services"],
            ["/#tools", "Free Tools"],
            ["/#contact", "Start a project"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="border-b border-border-dim py-3 hover:text-brand-red"
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
          <Link
            to="/work"
            className="border-b border-border-dim py-3 hover:text-brand-red"
            onClick={closeMenu}
          >
            Work
          </Link>
          <Link
            to="/about"
            className="border-b border-border-dim py-3 hover:text-brand-red"
            onClick={closeMenu}
          >
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}

/** Logos loaded straight away: about what fits across a phone, plus a few more on desktop. */
const EAGER_LOGOS = 6;

function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { hidden: navHidden, onDark } = useFixedNav(menuOpen);

  return (
    <section id="top" className="px-[var(--ds-gutter)] pt-[var(--ds-gutter)]">
      {/* Inset rounded card: matches the shared outer frame cap and radius used by every section. */}
      <div className="relative mx-auto flex min-h-[640px] w-full max-w-sheet flex-col overflow-hidden rounded-sheet bg-[#e9ebf0] shadow-[0_1px_0_rgba(255,255,255,0.9)_inset,0_20px_44px_rgba(15,23,42,0.07)] sm:min-h-[720px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden"
          style={{ containerType: "size" }}
        >
          <ScarletSilverWallpaper
            className="shrink-0"
            style={{ width: "max(100cqw, calc(100cqh * 1672 / 941))" }}
          />
        </div>

        {/* Takes the place of the fixed header, so the hero content starts where it always did. */}
        <div aria-hidden className="h-[calc(1.5rem+4.1rem)] shrink-0 sm:h-[calc(2rem+4.1rem)]" />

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
              className="pointer-events-auto relative mx-auto flex w-[90%] max-w-[calc(var(--ds-w-content)*0.9)] items-center gap-4 rounded-full border border-tone-line bg-tone-bg py-2 pr-2 pl-4 shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-colors duration-300"
            >
              <Link to="/" className="relative z-10 flex shrink-0 items-center">
                <img
                  src={onDark ? PREVIEW_NAV_LOGO_INK.src : PREVIEW_NAV_LOGO.src}
                  alt="Admark Digitals"
                  width={PREVIEW_NAV_LOGO.w}
                  height={PREVIEW_NAV_LOGO.h}
                  fetchPriority="high"
                  decoding="async"
                  className="h-12 w-auto"
                />
              </Link>
              <nav
                aria-label="Main"
                className="relative z-10 hidden flex-1 items-stretch justify-center gap-7 self-stretch text-base text-tone-fg/90 lg:flex"
              >
                <Link
                  to="/services"
                  className="inline-flex items-center transition-colors hover:text-tone-fg"
                >
                  Services
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center transition-colors hover:text-tone-fg"
                >
                  Products &amp; Tools
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center transition-colors hover:text-tone-fg"
                >
                  Work
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center transition-colors hover:text-tone-fg"
                >
                  About
                </Link>
                <Link
                  to="/careers"
                  className="inline-flex items-center transition-colors hover:text-tone-fg"
                >
                  Careers
                </Link>
              </nav>
              <span className="hidden h-5 w-px shrink-0 bg-tone-fg/25 lg:block" aria-hidden />
              <Button href="#contact" className="relative z-10 hidden shrink-0 lg:inline-flex">
                Start a Project
              </Button>
              <button
                type="button"
                className="relative z-10 ml-auto inline-flex min-h-11 items-center rounded-full px-4 text-sm text-tone-fg lg:hidden"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? "hero-menu" : undefined}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? "Close" : "Menu"}
              </button>
            </div>
            {menuOpen ? (
              <nav
                id="hero-menu"
                aria-label="Main"
                className="pointer-events-auto mt-2 flex max-h-[calc(100svh-7rem)] flex-col overflow-y-auto rounded-card bg-white px-5 py-2 text-sm shadow-lg lg:hidden"
              >
                <Link
                  to="/services"
                  className="border-b border-black/10 py-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Services
                </Link>
                <Link
                  to="/products"
                  className="border-b border-black/10 py-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Products &amp; Tools
                </Link>
                <Link
                  to="/work"
                  className="border-b border-black/10 py-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Work
                </Link>
                <Link
                  to="/about"
                  className="border-b border-black/10 py-3"
                  onClick={() => setMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/careers"
                  className="border-b border-black/10 py-3"
                  onClick={() => setMenuOpen(false)}
                >
                  Careers
                </Link>
                <a href="#contact" className="py-3 font-medium" onClick={() => setMenuOpen(false)}>
                  Start a Project
                </a>
              </nav>
            ) : null}
          </div>
        </header>

        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-16 text-center">
          {/* The one eyebrow, on a white chip because it sits over the wallpaper art. */}
          <Eyebrow className="mx-auto rounded-full border border-black/10 bg-white px-3 py-1 text-black shadow-sm">
            Software & Automation Partner
          </Eyebrow>
          <div className="relative mx-auto mt-6 w-fit">
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.15rem)] leading-[1.05] font-bold tracking-[-0.035em] text-balance text-black">
              Software, Automation
              <br />
              & Digital Systems
              <br />
              for <span className="text-tone-accent">Real Businesses</span>
            </h1>
          </div>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-pretty text-black/85 [text-shadow:0_0_14px_rgba(255,255,255,0.7)] max-sm:w-fit max-sm:rounded-2xl max-sm:bg-white/80 max-sm:px-3 max-sm:py-1.5 max-sm:backdrop-blur-sm">
            <span className="sm:hidden">Custom software, apps and automation.</span>
            <span className="hidden sm:inline">
              We build custom software, automations, websites and apps that cut errors, save time
              and help businesses grow.
            </span>
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <GetQuoteButton />
            <Button
              variant="secondary"
              href="#case-studies"
              className="hidden bg-white/60 sm:inline-flex"
            >
              {CTA.secondary.label}
            </Button>
          </div>
          <p className="mt-4 hidden text-sm text-black/75 [text-shadow:0_0_12px_rgba(255,255,255,0.7)] sm:block">
            {PREVIEW_PROOF}
          </p>
        </div>
        <div className="relative z-10 mt-auto rounded-b-sheet border-t border-black/5 bg-white px-[var(--ds-pad-x)] py-5">
          <div className="ds-inner flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="shrink-0 font-display text-lg font-bold tracking-tight text-black sm:border-r sm:border-black/10 sm:pr-5">
              Trusted by
            </p>
            <div className="logo-marquee min-w-0 flex-1" aria-label="Our clients">
              <ul className="logo-marquee-track">
                {[0, 1].map((copy) =>
                  PREVIEW_LOGOS.map((logo, logoIndex) => (
                    <li key={`${copy}-${logo.name}`} aria-hidden={copy === 1 ? true : undefined}>
                      <img
                        src={logo.src}
                        alt={copy === 0 ? logo.name : ""}
                        width={logo.w}
                        height={logo.h}
                        // Only the first few are on screen at load; the rest load as the strip scrolls.
                        loading={copy === 0 && logoIndex < EAGER_LOGOS ? "eager" : "lazy"}
                        decoding="async"
                        draggable={false}
                        className="h-10 w-auto max-w-none select-none object-contain"
                      />
                    </li>
                  )),
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Footer: dark tone, four columns on desktop. Links are 16px with 44px-tall tap targets on phones. */

const FOOTER_ADDRESS = [
  "Prashanth Plaza, 5th Cross, 4th Main,",
  "Saraswathipuram, Mysuru 570009",
] as const;
/** Built from the address above, so it can never point somewhere the footer does not say. */
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`AdMark Digitals, ${FOOTER_ADDRESS.join(" ")}`)}`;

const FOOTER_LINK =
  "type-body inline-flex min-h-11 min-w-11 items-center text-tone-muted underline-offset-4 transition-colors hover:text-tone-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 lg:min-h-9";
const FOOTER_HEADING = "font-display text-lg font-medium tracking-tight text-tone-fg";

export function LandingFooter() {
  return (
    <footer data-tone="dark" className="p-[var(--ds-gutter)] text-tone-fg">
      <div className="ds-sheet" data-pad="regular">
        <div className="ds-inner">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-x-10">
            <div className="col-span-2 lg:col-span-1">
              <Link to="/" hash="top" className="mb-5 inline-flex">
                {/* Same 15 KB WebP as the hero nav. The old PNG was 103 KB and React preloaded it at the top of every load. */}
                <img
                  src={PREVIEW_NAV_LOGO.src}
                  alt="Admark Digitals"
                  width={PREVIEW_NAV_LOGO.w}
                  height={PREVIEW_NAV_LOGO.h}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto"
                />
              </Link>
              <address className="type-body text-tone-muted not-italic">
                {FOOTER_ADDRESS[0]}
                <br />
                {FOOTER_ADDRESS[1]}
              </address>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body mt-2 inline-flex min-h-11 items-center gap-1.5 text-tone-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Get directions
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>

            <div className="space-y-6">
              <nav aria-label="Products">
                <p className={FOOTER_HEADING}>Products</p>
                <ul className="mt-2">
                  <li>
                    <Link to="/products" hash="recon" className={FOOTER_LINK}>
                      Recon
                    </Link>
                  </li>
                  <li>
                    <Link to="/products" hash="rasoi" className={FOOTER_LINK}>
                      Rasoi
                    </Link>
                  </li>
                </ul>
              </nav>

              <nav aria-label="Tools">
                <p className={FOOTER_HEADING}>Tools</p>
                <ul className="mt-2">
                  <li>
                    <a
                      href={PREVIEW_TOOLS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={FOOTER_LINK}
                    >
                      Sticker Sheet Maker
                    </a>
                  </li>
                  <li>
                    <Link to="/products" hash="tools" className={FOOTER_LINK}>
                      All free tools
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>

            <nav aria-label="Services">
              <p className={FOOTER_HEADING}>Services</p>
              <ul className="mt-2">
                {PREVIEW_PRODUCTS.map((item) => (
                  <li key={item.name}>
                    <Link
                      to="/services/$slug"
                      params={{ slug: item.href.replace("/services/", "") }}
                      className={FOOTER_LINK}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                {PREVIEW_SERVICES.map((item) => (
                  <li key={item.name}>
                    <Link to="/services/$slug" params={{ slug: item.slug }} className={FOOTER_LINK}>
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/careers" className={FOOTER_LINK}>
                    Careers
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="col-span-2 lg:col-span-1">
              <p className={FOOTER_HEADING}>Contact</p>
              <ul className="mt-2">
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`} className={FOOTER_LINK}>
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_PHONE_URL}
                    onClick={() => pushGenerateLead("phone")}
                    className={FOOTER_LINK}
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_SECONDARY_PHONE_URL}
                    onClick={() => pushGenerateLead("phone")}
                    className={FOOTER_LINK}
                  >
                    {CONTACT_SECONDARY_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => pushGenerateLead("whatsapp")}
                    className={FOOTER_LINK}
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/admark-digitals"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={FOOTER_LINK}
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PREVIEW_INSTAGRAM}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={FOOTER_LINK}
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-5 border-t border-tone-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="type-caption flex flex-wrap items-center gap-x-5 gap-y-1 text-tone-muted">
              <p>© 2026 AdMark Digitals</p>
              <Link
                to="/privacy"
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-tone-fg sm:min-h-9"
              >
                Privacy
              </Link>
            </div>
            <GetQuoteButton className="self-start sm:self-auto" />
          </div>
        </div>
      </div>
    </footer>
  );
}
