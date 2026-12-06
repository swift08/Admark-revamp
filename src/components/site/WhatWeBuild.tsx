import { X } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import {
  BillingMock,
  CrmMock,
  ErpMock,
  SitesMock,
  WhatsAppMock,
} from "@/components/site/WhatWeBuildMockups";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getPublishedServiceBySlug } from "@/cms/public";
import { PREVIEW_PRODUCTS } from "@/data/preview-landing";
import { useAutoScroll } from "@/lib/auto-scroll";
import { cn } from "@/lib/utils";

type Tab = {
  id: string;
  label: string;
  /** One-line outcome. */
  outcome: string;
  points: readonly [string, string, string];
  /** Service page the "Open this service" button goes to. */
  slug: string;
  /** What the mockup shows, read out in place of the (decorative) mockup text. */
  description: string;
  mockup: ReactNode;
};

function buildTabs(): Tab[] {
  return [
    {
      id: "erp",
      label: "ERP",
      outcome: PREVIEW_PRODUCTS[0].line,
      points: [
        "Live stock with low-stock alerts",
        "Orders, jobs and dispatch in one view",
        "Daily and monthly reports, no spreadsheet",
      ],
      slug: "erp",
      description:
        "Sample ERP dashboard with order and revenue tiles, a weekly revenue and orders chart, and a recent orders table.",
      mockup: <ErpMock />,
    },
    {
      id: "crm",
      label: "CRM",
      outcome: PREVIEW_PRODUCTS[1].line,
      points: [
        "Every lead in one pipeline",
        "Follow-up reminders that do not slip",
        "Full history for each customer",
      ],
      slug: "crm",
      description:
        "Sample CRM pipeline with four stages, from new leads to won deals, and a lead card in each.",
      mockup: <CrmMock />,
    },
    {
      id: "billing",
      label: "Billing",
      outcome: PREVIEW_PRODUCTS[2].line,
      points: [
        "GST-ready invoices in seconds",
        "Receipts and dues tracked per customer",
        "Monthly books ready for your accountant",
      ],
      slug: "billing-accounting",
      description:
        "Sample GST tax invoice with rupee line items, a subtotal, an 18 percent GST row and a total.",
      mockup: <BillingMock />,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      outcome:
        getPublishedServiceBySlug("whatsapp-automation")?.shortLine ??
        "Automate sales, bookings and customer support on WhatsApp.",
      points: [
        "Order and booking confirmations",
        "Instant answers to common questions",
        "Hand-off to your team when needed",
      ],
      slug: "whatsapp-automation",
      description: "Sample WhatsApp chat where a customer places an order, confirms it and pays.",
      mockup: <WhatsAppMock />,
    },
    {
      id: "sites",
      label: "Websites & apps",
      outcome: [
        getPublishedServiceBySlug("websites")?.shortLine ??
          "Modern, fast and conversion-focused websites for growing businesses.",
        getPublishedServiceBySlug("mobile-apps")?.shortLine ??
          "Custom mobile apps for your business and customers.",
      ].join(" "),
      points: [
        "Fast, mobile-first websites",
        "Custom apps for staff and customers",
        "Built to turn visits into enquiries",
      ],
      slug: "websites",
      description:
        "Sample website in a browser frame next to a phone showing a customer orders app.",
      mockup: <SitesMock />,
    },
  ];
}

