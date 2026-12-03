import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import type { ServicePageItem } from "@/data/service-pages";
import { cn } from "@/lib/utils";

type ServicePageTemplateProps = {
  service: ServicePageItem;
  otherServices: readonly ServicePageItem[];
};

/**
 * 9-section service/product page template matching Product_service_page_template.pdf:
 *  1. Title + Promise (breadcrumb, promise, CTAs, hero visual)
 *  2. What it is
 *  3. Who needs it (4 business types)
 *  4. How it works (4 numbered steps)
 *  5. Built for (client logos + case links)
 *  6. Results (3 stat blocks — rendered when verified numbers are present)
 *  7. Testimonials (this service only — rendered when quotes are present)
 *  8. Image examples ("Real screens" — rendered when screenshots are present)
 *  9. FAQ + CTA
 */
export function ServicePageTemplate({ service, otherServices }: ServicePageTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const hasBuiltFor = service.builtFor.length > 0;
  const hasResults = service.results.length > 0;
  const hasTestimonials = service.testimonials.length > 0;

  return (
    <>
      {/* 1. TITLE + PROMISE */}
      <Section id="overview" label={service.name} tone="light" pad="roomy" cta={false}>
        <nav aria-label="Breadcrumb" className="type-caption mb-6 flex flex-wrap items-center gap-2 text-tone-muted">
          <Link to="/services" className="transition-colors hover:text-tone-fg">
            Services
          </Link>
          <span aria-hidden>/</span>
          <span className="text-tone-fg">{service.name}</span>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <Eyebrow>{service.category}</Eyebrow>
            <Heading
              size="display"
              as="h1"
              text={`${service.name}: ${service.shortLine}`}
              accent={service.name}
              className="mt-4"
            />
            <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">{service.promise}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={CONTACT_HREF}>Get a Quote</Button>
              {hasResults ? (
                <Button variant="secondary" href="#results" arrow={false}>
                  See results
                  <ArrowDown className="size-4" aria-hidden />
                </Button>
              ) : (
                <Button variant="secondary" to="/work">
                  See Our Work
                </Button>
              )}
            </div>
          </div>

          <div className="flex aspect-[16/10] flex-col justify-between rounded-card border border-dashed border-tone-line bg-[#f5f5f6] p-6 sm:p-8">
            <span className="type-caption text-tone-muted">
              {service.category} / {service.name}
            </span>
            <div>
              <p className="type-caption font-medium text-tone-muted">Image placeholder</p>
              <p className="font-display text-2xl font-bold tracking-tight text-tone-fg sm:text-3xl">
                {service.name}
              </p>
              <p className="type-body mt-2 max-w-md text-tone-muted">{service.shortLine}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. WHAT IT IS */}
      <Section id="what-it-is" label="What it is" tone="tint" pad="regular" cta={false}>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <div>
            <Eyebrow>What it is</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text={`What ${service.name} actually does for your team.`}
              accent={service.name}
              className="mt-3"
            />
          </div>
          <div className="space-y-4">
            {service.whatItIs.map((paragraph) => (
              <p key={paragraph} className="type-body-lg text-tone-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* 3. WHO HAS DONE IT */}
      <Section id="who-needs-it" label="Who has done it" tone="light" pad="regular" cta={false}>
        <Eyebrow>Who has done it</Eyebrow>

        <Heading
          size="h2"
          as="h2"
          text="Who it is for"
          accent="for"
          className="mt-3"
        />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {service.whoNeedsIt.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-card border border-tone-line bg-[#f5f5f6] p-6"
            >
              <span className="type-caption font-medium text-tone-accent tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h3 mt-3 text-tone-fg">{item.title}</h3>
              <p className="type-body mt-2 text-tone-muted">{item.line}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 4. HOW IT WORKS */}
      <Section id="how-it-works" label="How it works" tone="dark" pad="roomy" cta={false}>
        <Eyebrow>How it works</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="How we build and roll it out, in four steps."
          accent="four steps."
          className="mt-3 max-w-3xl"
        />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.howItWorks.map((step, idx) => (
              <li
              key={step.title}
              className="flex flex-col rounded-card border border-tone-line bg-white/[0.04] p-6"
            >
              <span className="font-display text-3xl font-bold text-tone-accent tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="type-h3 mt-3 text-tone-fg">{step.title}</h3>
              <p className="type-body mt-2 text-tone-muted">{step.line}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. BUILT FOR */}
      {hasBuiltFor ? (
        <Section id="built-for" label="Who we have built it for" tone="light" pad="regular" cta={false}>
          <Eyebrow>Built for</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Who we have built it for"
            accent="built it for"
            className="mt-3"
          />
          <div
            className={cn(
              "mt-8 grid gap-4 sm:grid-cols-2",
              service.builtFor.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {service.builtFor.map((client) => (
              <a
                key={client.name}
                href={client.caseHref ?? "/work"}
                className="group flex flex-col justify-between gap-4 rounded-card border border-tone-line bg-[#f5f5f6] p-6 transition-colors hover:border-black/30"
              >
                <div>
                  {client.logoSrc ? (
                    <img
                      src={client.logoSrc}
                      alt={client.name}
                      width={client.logoW ?? 160}
                      height={client.logoH ?? 80}
                      loading="lazy"
                      decoding="async"
                      className="mb-4 h-9 w-auto object-contain"
                    />
                  ) : null}
                  <p className="type-body font-semibold text-tone-fg">{client.name}</p>
                  {client.note ? (
                    <p className="type-caption mt-1 text-tone-muted">{client.note}</p>
                  ) : null}
                </div>
                <span className="type-caption inline-flex items-center gap-1 font-medium text-tone-fg group-hover:underline">
                  View work
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </a>
            ))}
          </div>
        </Section>
      ) : null}

      {/* 6. RESULTS */}
      {hasResults ? (
        <Section id="results" label="Results" tone="red" pad="regular" cta={false}>
          <Eyebrow>Results</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={service.resultsTitle?.text ?? "Measured outcomes from real deployments."}
            accent={service.resultsTitle?.accent ?? "real deployments."}
            className="mt-3"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {service.results.map((item) => (
              <div
                key={`${item.number}-${item.client}`}
                className="rounded-card border border-tone-line bg-black/15 p-6"
              >
                <p className="font-display text-4xl font-bold tracking-tight text-tone-fg tabular-nums sm:text-5xl">
                  {item.number}
                </p>
                <p className="type-body mt-3 font-medium text-tone-fg">{item.label}</p>
                <p className="type-caption mt-1 text-tone-muted">{item.client}</p>
              </div>
            ))}
          </div>
        </Section>
      ) : null}

      {/* 7. TESTIMONIALS (this product/service only) */}
      {hasTestimonials ? (
        <Section id="testimonials" label="Testimonials" tone="tint" pad="regular" cta={false}>
          <Eyebrow>Client feedback</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="What clients say about it."
            accent="clients say"
            className="mt-3"
          />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {service.testimonials.map((item) => (
              <figure
                key={item.quote}
                className="flex flex-col justify-between rounded-card border border-tone-line bg-white p-6 sm:p-8"
              >
                <blockquote className="type-body-lg text-tone-fg">“{item.quote}”</blockquote>
                <figcaption className="type-caption mt-6 text-tone-muted">
                  <span className="font-semibold text-tone-fg">{item.author}</span> · {item.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      ) : null}

      {/* 8. IMAGE PLACEHOLDER (real screens come back later) */}
      <Section id="screens" label="Real screens" tone="light" pad="regular" cta={false}>
        <Eyebrow>Real screens</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Examples we have shipped."
          accent="shipped."
          className="mt-3"
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {["01", "02", "03"].map((slot) => (
            <div
              key={slot}
              className="flex aspect-[16/10] flex-col justify-between rounded-card border border-dashed border-tone-line bg-[#f5f5f6] p-6"
            >
              <span className="type-caption font-medium text-tone-accent tabular-nums">{slot}</span>
              <p className="type-caption text-tone-muted">Image placeholder</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 9. FAQ + CTA */}
      <Section
        id="faq"
        label="FAQ and next steps"
        tone="tint"
        pad="roomy"
        cta={false}
      >
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Common questions."
              accent="questions."
              className="mt-3"
            />
            <div className="mt-6 divide-y divide-tone-line border-y border-tone-line">
              {service.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `service-faq-panel-${idx}`;
                const btnId = `service-faq-btn-${idx}`;
                return (
                  <div key={item.q}>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="type-body-lg font-medium text-tone-fg">{item.q}</span>
                      <Plus
                        aria-hidden
                        className={cn(
                          "size-5 shrink-0 text-tone-accent transition-transform duration-200",
                          isOpen && "rotate-45",
                        )}
                      />
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className={cn(
                        "grid transition-[grid-template-rows,visibility] duration-200",
                        isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="type-body pb-5 text-tone-muted">{item.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div data-tone="red" className="rounded-card bg-tone-bg p-7 text-tone-fg sm:p-9">
            <Eyebrow>Start here</Eyebrow>
            <h2 className="type-h2 mt-3 text-tone-fg">
              Want {service.name} for your business?
            </h2>
            <p className="type-body mt-3 text-tone-muted">
              Tell us what your team is managing today and we will scope the right build with you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={CONTACT_HREF}>Get a Quote</Button>
              <Button variant="secondary" to="/services">
                All services
              </Button>
            </div>
          </div>
        </div>

        {/* Explore other services */}
        <div className="mt-14 border-t border-tone-line pt-8">
          <p className="type-caption mb-4 font-medium text-tone-muted">Other services</p>
          <div className="flex flex-wrap gap-2.5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to="/services/$slug"
                params={{ slug: other.slug }}
                className="type-caption inline-flex min-h-11 items-center gap-1.5 rounded-full border border-tone-line bg-white px-4 text-tone-fg transition-colors hover:border-black/40"
              >
                {other.name}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
