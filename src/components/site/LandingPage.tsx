import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getHeroKpis, getHomepage, getPublishedLogos } from "@/cms/public";
import {
  PREVIEW_INSTAGRAM,
  PREVIEW_NAV_LOGO,
  PREVIEW_TOOLS_URL,
  densitySrc,
} from "@/data/preview-landing";
import {
  Button,
  CONTACT_HREF,
  Eyebrow,
  GetQuoteButton,
  Heading,
  Section,
} from "@/components/system";
import {
  CONTACT_EMAIL,
  CONTACT_WHATSAPP_URL,
  GOOGLE_MAPS_URL,
  OFFICE_ADDRESS,
  UDYAM_NUMBER,
} from "@/lib/contact";
import {
  SITE_COMPANY_LINKS,
  SITE_LEGAL_LINKS,
  SITE_PRODUCT_LINKS,
  SITE_SERVICE_LINKS,
} from "@/data/site-links";
import { pushContactClick } from "@/lib/gtm";
import { useInPageHashLinks } from "@/lib/scroll";
import HeroProductCard, { HeroProductScene } from "@/components/site/HeroProductCard";
import { MainNav } from "@/components/site/MainNav";
import { ScarletSilverWallpaper } from "@/components/site/ScarletSilverWallpaper";
import { ServiceMarquees } from "@/components/site/preview-systems";
import { SITE_UPDATED } from "@/lib/seo";
import { WhatWeBuild } from "@/components/site/WhatWeBuild";
import { HowItWorks } from "@/components/site/HowItWorks";
import { FreeToolsBand } from "@/components/site/FreeToolsBand";
import { ResearchList } from "@/components/site/ResearchList";
import { FloatingStories } from "@/components/site/FloatingStories";
import { CaseProof } from "@/components/site/CaseProof";
import { Studio } from "@/components/site/Studio";
import { TeamWall } from "@/components/site/TeamWall";
import { FoundersStrip } from "@/components/site/FoundersStrip";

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
        <FloatingStories />
        <HowItWorks />
        <FoundersStrip />
        <ResearchList />
        {/* One enquiry form for the whole site: it lives on /contact. This band only leads there. */}
        <Section id="contact" label="Contact" tone="red" pad="compact" cta={false}>
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <Eyebrow className="max-sm:hidden">Contact</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Have a problem worth solving?"
                accent="worth solving?"
                className="max-w-none max-sm:text-[min(5.05vw,1.65rem)] max-sm:whitespace-nowrap sm:mt-2"
              />
              <p className="type-body-lg mt-3 max-w-md text-tone-fg max-sm:hidden">
                Share a few details and we will pick it up from there on WhatsApp.
              </p>
            </div>
            <GetQuoteButton className="shrink-0" />
          </div>
        </Section>
      </main>
      <LandingFooter />
    </div>
  );
}

/** Logos loaded straight away: about what fits across a phone, plus a few more on desktop. */
const EAGER_LOGOS = 6;

/** Plain card: 1024–1099px. Full scene with float chips: 1100px+. Neither mounts on phones. */
const HERO_CARD_QUERY = "(min-width: 1024px) and (max-width: 1099px)";
const HERO_SCENE_QUERY = "(min-width: 1100px)";

