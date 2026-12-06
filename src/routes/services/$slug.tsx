import { createFileRoute, notFound } from "@tanstack/react-router";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { ServicePageTemplate } from "@/components/site/ServicePageTemplate";
import { ensureCmsSnapshot } from "@/cms/ssr";
import { getMergedServiceBySlug, getMergedServicePages } from "@/lib/cms-services";
import type { ServicePageItem } from "@/data/service-pages";
import { OG_IMAGE, ogImageTags, type OgImageKey } from "@/lib/seo";

/** Money-page slugs that get a dedicated OG slot (same file today; swap in OG_IMAGE later). */
const SERVICE_OG_KEY: Record<string, OgImageKey> = {
  erp: "erp",
  crm: "crm",
  "whatsapp-automation": "whatsapp",
  websites: "websites",
};

export const Route = createFileRoute("/services/$slug")({
  loader: async ({ params }): Promise<ServicePageItem> => {
    await ensureCmsSnapshot();
    const service = getMergedServiceBySlug(params.slug);
    if (service) return service;
    throw notFound();
  },
  head: ({ loaderData }) => {
    const slug = loaderData?.slug;
    const href = slug ? `https://www.admarkdigitals.com/services/${slug}` : undefined;
    const title = loaderData?.metaTitle || "Service | Admark Digitals";
    const description = loaderData?.metaDescription || "";
    const ogKey = (slug && SERVICE_OG_KEY[slug]) || "default";
    const ogAlt = loaderData?.name
      ? `${loaderData.name} by Admark Digitals`
      : "Admark Digitals service";
    const indexable = loaderData?.indexable !== false;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(href ? [{ property: "og:url", content: href }] : []),
        ...ogImageTags(ogAlt, OG_IMAGE[ogKey]),
        // Thin product stubs stay reachable but out of search until they are deepened.
        ...(indexable ? [] : [{ name: "robots", content: "noindex, follow" }]),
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
  const allServices = getMergedServicePages();

  const samePillar = allServices.filter(
    (s) => s.pillar === service.pillar && s.slug !== service.slug,
  );
  const automaticOthers =
    samePillar.length >= 3
      ? samePillar
      : [
          ...samePillar,
          ...allServices
            .filter((s) => s.pillar !== service.pillar && s.slug !== service.slug)
            .slice(0, 6 - samePillar.length),
        ];
  // A page can name its own related pages (ERP, Q114). Otherwise the list is built automatically.
  // Overview-only related links use to: "/services".
  const otherServices = service.related
    ? service.related.filter((item) =>
        Boolean(item.slug && allServices.some((page) => page.slug === item.slug)),
      )
    : automaticOthers.map((page) => ({ name: page.name, slug: page.slug }));

  return (
    <PageShell>
      <JsonLd data={buildServiceSchema(service)} />
      <ServicePageTemplate service={service} otherServices={otherServices} />
    </PageShell>
  );
}
