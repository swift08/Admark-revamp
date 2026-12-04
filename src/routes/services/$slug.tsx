import { createFileRoute, notFound } from "@tanstack/react-router";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";
import {
  getServicePageBySlug,
  SERVICE_PAGES,
  type ServicePageItem,
} from "@/data/service-pages";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }): ServicePageItem => {
    const service = getServicePageBySlug(params.slug);
    if (service) return service;
    throw notFound();
  },
  head: ({ loaderData }) => {
    const slug = loaderData?.slug;
    const href = slug ? `https://www.admarkdigitals.com/services/${slug}` : undefined;
    const title = loaderData?.metaTitle || "Service | Admark Digitals";
    const description = loaderData?.metaDescription || "";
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

function buildServiceSchema(service: ServicePageItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    url: `https://www.admarkdigitals.com/services/${service.slug}`,
    provider: {
      "@id": "https://www.admarkdigitals.com/#organization",
      "@type": "Organization",
      name: "Admark Digitals",
      url: "https://www.admarkdigitals.com/",
    },
    areaServed: [
      { "@type": "City", name: "Mysuru" },
      { "@type": "State", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
  };
}

function ServiceDetailPage() {
  const service = Route.useLoaderData();

  const samePillar = SERVICE_PAGES.filter(
    (s) => s.pillar === service.pillar && s.slug !== service.slug,
  );
  const automaticOthers =
    samePillar.length >= 3
      ? samePillar
      : [
          ...samePillar,
          ...SERVICE_PAGES.filter(
            (s) => s.pillar !== service.pillar && s.slug !== service.slug,
          ).slice(0, 6 - samePillar.length),
        ];
  // A page can name its own related pages (ERP, Q114). Otherwise the list is built automatically.
  // Related names that no longer have a page (retired pillars) are dropped, so no link is dead.
  const otherServices = (service.related ?? automaticOthers).filter((item) =>
    SERVICE_PAGES.some((page) => page.slug === item.slug),
  );

  return (
    <PageShell>
      <JsonLd data={buildServiceSchema(service)} />
      <ServicePageTemplate service={service} otherServices={otherServices} />
    </PageShell>
  );
}
