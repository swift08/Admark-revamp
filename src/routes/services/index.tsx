import { createFileRoute, Link } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { buildServicePickerCategories, type ServicePickerCategory } from "@/lib/cms-services";
import type { ServicePillarId } from "@/data/service-pages";
import { useAutoScroll } from "@/lib/auto-scroll";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/services/")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("services");
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: "https://www.admarkdigitals.com/services" },
        ...ogImageTags(
          "Admark Digitals services: ERP, CRM, WhatsApp automation and business technology",
          OG_IMAGE.services,
        ),
      ],
      links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/services" }],
    };
  },
  component: ServicesIndexPage,
});

function getServiceCategories(): ServicePickerCategory[] {
  return buildServicePickerCategories();
}

function buildServicesSchema() {
  const services = getServiceCategories().flatMap((category) =>
    category.services.map((service) => ({
      name: service.name,
      url: absoluteUrl(service.href),
      description: service.description,
    })),
  );
  const listId = `${absoluteUrl("/services")}#itemlist`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "CollectionPage",
          path: "/services",
          name: getPageSeo("services").title,
          description: getPageSeo("services").description,
        }),
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Admark Digitals services",
        numberOfItems: services.length,
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            url: service.url,
            provider: orgRef(),
            areaServed: [
              { "@type": "City", name: "Mysuru" },
              { "@type": "Country", name: "India" },
            ],
          },
        })),
      },
    ],
  };
}

const SELECTED_WORK = [
  {
    client: "Trust & Hope Radiology",
    outcome: "₹2L+ monthly savings · 80% less manual work",
    summary: "Custom hospital management system replacing scattered reports.",
    href: "/work/trust-and-hope",
  },
  {
    client: "Safe Wheels Group",
    outcome: "Paper dependency removed",
    summary: "Digital operations roadmap and custom systems for branch and driver workflows.",
    href: "/work#case-studies",
  },
  {
    client: "Srivatsanka Events",
    outcome: "No more lost leads",
    summary: "WhatsApp lead bot connected directly into a custom CRM.",
    href: "/work#case-studies",
  },
] as const;

