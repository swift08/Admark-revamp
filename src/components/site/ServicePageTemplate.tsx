import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MobileDisclosure } from "@/components/site/MobileDisclosure";
import { MobileRow, ROW_ITEM } from "@/components/site/MobileRow";
import { ModulesTable } from "@/components/site/ModulesTable";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import type { ServicePageItem } from "@/data/service-pages";
import { cn } from "@/lib/utils";

type ServicePageTemplateProps = {
  service: ServicePageItem;
  otherServices: readonly (
    | { name: string; slug: string; to?: undefined }
    | { name: string; to: "/services"; slug?: undefined }
  )[];
};

const LIST_ITEM = "type-body flex items-start gap-2.5 text-tone-muted";
const CARD = "rounded-card border border-tone-line bg-white p-4 sm:p-7";

/**
 * Service and product page template. Sections 1 to 4 and 9 are on every page. The other sections
 * appear only when the page's data supplies them, so a page never shows an empty placeholder.
 */
export function ServicePageTemplate({ service, otherServices }: ServicePageTemplateProps) {
  const hasBuiltFor = service.builtFor.length > 0;
  const hasResults = service.results.length > 0;
  const hasTestimonials = service.testimonials.length > 0;
  const steps = service.howItWorks;

  return (
    <>
      {/* 1. TITLE + PROMISE */}
      <Section id="overview" label={service.name} tone="light" pad="roomy" cta={false}>
        <Breadcrumbs
          items={[
            { label: "Services", path: "/services" },
            { label: service.name, path: `/services/${service.slug}` },
          ]}
        />

        <div className="max-w-3xl">
          <div>
            <Eyebrow>{service.category}</Eyebrow>
            <Heading
              size="display"
              as="h1"
              text={service.h1?.text ?? service.name}
              accent={service.h1?.accent ?? service.name}
              className="mt-4"
            />
            {/* The one-line description is a subtitle, not part of the heading. */}
            <p className="type-body-lg mt-4 max-w-2xl font-medium text-tone-fg">
              {service.shortLine}
            </p>
            <p className="type-body mt-3 max-w-2xl text-tone-muted">{service.promise}</p>
            {service.buildStatus ? (
              <div className="mt-6 max-w-2xl rounded-card border border-tone-line bg-white p-4 sm:p-5">
                <p className="type-caption font-medium text-tone-fg">{service.buildStatus.label}</p>
                <p className="type-body mt-1 text-tone-muted">{service.buildStatus.note}</p>
              </div>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              {hasResults ? (
                <Button variant="secondary" href="#results" arrow={false}>
                  See results
                  <ArrowDown className="size-4" aria-hidden />
                </Button>
              ) : hasBuiltFor ? (
                <Button variant="secondary" href="#built-for" arrow={false}>
                  Who we built it for
                  <ArrowDown className="size-4" aria-hidden />
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </Section>

      {/* 2. WHAT IT IS */}
      {service.whatItIs.length > 0 ? (
        <Section id="what-it-is" label="What it is" tone="tint" pad="regular" cta={false}>
          <div className="grid items-start gap-4 sm:gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
            <div>
              <Eyebrow className="max-sm:hidden">What it is</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text={`What ${service.name} actually does for your team.`}
                accent={service.name}
                className="sm:mt-3"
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
      ) : null}

      {/* 2b. PROBLEMS */}
      {service.problems ? (
        <Section id="problems" label="Problems it solves" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Problems it solves</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={service.problems.title}
            accent={service.problems.accent}
            className="sm:mt-3"
          />
          <MobileRow as="ul" className="mt-4 sm:mt-8" desktopClassName="sm:grid sm:grid-cols-2">
            {service.problems.items.map((item) => (
              <li
                key={item}
                className={cn(
                  "rounded-card border border-tone-line bg-[#f5f5f6] p-4 sm:p-5",
                  ROW_ITEM,
                )}
              >
                <p className="type-body text-tone-fg">&ldquo;{item}&rdquo;</p>
              </li>
            ))}
          </MobileRow>
        </Section>
      ) : null}

      {/* 3. WHO IT IS FOR */}
      {service.whoNeedsIt.length > 0 ? (
        <Section id="who-needs-it" label="Who it is for" tone="tint" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Who it is for</Eyebrow>
          <Heading size="h2" as="h2" text="Who needs it." accent="needs it." className="sm:mt-3" />
          <MobileRow
            className="mt-4 sm:mt-8"
            desktopClassName={cn(
              "sm:grid sm:grid-cols-2 sm:gap-4",
              service.whoNeedsIt.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {service.whoNeedsIt.map((item, idx) => (
              <div
                key={item.title}
                className={cn(
                  "rounded-card border border-tone-line bg-[#f5f5f6] p-4 sm:p-6",
                  ROW_ITEM,
                )}
              >
                <span className="type-caption font-medium text-tone-accent-text tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="type-h3 mt-3 text-tone-fg">{item.title}</h3>
                <p className="type-body mt-2 text-tone-muted">{item.line}</p>
              </div>
            ))}
          </MobileRow>
          {service.decisionMakers ? (
            <p className="type-body mt-4 text-tone-muted sm:mt-8">
              <span className="font-medium text-tone-fg">Typical decision-makers: </span>
              {service.decisionMakers}
            </p>
          ) : null}
        </Section>
      ) : null}

      {/* 4. HOW IT WORKS */}
      {steps.length > 0 ? (
        <Section id="how-it-works" label="How it works" tone="dark" pad="roomy" cta={false}>
          <Eyebrow className="max-sm:hidden">How it works</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={service.processHeading?.text ?? "How we build and roll it out, in four steps."}
            accent={service.processHeading?.accent ?? "four steps."}
            className="max-w-3xl sm:mt-3"
          />
          {/* Phones: one moving row of step cards, so nine steps don't fill nine screens. */}
          <MobileRow
            as="ol"
            className="mt-4 sm:mt-10"
            desktopClassName="sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          >
            {steps.map((step, idx) => (
              <li
                key={step.title}
                className="flex flex-col rounded-card border border-tone-line bg-white/[0.04] p-4 max-sm:w-[72%] max-sm:shrink-0 sm:p-6"
              >
                <span className="font-display text-xl font-bold text-tone-accent tabular-nums sm:text-3xl">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="type-h3 mt-1 text-tone-fg sm:mt-3">{step.title}</h3>
                <p className="type-body mt-2 text-tone-muted">{step.line}</p>
                {step.points ? (
                  <ul className="type-caption mt-4 space-y-2 text-tone-muted">
                    {step.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-1.5 size-1 shrink-0 rounded-full bg-tone-accent"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {step.responsible ? (
                  <p className="type-caption mt-auto pt-4 text-tone-fg">
                    <span className="font-medium">Responsible:</span> {step.responsible}
                  </p>
                ) : null}
              </li>
            ))}
          </MobileRow>
        </Section>
      ) : null}

      {/* 4b. SCOPE: what is included and what is not */}
      {service.scope ? (
        <Section id="scope" label="What is included" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">What is included</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="What is included, and what is not."
            accent="is not."
            className="sm:mt-3"
          />
          <p className="type-body-lg mt-5 max-w-3xl text-tone-muted">{service.scope.intro}</p>
          <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <div className="grid gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {service.scope.included.map((group, groupIdx) => (
                <details
                  key={group.title}
                  open={groupIdx === 0}
                  className={cn(CARD, "group self-start")}
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                    <h3 className="type-h3 text-tone-fg">
                      {group.title}{" "}
                      <span className="type-caption font-normal text-tone-muted">
                        ({group.items.length})
                      </span>
                    </h3>
                    <ChevronDown
                      className="size-5 shrink-0 text-tone-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
                      aria-hidden
                    />
                  </summary>
                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li key={item} className={LIST_ITEM}>
                        <Check className="mt-1 size-4 shrink-0 text-tone-fg" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            <details className="group self-start rounded-card border border-tone-line bg-[#f5f5f6] p-4 sm:p-7">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 [&::-webkit-details-marker]:hidden">
                <h3 className="type-h3 text-tone-fg">Not included, unless agreed in the project</h3>
                <ChevronDown
                  className="size-5 shrink-0 text-tone-muted transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden
                />
              </summary>
              <ul className="mt-4 space-y-2.5">
                {service.scope.excluded.map((item) => (
                  <li key={item} className={LIST_ITEM}>
                    <span
                      aria-hidden
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-muted"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="type-caption mt-6 text-tone-muted">{service.scope.excludedNote}</p>
            </details>
          </div>
        </Section>
      ) : null}

      {/* 4c. MODULES */}
      {service.modules ? (
        <Section id="modules" label="Modules" tone="tint" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Modules</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={service.modules.title ?? "Modules we can develop for you."}
            accent={service.modules.accent ?? "develop for you."}
            className="sm:mt-3"
          />
          {/* Phones: the note under the table says the same thing, so only the note shows. */}
          <p className="type-body-lg mt-5 max-w-3xl text-tone-muted max-sm:hidden">
            {service.modules.intro}
          </p>
          <ModulesTable items={service.modules.items} />
          <p className="type-caption mt-4 max-w-3xl text-tone-muted">{service.modules.note}</p>
        </Section>
      ) : null}

      {/* 4d. TECHNOLOGY AND INTEGRATIONS */}
      {service.technology ? (
        <Section id="technology" label="Technology" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Technology and integrations</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Tools and integrations, chosen per project."
            accent="chosen per project."
            className="sm:mt-3"
          />
          <details className="group mt-8">
            <summary className="type-body inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium text-tone-fg underline decoration-black/30 underline-offset-4 hover:decoration-black [&::-webkit-details-marker]:hidden">
              See the technology and integrations
              <ChevronDown
                className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                aria-hidden
              />
            </summary>
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className={CARD}>
                <h3 className="type-h3 text-tone-fg">Technology</h3>
                <ul className="mt-4 space-y-2.5">
                  {service.technology.tools.map((item) => (
                    <li key={item} className={LIST_ITEM}>
                      <span
                        aria-hidden
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-muted"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="type-caption mt-5 text-tone-muted">{service.technology.toolsNote}</p>
              </div>
              <div className={CARD}>
                <h3 className="type-h3 text-tone-fg">Integrations</h3>
                <ul className="mt-4 space-y-2.5">
                  {service.technology.integrations.map((item) => (
                    <li key={item} className={LIST_ITEM}>
                      <span
                        aria-hidden
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-muted"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="type-caption mt-5 text-tone-muted">
                  {service.technology.integrationsNote}
                </p>
              </div>
            </div>
          </details>
        </Section>
      ) : null}

      {/* 4e. DEPLOYMENT */}
      {service.deployment ? (
        <Section
          id="deployment"
          label="Deployment and hosting"
          tone="tint"
          pad="regular"
          cta={false}
        >
          <Eyebrow className="max-sm:hidden">Deployment and hosting</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Cloud or on your own servers."
            accent="own servers."
            className="sm:mt-3"
          />
          <div className="mt-4 grid gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-2">
            {service.deployment.options.map((option) => (
              <MobileDisclosure
                key={option.title}
                label={option.title}
                heading={option.title}
                headingClassName="type-h3 text-tone-fg"
                className={CARD}
              >
                <ul className="mt-4 space-y-2.5">
                  {option.points.map((point) => (
                    <li key={point} className={LIST_ITEM}>
                      <span
                        aria-hidden
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-muted"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </MobileDisclosure>
            ))}
          </div>
          <p className="type-caption mt-4 max-w-3xl text-tone-muted sm:mt-6">
            {service.deployment.note}
          </p>
        </Section>
      ) : null}

      {/* 4f. PRICING: a custom quote, never a fixed price */}
      {service.pricing ? (
        <Section id="pricing" label="Pricing" tone="red" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Pricing</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={service.pricing.title}
            accent={service.pricing.accent}
            className="sm:mt-3"
          />
          <p className="type-body-lg mt-5 max-w-3xl text-tone-fg">{service.pricing.intro}</p>
          <div className="mt-5 grid gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="rounded-card bg-black/15 p-4 sm:p-7">
              <h3 className="type-h3 text-tone-fg">What the quote depends on</h3>
              <ul className="mt-4 space-y-2.5">
                {service.pricing.factors.map((item) => (
                  <li key={item} className="type-body flex items-start gap-2.5 text-tone-fg">
                    <span
                      aria-hidden
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-fg"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-6 rounded-card bg-black/15 p-4 sm:p-7">
              <div>
                <h3 className="type-h3 text-tone-fg">Timeline and team</h3>
                <p className="type-body mt-3 text-tone-fg">{service.pricing.timeline}</p>
              </div>
              <div>
                <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              </div>
            </div>
          </div>
        </Section>
      ) : null}

      {/* 4g. SUPPORT AFTER LAUNCH */}
      {service.support ? (
        <Section id="support" label="Support" tone="light" pad="compact" cta={false}>
          <Eyebrow className="max-sm:hidden">Support</Eyebrow>
          <Heading
            size="h3"
            as="h2"
            text={service.support.title}
            accent={service.support.accent}
            className="sm:mt-2"
          />
          <MobileDisclosure label="See support options" className="max-sm:mt-1">
            <dl className="mt-5 grid gap-x-8 gap-y-4 border-t border-tone-line pt-5 lg:grid-cols-2">
              {service.support.options.map((option) => (
                <div key={option.title}>
                  <dt className="type-body font-medium text-tone-fg">{option.title}</dt>
                  <dd className="type-body mt-1 text-tone-muted">{option.body}</dd>
                </div>
              ))}
            </dl>
            <p className="type-caption mt-4 max-w-3xl text-tone-muted">{service.support.note}</p>
          </MobileDisclosure>
        </Section>
      ) : null}

      {/* 5. BUILT FOR: only approved client logos (shown when present) */}
      {hasBuiltFor ? (
        <Section
          id="built-for"
          label="Who we have built it for"
          tone="light"
          pad="regular"
          cta={false}
        >
          <Eyebrow className="max-sm:hidden">Built for</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Who we have built it for"
            accent="built it for"
            className="sm:mt-3"
          />
          <MobileRow
            className="mt-4 sm:mt-8"
            desktopClassName={cn(
              "sm:grid sm:grid-cols-2 sm:gap-4",
              service.builtFor.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3",
            )}
          >
            {service.builtFor.map((client) => (
              <a
                key={client.name}
                href={client.caseHref ?? "/work"}
                className={cn(
                  "group flex flex-col justify-between gap-4 rounded-card border border-tone-line bg-[#f5f5f6] p-4 transition-colors hover:border-black/30 sm:p-6",
                  ROW_ITEM,
                )}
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
          </MobileRow>
        </Section>
      ) : null}

      {/* 6. RESULTS: only verified results (shown when present) */}
      {hasResults ? (
        <Section id="results" label="Results" tone="red" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Results</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text={service.resultsTitle?.text ?? "Measured outcomes from real deployments."}
            accent={service.resultsTitle?.accent ?? "real deployments."}
            className="sm:mt-3"
          />
          <MobileRow className="mt-4 sm:mt-8" desktopClassName="sm:grid sm:grid-cols-3 sm:gap-4">
            {service.results.map((item) => (
              <div
                key={`${item.number}-${item.client}`}
                className={cn(
                  "rounded-card border border-tone-line bg-black/15 p-4 sm:p-6",
                  ROW_ITEM,
                )}
              >
                <p className="font-display text-4xl font-bold tracking-tight text-tone-fg tabular-nums sm:text-5xl">
                  {item.number}
                </p>
                <p className="type-body mt-3 font-medium text-tone-fg">{item.label}</p>
                <p className="type-caption mt-1 text-tone-muted">{item.client}</p>
              </div>
            ))}
          </MobileRow>
        </Section>
      ) : null}

      {/* 7. TESTIMONIALS: only approved quotes (shown when present) */}
      {hasTestimonials ? (
        <Section id="testimonials" label="Testimonials" tone="tint" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Client feedback</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="What clients say about it."
            accent="clients say"
            className="sm:mt-3"
          />
          <MobileRow className="mt-4 sm:mt-8" desktopClassName="sm:grid sm:grid-cols-2 sm:gap-6">
            {service.testimonials.map((item) => (
              <figure
                key={item.quote}
                className={cn(
                  "flex flex-col justify-between rounded-card border border-tone-line bg-white p-4 sm:p-8",
                  ROW_ITEM,
                )}
              >
                <blockquote className="type-body-lg text-tone-fg">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="type-caption mt-6 text-tone-muted">
                  <span className="font-semibold text-tone-fg">{item.author}</span> · {item.role}
                </figcaption>
              </figure>
            ))}
          </MobileRow>
        </Section>
      ) : null}

      {/* 9. Next steps: CTA and other services. FAQs live on /contact. */}
      <Section id="next-steps" label="Next steps" tone="tint" pad="roomy" cta={false}>
        <div className="grid items-start gap-6 sm:gap-10">
          <div
            data-tone="red"
            className="rounded-card bg-tone-bg p-5 text-tone-fg sm:p-9 lg:max-w-2xl"
          >
            <Eyebrow className="max-sm:hidden">Start here</Eyebrow>
            <h2 className="type-h2 mt-3 text-tone-fg">Want {service.name} for your business?</h2>
            <p className="type-body mt-3 text-tone-muted">
              {service.ctaSupport ??
                "Tell us what your team is managing today and we will scope the right build with you."}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              <Button variant="secondary" to="/services">
                All services
              </Button>
            </div>
          </div>
        </div>

        {/* Explore other services */}
        <div className="mt-6 border-t border-tone-line pt-4 sm:mt-14 sm:pt-8">
          <p className="type-caption mb-2 font-medium text-tone-muted sm:mb-4">Other services</p>
          <MobileRow desktopClassName="sm:flex sm:flex-wrap sm:gap-2.5">
            {otherServices.map((other) =>
              other.to === "/services" ? (
                <Link
                  key={other.name}
                  to="/services"
                  className="type-caption inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-tone-line bg-white px-4 whitespace-nowrap text-tone-fg transition-colors hover:border-black/40"
                >
                  {other.name}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              ) : (
                <Link
                  key={other.slug}
                  to="/services/$slug"
                  params={{ slug: other.slug }}
                  className="type-caption inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-tone-line bg-white px-4 whitespace-nowrap text-tone-fg transition-colors hover:border-black/40"
                >
                  {other.name}
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </Link>
              ),
            )}
          </MobileRow>
        </div>
      </Section>
    </>
  );
}