function Hero() {
  // Re-subscribe when CmsProvider hydrates from Firestore/local.
  useCmsSnapshot();
  const heroCopy = getHomepage().hero;
  const heroKpis = getHeroKpis(3);
  const logos = getPublishedLogos();
  const [showHeroCard, setShowHeroCard] = useState(false);
  const [showHeroScene, setShowHeroScene] = useState(false);

  useEffect(() => {
    const cardQuery = window.matchMedia(HERO_CARD_QUERY);
    const sceneQuery = window.matchMedia(HERO_SCENE_QUERY);
    const sync = () => {
      setShowHeroCard(cardQuery.matches);
      setShowHeroScene(sceneQuery.matches);
    };
    sync();
    cardQuery.addEventListener("change", sync);
    sceneQuery.addEventListener("change", sync);
    return () => {
      cardQuery.removeEventListener("change", sync);
      sceneQuery.removeEventListener("change", sync);
    };
  }, []);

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

        <MainNav priorityLogo />

        {/* Mobile uses --ds-pad-x so the frosted subtext and stats share the nav pill's side gutter. */}
        <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-end px-[var(--ds-pad-x)] pt-10 pb-6 text-center sm:px-8 md:justify-center md:py-16">
          {/* Soft light wash behind the text, so the red and black swirl in the artwork never runs through a letter. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-3 inset-y-8 -z-10 rounded-[3rem] bg-white/60 blur-2xl sm:inset-x-8 lg:inset-x-[16%] lg:bg-white/45"
          />
          <div className="relative mx-auto w-fit">
            <h1 className="font-display text-[clamp(2.5rem,5vw,4.15rem)] leading-[1.05] font-bold tracking-[-0.035em] text-balance text-black max-md:tracking-[-0.025em]">
              {heroCopy.line1}
              <br />
              {heroCopy.line2}
              <br />
              <span className="text-[#8f0d2c] [text-shadow:0_0_20px_rgba(255,255,255,0.9),0_0_8px_rgba(255,255,255,1),0_1px_0_rgba(255,255,255,0.85)] md:text-[#c0123b] md:[text-shadow:none]">
                {heroCopy.accentLine}
              </span>
            </h1>
          </div>
          <p className="mx-auto mt-5 hidden max-w-xl text-base leading-relaxed text-pretty text-black/85 [text-shadow:0_0_14px_rgba(255,255,255,0.7)] sm:block">
            {heroCopy.subcopy}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-3 gap-y-4 max-md:flex-col">
            <Button href={CONTACT_HREF}>{heroCopy.primaryCtaLabel}</Button>
            <Link
              to="/work"
              className="inline-flex min-h-11 items-center gap-1.5 border-b border-black/70 px-1 text-base font-medium text-black underline-offset-4 transition-colors hover:text-tone-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
            >
              {heroCopy.secondaryCtaLabel}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          {/* Mobile stats: stacked number/label columns. Desktop keeps the baseline row below. */}
          <ul
            aria-label="Track record"
            data-fab-avoid
            className="mt-7 flex w-[90%] max-w-[calc(var(--ds-w-content)*0.9)] items-stretch md:hidden [&>li+li]:border-l [&>li+li]:border-black/15"
          >
            {heroKpis.map((kpi) => (
              <li
                key={kpi.id}
                className="flex min-w-0 flex-1 flex-col items-center justify-center px-1 py-1 text-center"
              >
                <span className="font-display text-[1.625rem] leading-none font-bold tracking-tight text-black">
                  {kpi.value}
                </span>
                <span className="mt-1 text-[0.6875rem] leading-tight whitespace-nowrap text-black/75">
                  {kpi.label}
                </span>
              </li>
            ))}
          </ul>
          <ul
            aria-label="Track record"
            className="mt-6 hidden items-center md:flex [&>li+li]:ml-5 [&>li+li]:border-l [&>li+li]:border-black/15 [&>li+li]:pl-5"
          >
            {heroKpis.map((kpi) => (
              <li key={kpi.id} className="flex items-baseline gap-2">
                <span className="font-display text-3xl leading-none font-bold tracking-tight text-black">
                  {kpi.value}
                </span>
                <span className="text-sm text-black/75">{kpi.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Dashboard only mounts on wide screens, so phones never load its markup or float animations. */}
        {showHeroScene ? <HeroProductScene /> : null}
        {showHeroCard ? <HeroProductCard className="absolute bottom-28 left-6 z-10 w-56" /> : null}

        <div
          data-fab-avoid
          className="relative z-10 mt-auto rounded-b-sheet border-t border-black/5 bg-white px-[var(--ds-pad-x)] py-5"
        >
          <div className="ds-inner flex flex-col gap-4 sm:flex-row sm:items-center">
            <p className="shrink-0 font-display text-lg font-bold tracking-tight text-black sm:border-r sm:border-black/10 sm:pr-5">
              {heroCopy.trustedByLabel}
            </p>
            <div className="logo-marquee min-w-0 flex-1" aria-label="Our clients">
              <ul className="logo-marquee-track">
                {[0, 1].map((copy) =>
                  logos.map((logo, logoIndex) => (
                    <li key={`${copy}-${logo.id}`} aria-hidden={copy === 1 ? true : undefined}>
                      <img
                        {...densitySrc(logo.src)}
                        alt={logo.name}
                        width={logo.w}
                        height={logo.h}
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

/* Footer: dark tone. Brand and contact column, then five link groups (owner brief, Q81 and Q82). Links are 16px with 44px-tall tap targets on phones. */

const FOOTER_LINK =
  "type-body inline-flex min-h-11 min-w-11 items-center py-2 leading-snug text-tone-muted underline-offset-4 transition-colors hover:text-tone-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 lg:min-h-7 lg:py-0.5";
const FOOTER_HEADING = "font-display text-lg font-medium tracking-tight text-tone-fg";

/**
 * One footer link group. Below 640px it is an accordion (closed by default) so the footer stays short;
 * from 640px up the list is always open and the heading is plain text. The links stay in the page
 * either way, so crawlers and screen readers still see them.
 */
function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const listId = useId();

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const sync = () => setWide(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <nav
      aria-label={title}
      className="col-span-2 border-b border-tone-line sm:col-span-1 sm:border-b-0"
    >
      <button
        type="button"
        aria-expanded={wide ? undefined : open}
        aria-controls={wide ? undefined : listId}
        tabIndex={wide ? -1 : undefined}
        onClick={() => setOpen((value) => !value)}
        className={`${FOOTER_HEADING} flex min-h-12 w-full cursor-pointer items-center justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-2 sm:pointer-events-none sm:min-h-0 sm:cursor-default`}
      >
        {title}
        <Plus
          className={`size-5 shrink-0 text-tone-muted transition-transform duration-200 motion-reduce:transition-none sm:hidden ${open ? "rotate-45" : ""}`}
          aria-hidden
        />
      </button>
      <ul id={listId} className={`sm:mt-2 ${open ? "pb-3" : "max-sm:hidden"}`}>
        {children}
      </ul>
    </nav>
  );
}

/**
 * Shown only once the footer is on screen, sitting just above the WhatsApp button.
 * Lives with the footer so it does not appear anywhere else on the page.
 */
function FooterHomeArrow({ aboveWhatsApp }: { aboveWhatsApp: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) return null;

  return createPortal(
    <Link
      to="/"
      hash="top"
      aria-label="Back to home"
      data-site-float
      className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
      style={{
        position: "fixed",
        right: "calc(max(1rem, env(safe-area-inset-right, 0px)) + 0.375rem)",
        bottom: aboveWhatsApp
          ? "calc(max(1rem, env(safe-area-inset-bottom, 0px)) + 4.5rem)"
          : "max(1rem, env(safe-area-inset-bottom, 0px))",
        zIndex: 2147483000,
        display: "flex",
        width: "3rem",
        height: "3rem",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        backgroundColor: "#ffffff",
        color: "#0a0a0a",
        border: "3px solid #ffffff",
        boxShadow: "0 6px 28px rgba(0, 0, 0, 0.35)",
        textDecoration: "none",
      }}
    >
      <ArrowUp aria-hidden className="size-5" />
    </Link>,
    document.body,
  );
}

export function LandingFooter() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onHome = pathname === "/";
  const bottomRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    const node = bottomRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setAtBottom(entry.isIntersecting), {
      threshold: 1,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <footer data-tone="dark" className="p-[var(--ds-gutter)] text-tone-fg">
      <div className="ds-sheet" data-pad="regular">
        <div className="ds-inner">
          <div className="grid grid-cols-2 gap-x-6 gap-y-0 sm:gap-y-10 md:grid-cols-4 xl:grid-cols-[1.9fr_1.1fr_1.4fr_1fr_1fr] xl:gap-x-8">
            <div className="col-span-2 border-b border-tone-line pb-6 sm:border-b-0 sm:pb-0 md:col-span-4 xl:col-span-1">
              <Link to="/" hash="top" aria-label="Admark Digitals" className="mb-3 inline-flex sm:mb-5">
                {/* Same 15 KB WebP as the hero nav. The old PNG was 103 KB and React preloaded it at the top of every load. */}
                <img
                  {...densitySrc(PREVIEW_NAV_LOGO.src)}
                  alt="Admark Digitals"
                  width={PREVIEW_NAV_LOGO.w}
                  height={PREVIEW_NAV_LOGO.h}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto"
                />
              </Link>
              <p className={FOOTER_HEADING}>Office</p>
              <address className="type-body mt-2 text-tone-muted not-italic">
                {OFFICE_ADDRESS.lines.map((line, index) => (
                  <span key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="type-body mt-1 inline-flex min-h-11 items-center gap-1.5 text-tone-fg underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                View on Google Maps
                <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {/* Phones: the contact links wrap in rows instead of one tall column. */}
              <ul className="mt-1 flex flex-wrap gap-x-5 sm:mt-3 sm:block">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    onClick={() => pushContactClick("email", "landing_page")}
                    className={FOOTER_LINK}
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => pushContactClick("whatsapp", "landing_page")}
                    className={FOOTER_LINK}
                  >
                    WhatsApp
                    <span className="sr-only">(opens in a new tab)</span>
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

            <FooterGroup title="Products & Tools">
              {SITE_PRODUCT_LINKS.map((item) => (
                <li key={item.hash}>
                  <Link to="/products" hash={item.hash} className={FOOTER_LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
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
                <Link to="/tools" className={FOOTER_LINK}>
                  All Free Tools
                </Link>
              </li>
            </FooterGroup>

            <FooterGroup title="Services">
              {SITE_SERVICE_LINKS.map((item) => (
                <li key={item.hash}>
                  <Link to={item.to} hash={item.hash} className={FOOTER_LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterGroup>

            <FooterGroup title="Company">
              {SITE_COMPANY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={FOOTER_LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterGroup>

            <FooterGroup title="Legal">
              {SITE_LEGAL_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={FOOTER_LINK}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </FooterGroup>
          </div>

          <div className="mt-6 flex flex-col gap-5 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:border-t sm:border-tone-line sm:pt-6">
            {/* Phones: one line each, sized to stop short of the floating contact button. */}
            <div className="type-caption space-y-1 text-tone-muted max-sm:[&_p]:text-[0.8125rem]">
              {/* The year is read in the browser, so it rolls over on 1 January without a rebuild. */}
              <p>
                © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Admark Digitals.
                All rights reserved.
              </p>
              <p>Udyam Registration No.: {UDYAM_NUMBER}</p>
              <p>
                Updated <time dateTime={SITE_UPDATED}>6 Dec 2026</time>
              </p>
            </div>
            {/* On the home page the phone has the sticky Book/WhatsApp bar, so the footer button is dropped there. */}
            <div className={onHome ? "max-md:hidden" : undefined}>
              <GetQuoteButton className="self-start sm:self-auto" />
            </div>
          </div>
        </div>
      </div>
      <div ref={bottomRef} aria-hidden className="h-px" />
      {atBottom ? <FooterHomeArrow aboveWhatsApp={pathname !== "/contact"} /> : null}
    </footer>
  );
}