function parseCategoryHash(hash: string): ServicePillarId | null {
  const clean = hash.replace(/^#/, "").replace(/^(group|pillar)-/, "");
  const found = getServiceCategories().find((cat) => cat.id === clean);
  return found ? found.id : null;
}

function ServicesIndexPage() {
  // Re-read the categories when the CMS hydrates, so published/unpublished edits show up.
  // Subscribe so the categories update when the CMS hydrates or changes.
  useCmsSnapshot();
  const serviceCategories = getServiceCategories();
  const [activeId, setActiveId] = useState<ServicePillarId>("build");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabListRef = useRef<HTMLDivElement>(null);
  const workRowRef = useRef<HTMLDivElement>(null);
  useAutoScroll(tabListRef);
  useAutoScroll(workRowRef);

  useEffect(() => {
    // Category hashes such as #operate are not element ids, so the browser cannot scroll to them.
    // Select the tab and bring the picker into view ourselves.
    const syncFromHash = () => {
      const parsed = parseCategoryHash(window.location.hash);
      if (!parsed) return;
      setActiveId(parsed);
      document.getElementById("services-picker")?.scrollIntoView({ block: "start" });
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const selectCategory = (id: ServicePillarId) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const total = serviceCategories.length;
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % total;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + total) % total;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = total - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      const next = serviceCategories[nextIndex];
      selectCategory(next.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <>
      <JsonLd data={buildServicesSchema()} />
      <PageShell>
        {/* 01. COMPACT HERO (~40svh at desktop) */}
        <Section
          id="services-hero"
          label="Services overview"
          tone="light"
          pad="compact"
          cta={false}
          className="py-[clamp(1.75rem,3.6svh,2.75rem)]"
        >
          {/*
           * Desktop: the card shares the heading's grid row, so its top and bottom edges
           * line up with the heading block. Mobile: single column in reading order.
           */}
          <Breadcrumbs items={[{ label: "Services", path: "/services" }]} />
          <div className="grid lg:grid-cols-12 lg:gap-x-8">
            <div className="mb-2.5 max-sm:hidden lg:col-span-8 lg:row-start-1">
              <Eyebrow>Services</Eyebrow>
            </div>

            <Heading
              size="h1"
              as="h1"
              text="Business technology, automation, and intelligent systems."
              accent="intelligent systems."
              className="max-w-3xl lg:col-span-8 lg:row-start-2"
            />

            <p className="type-body-lg mt-3 max-w-xl text-tone-muted lg:col-span-8 lg:row-start-3">
              Practical software, automation, and AI built to solve real operational problems.
            </p>

            {/* Phones: the picker is right below and the page ends with the same ask, so not three times. */}
            <aside className="mt-4 flex flex-col justify-center rounded-card border border-tone-line bg-[#f5f5f6] px-4 py-3 max-sm:hidden sm:mt-6 sm:px-6 sm:py-4 lg:col-span-4 lg:col-start-9 lg:row-start-2 lg:mt-0 lg:self-stretch">
              <p className="font-display text-lg font-semibold tracking-tight text-tone-fg">
                Not sure where to start?
              </p>
              <p className="type-caption mt-1.5 text-tone-muted max-sm:hidden">
                Tell us the problem, we&apos;ll point you to the right service.
              </p>
              <div className="mt-2.5 sm:mt-4">
                <Button href={CONTACT_HREF}>Get a recommendation</Button>
              </div>
            </aside>
          </div>
        </Section>

        {/* 02. INTERACTIVE SERVICE PICKER (replaces intent cards + All services directory) */}
        <Section
          id="services-picker"
          label="What are you trying to solve"
          tone="dark"
          pad="compact"
          cta={false}
          className="scroll-mt-24 py-[clamp(1.75rem,3.6svh,2.75rem)]"
        >
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow className="max-sm:hidden">Start here</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="What are you trying to solve?"
                accent="trying to solve?"
                className="sm:mt-2"
              />
            </div>
            <p className="type-caption text-tone-muted max-sm:hidden">
              Pick a goal to explore matching services.
            </p>
          </div>

          {/* Tab row: horizontal scroll under 1024px, 5-col grid at lg+ */}
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Service categories"
            className="-mx-[var(--ds-pad-x)] mt-3 flex scroll-px-[var(--ds-pad-x)] gap-2.5 sm:mt-5 overflow-x-auto px-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] max-lg:[mask-image:linear-gradient(to_right,#000_calc(100%_-_2.5rem),transparent)] lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {serviceCategories.map((category, index) => {
              const isActive = category.id === activeId;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={(event) => {
                    selectCategory(category.id);
                    event.currentTarget.scrollIntoView({
                      inline: "nearest",
                      block: "nearest",
                      behavior: "smooth",
                    });
                  }}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={cn(
                    "flex min-h-11 w-auto shrink-0 cursor-pointer flex-col items-start rounded-2xl border px-4 py-2.5 text-left max-lg:whitespace-nowrap lg:py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:w-auto lg:min-w-0",
                    isActive
                      ? "border-white bg-white text-[#0a0a0a]"
                      : "border-white/20 bg-transparent text-tone-fg hover:border-white/45 hover:bg-white/[0.06]",
                  )}
                >
                  <span className="font-display text-base font-semibold tracking-tight">
                    {category.label}
                  </span>
                  <span
                    className={cn(
                      "type-caption mt-1 font-medium max-sm:hidden",
                      isActive ? "text-black/75" : "text-white/75",
                    )}
                  >
                    {category.intentLine}
                  </span>
                </button>
              );
            })}
          </div>

          {/*
           * All 5 panels stay mounted in the same CSS Grid cell (col-start-1 row-start-1) so:
           * 1. Every service <Link> remains in the DOM for search engines.
           * 2. The container height stays locked to the tallest category — zero page jump on tab switch.
           */}
          <div className="mt-3 grid sm:mt-5">
            {serviceCategories.map((category) => {
              const isActive = category.id === activeId;
              return (
                <div
                  key={category.id}
                  id={`panel-${category.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${category.id}`}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={cn(
                    "col-start-1 row-start-1 grid gap-3 transition-opacity sm:gap-5 duration-200 motion-reduce:transition-none lg:grid-cols-12 lg:items-start",
                    isActive
                      ? "visible z-10 opacity-100"
                      : "pointer-events-none invisible z-0 opacity-0",
                  )}
                >
                  {/* Left 4 cols: category summary + CTA */}
                  <div className="flex flex-col justify-between gap-3 rounded-card border border-white/15 bg-white/[0.04] p-4 sm:gap-5 sm:p-6 lg:col-span-4 lg:h-full">
                    <div>
                      <p className="type-caption font-medium text-tone-accent-text">
                        {category.label}
                      </p>
                      <p className="type-body mt-1.5 text-tone-fg sm:type-body-lg sm:mt-2">
                        {category.summary}
                      </p>
                    </div>
                    <div className="max-sm:hidden">
                      <Button
                        href={CONTACT_HREF}
                        className={isActive ? undefined : "pointer-events-none"}
                      >
                        Book a Free Consultation
                      </Button>
                    </div>
                  </div>

                  {/* Right 8 cols: bento service grid (no orphan slots for 1, 3, 4, or 5 items) */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-8">
                    {category.services.map((service) => (
                      <Link
                        key={service.slug}
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        tabIndex={isActive ? undefined : -1}
                        className={cn(
                          "ds-lift group flex min-h-11 flex-col justify-between gap-2 rounded-card border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                          service.featured
                            ? "col-span-2 border-white/25 bg-white/[0.08] p-4 hover:border-white/50 hover:bg-white/[0.12] sm:p-6"
                            : "border-tone-line bg-white/[0.04] p-4 hover:border-white/35 hover:bg-white/[0.08] sm:p-5",
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3
                            className={cn(
                              "font-display font-medium tracking-tight text-tone-fg",
                              service.featured ? "text-lg sm:text-xl" : "text-base sm:text-lg",
                            )}
                          >
                            {service.name}
                          </h3>
                          <ArrowUpRight
                            className="mt-0.5 size-4 shrink-0 text-white/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                            aria-hidden
                          />
                        </div>
                        <p className="type-caption text-white/75 max-sm:hidden">
                          {service.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="type-caption mt-3 text-tone-muted max-sm:hidden sm:mt-5">
            Can&apos;t find it?{" "}
            <a
              href={CONTACT_HREF}
              className="font-medium text-white underline decoration-brand-red underline-offset-4 transition-colors hover:text-white/85"
            >
              Tell us what you need
            </a>
          </p>
        </Section>

        {/* 03. SELECTED WORK (compact, tint tone so it doesn't stack dark-on-dark) */}
        <Section id="selected-work" label="Selected work" tone="tint" pad="compact" cta={false}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow className="max-sm:hidden">Selected work</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Systems running in real businesses."
                accent="real businesses."
                className="sm:mt-2"
              />
            </div>
            <Button variant="secondary" to="/work">
              See all work
            </Button>
          </div>

          {/* Phones: one slowly moving row. From 768px: three columns. */}
          <div
            ref={workRowRef}
            className="mt-3 -mr-[var(--ds-pad-x)] flex gap-3 sm:mt-5 overflow-x-auto pr-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] md:mr-0 md:grid md:grid-cols-3 md:overflow-visible md:pr-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {SELECTED_WORK.map((item) => (
              <a
                key={item.client}
                href={item.href}
                className="ds-lift group flex w-[78%] shrink-0 flex-col justify-between gap-3 rounded-card border border-tone-line bg-white p-4 transition-colors hover:border-black/40 sm:p-5 md:w-auto"
              >
                <div>
                  <p className="type-caption font-medium text-tone-accent-text">{item.outcome}</p>
                  <h3 className="mt-1.5 font-display text-lg font-medium tracking-tight text-tone-fg">
                    {item.client}
                  </h3>
                  <p className="type-caption mt-1 text-tone-muted">{item.summary}</p>
                </div>
                <span className="type-caption inline-flex items-center gap-1 font-medium text-tone-fg group-hover:underline">
                  View work
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </Section>

        {/* 04. FINAL CTA (red banner, h2 scale + secondary WhatsApp button) */}
        <Section id="services-cta" label="Get a quote" tone="red" pad="compact" cta={false}>
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <Eyebrow className="max-sm:hidden">Business first, technology second</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="You bring the business problem. We build the technology around it."
                accent="technology around it."
                className="max-w-2xl max-sm:text-[min(5.4vw,1.5rem)] sm:mt-2"
              />
            </div>
            <div className="shrink-0">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
            </div>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
