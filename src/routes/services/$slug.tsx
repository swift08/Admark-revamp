import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import {
  getServicePageBySlug,
  SERVICE_PAGES,
  type ServicePageItem,
} from "@/data/service-pages";
import { getServiceBySlug, type ServiceGroup } from "@/data/services";

type ServiceLoaderData =
  | { kind: "service"; item: ServicePageItem }
  | { kind: "legacy-pillar"; item: ServiceGroup };

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }): ServiceLoaderData => {
    const service = getServicePageBySlug(params.slug);
    if (service) return { kind: "service", item: service };

    const legacy = getServiceBySlug(params.slug);
    if (legacy) return { kind: "legacy-pillar", item: legacy };

    throw notFound();
  },
  head: ({ loaderData }) => {
    const slug = loaderData?.item.slug;
    const href = slug ? `https://www.admarkdigitals.com/services/${slug}` : undefined;
    const title = loaderData?.item.metaTitle || "Service | AdMark Digitals";
    const description = loaderData?.item.metaDescription || "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(href ? [{ property: "og:url", content: href }] : []),
      ],
      links: href ? [{ rel: "canonical", href }] : undefined,
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const data = Route.useLoaderData();

  if (data.kind === "service") {
    const samePillar = SERVICE_PAGES.filter(
      (s) => s.pillar === data.item.pillar && s.slug !== data.item.slug,
    );
    const otherServices =
      samePillar.length >= 3
        ? samePillar
        : [
            ...samePillar,
            ...SERVICE_PAGES.filter(
              (s) => s.pillar !== data.item.pillar && s.slug !== data.item.slug,
            ).slice(0, 6 - samePillar.length),
          ];
    return (
      <PageShell>
        <ServicePageTemplate service={data.item} otherServices={otherServices} />
      </PageShell>
    );
  }

  // Legacy pillar routes (/services/digital-solutions, etc.) stay live on the shared design system
  // so existing search links never 404.
  const pillar = data.item;

  return (
    <PageShell>
      <Section id="pillar-hero" label={pillar.title} tone="light" pad="roomy" cta={false}>
        <nav aria-label="Breadcrumb" className="type-caption mb-6 flex flex-wrap items-center gap-2 text-tone-muted">
          <Link to="/services" className="transition-colors hover:text-tone-fg">
            Services
          </Link>
          <span aria-hidden>/</span>
          <span className="text-tone-fg">{pillar.title}</span>
        </nav>

        <Eyebrow>Service area</Eyebrow>
        <Heading size="display" as="h1" text={pillar.title} className="mt-4 max-w-4xl" />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">{pillar.tagline}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={CONTACT_HREF}>Get a Quote</Button>
          <Button variant="secondary" to="/services">
            All services
          </Button>
        </div>
      </Section>

      <Section id="pillar-offerings" label="What is included" tone="tint" pad="regular" cta={false}>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-card border border-tone-line bg-white p-6 sm:p-8">
            <Eyebrow>Core offerings</Eyebrow>
            <ul className="mt-5 divide-y divide-tone-line">
              {pillar.services.map((item) => (
                <li key={item} className="type-h3 py-4 text-tone-fg first:pt-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card border border-tone-line bg-white p-6 sm:p-8">
            <Eyebrow>Capabilities</Eyebrow>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {pillar.subServices.map((item) => (
                <li key={item} className="type-body flex items-start gap-2 text-tone-muted">
                  <span className="text-tone-accent" aria-hidden>+</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="pillar-overview" label="Overview" tone="light" pad="regular" cta={false}>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div>
            <Eyebrow>Overview</Eyebrow>
            <Heading size="h2" as="h2" text="How we approach this work." accent="this work." className="mt-3" />
          </div>
          <div className="space-y-4">
            {pillar.overview.map((paragraph) => (
              <p key={paragraph} className="type-body-lg text-tone-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Section>

      <Section id="pillar-services" label="Explore specific services" tone="red" pad="regular" cta={false}>
        <Eyebrow>Specific services</Eyebrow>
        <Heading size="h2" as="h2" text="Explore our core service pages." accent="service pages." className="mt-3" />
        <div className="mt-6 flex flex-wrap gap-3">
          {SERVICE_PAGES.map((item) => (
            <Link
              key={item.slug}
              to="/services/$slug"
              params={{ slug: item.slug }}
              className="type-caption inline-flex min-h-11 items-center gap-1.5 rounded-full border border-tone-line bg-black/15 px-4 text-tone-fg transition-colors hover:bg-black/25"
            >
              {item.name}
              <ArrowUpRight className="size-3.5" aria-hidden />
            </Link>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