export function WhatWeBuild() {
  useCmsSnapshot();
  const tabs = buildTabs();
  const [index, setIndex] = useState(0);
  const [popupOpen, setPopupOpen] = useState(false);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDialogElement>(null);
  const active = tabs[index] ?? tabs[0]!;

  useEffect(() => {
    const dialog = popup.current;
    if (!popupOpen || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [popupOpen]);

  // On phones/tablets the pills scroll sideways. Bring the chosen pill into view without moving the page.
  useEffect(() => {
    const list = mobileListRef.current;
    const tab = list?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({
      left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [index]);

  const onKeyDown = (prefix: "svc-tab" | "svc-pill") => (event: KeyboardEvent<HTMLDivElement>) => {
    const last = tabs.length - 1;
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight")
      next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft")
      next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setIndex(next);
    document.getElementById(`${prefix}-${tabs[next].id}`)?.focus();
  };

  return (
    // cta={false}: both "Open this service" and "Start a Project" live side-by-side inside the active tab panel.
    <Section id="services" label="Services" tone="tint" pad="compact" cta={false}>
      {/* Heading and "See all services" sit on one row, including on a phone. */}
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <Eyebrow className="max-sm:hidden">17+ services</Eyebrow>
          <Heading
            size="h1"
            as="h2"
            text="What we build, for businesses."
            accent="for businesses"
            className="max-w-4xl max-sm:text-[min(4vw,1.15rem)] max-sm:leading-[1.15] sm:mt-2"
          />
        </div>
        <Button variant="secondary" to="/services" arrow className="shrink-0 max-sm:px-3 max-sm:text-[0.75rem]">
          See all services
        </Button>
      </div>

      {/* Content grid: 12 columns on desktop (5 left rail / 7 right stage), equal height via items-stretch */}
      <div className="mt-4 grid gap-6 sm:mt-5 lg:mt-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* LEFT RAIL (5 cols on desktop) */}
        <div className="flex min-w-0 flex-col lg:col-span-5">
          {/* Desktop: the tablist holds only the tabs. Panels are siblings, ordered to sit under their tab. */}
          <div
            onKeyDown={onKeyDown("svc-tab")}
            className="hidden flex-1 flex-col border-y border-tone-line lg:flex"
          >
            <div role="tablist" aria-label="What we build" aria-orientation="vertical" className="contents">
              {tabs.map((tab, tabIndex) => {
                const on = tabIndex === index;
                const tabId = `svc-tab-${tab.id}`;
                const panelId = `svc-panel-${tab.id}`;
                return (
                  <button
                    key={tab.id}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={panelId}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setIndex(tabIndex)}
                    style={{ order: tabIndex * 2 }}
                    className={cn(
                      "group flex w-full cursor-pointer items-center py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2",
                      tabIndex > 0 && "border-t border-tone-line",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex w-[15.5rem] shrink-0 items-center justify-between rounded-full px-5 py-2 font-display text-[clamp(1.25rem,1.45vw,1.6rem)] leading-[1.15] tracking-[-0.03em] transition-colors duration-200 motion-reduce:transition-none",
                        on
                          ? "bg-brand-red text-white shadow-sm"
                          : "border border-black/15 bg-white text-tone-fg group-hover:border-black/35",
                      )}
                    >
                      <span className="truncate">{tab.label}</span>
                      <span
                        className={cn(
                          "ml-2 size-2 shrink-0 rounded-full transition-opacity duration-200 motion-reduce:transition-none",
                          on
                            ? "bg-white opacity-100"
                            : "bg-brand-red opacity-0 group-hover:opacity-60",
                        )}
                        aria-hidden
                      />
                    </span>
                  </button>
                );
              })}
            </div>
            {tabs.map((tab, tabIndex) => {
              const on = tabIndex === index;
              const tabId = `svc-tab-${tab.id}`;
              const panelId = `svc-panel-${tab.id}`;
              return (
                  <div
                    key={panelId}
                    id={panelId}
                    role="tabpanel"
                    aria-labelledby={tabId}
                    aria-hidden={!on}
                    style={{ order: tabIndex * 2 + 1 }}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none",
                      on
                        ? "visible flex-1 grid-rows-[1fr] opacity-100"
                        : "invisible grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-3 pb-2 pl-2">
                        <p className="type-body max-w-[46ch] text-tone-fg">{tab.outcome}</p>
                        <ul className="mt-3 grid gap-1.5">
                          {tab.points.map((point) => (
                            <li
                              key={point}
                              className="type-caption flex items-start gap-2.5 text-tone-muted"
                            >
                              <i
                                className="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-tone-accent"
                                aria-hidden
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="ds-btn-row mt-4">
                          <Button to="/services/$slug" params={{ slug: tab.slug }}>
                            Open this service
                          </Button>
                          <Button variant="secondary" href={CONTACT_HREF} arrow={false}>
                            Book a Free Consultation
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
              );
            })}
          </div>

          {/* Mobile & tablet (<1024px): snap-scrolling pill row + active panel directly underneath */}
          <div className="lg:hidden">
            <div
              ref={mobileListRef}
              role="tablist"
              aria-label="What we build"
              onKeyDown={onKeyDown("svc-pill")}
              className="-mx-[var(--ds-pad-x)] flex gap-2 overflow-x-auto px-[var(--ds-pad-x)] [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
            >
              {tabs.map((tab, tabIndex) => {
                const on = tabIndex === index;
                return (
                  <button
                    key={tab.id}
                    id={`svc-pill-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="svc-mobile-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => {
                      setIndex(tabIndex);
                      if (window.matchMedia("(max-width: 767px)").matches) setPopupOpen(true);
                    }}
                    className={cn(
                      "type-body inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-full border px-5 whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none",
                      on
                        ? "border-brand-red bg-brand-red text-white"
                        : "border-black/15 bg-white text-tone-fg hover:border-black/40",
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              id="svc-mobile-panel"
              role="tabpanel"
              aria-labelledby={`svc-pill-${active.id}`}
              className="mt-3 max-md:hidden sm:mt-5"
            >
              <div key={active.id} className="ds-enter">
                <p className="type-body-lg max-w-[55ch] text-tone-fg">{active.outcome}</p>
                <ul className="mt-4 grid gap-2 max-sm:hidden">
                  {active.points.map((point) => (
                    <li key={point} className="type-body flex items-start gap-2.5 text-tone-muted">
                      <i
                        className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-tone-accent"
                        aria-hidden
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="ds-btn-row mt-3 sm:mt-5">
                  <Button
                    to="/services/$slug"
                    params={{ slug: active.slug }}
                    className="w-full sm:w-auto"
                  >
                    Open this service
                  </Button>
                  <Button
                    variant="secondary"
                    href={CONTACT_HREF}
                    arrow={false}
                    className="w-full max-sm:hidden sm:w-auto"
                  >
                    Book a Free Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {popupOpen ? (
          <dialog
            ref={popup}
            data-tone="light"
            aria-labelledby="svc-popup-title"
            onClose={() => setPopupOpen(false)}
            onClick={(event) => {
              // A click on the dimmed backdrop lands on the dialog element itself.
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}
            className="m-auto max-h-[90svh] w-[min(94vw,28rem)] overflow-y-auto rounded-card bg-tone-bg p-4 text-tone-fg shadow-2xl backdrop:bg-black/60 md:hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <h3
                id="svc-popup-title"
                className="font-display text-2xl leading-tight font-medium tracking-tight"
              >
                {active.label}
              </h3>
              <button
                type="button"
                aria-label="Close"
                onClick={() => popup.current?.close()}
                className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <p className="type-body mt-1 text-tone-muted">{active.outcome}</p>
            <div
              role="img"
              aria-label={active.description}
              className="@container relative isolate mt-3 flex max-h-[min(22rem,48svh)] min-w-0 flex-col overflow-hidden rounded-2xl bg-[#0a0a0a] p-3 [mask-image:linear-gradient(to_bottom,#000_calc(100%_-_2.5rem),transparent)]"
            >
              <div aria-hidden className="flex min-w-0 flex-col">
                {active.mockup}
              </div>
            </div>
            <Button to="/services/$slug" params={{ slug: active.slug }} className="mt-4 w-full">
              Open this service
            </Button>
          </dialog>
        ) : null}

        {/* RIGHT STAGE (7 cols on desktop): fixed-size stacked crossfade, equal height to left rail */}
        <div
          role="img"
          aria-label={active.description}
          // Phones skip the decorative dashboard preview (about 700px of scrolling); the tabs, copy and buttons stay.
          className="@container relative isolate flex min-w-0 flex-col overflow-hidden rounded-[1.75rem] bg-[#0a0a0a] p-3 max-md:hidden sm:p-4 lg:col-span-7 lg:h-full"
        >
          <div
            className="pointer-events-none absolute -top-24 -right-16 size-72 rounded-full bg-brand-red/25 blur-3xl"
            aria-hidden
          />
          <div className="relative grid flex-1 grid-cols-[minmax(0,1fr)]" aria-hidden>
            {tabs.map((tab, tabIndex) => (
              <div
                key={tab.id}
                className={cn(
                  "col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col transition-opacity duration-300",
                  tabIndex === index ? "opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                {tab.mockup}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
