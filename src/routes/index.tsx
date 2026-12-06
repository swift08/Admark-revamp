import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  AEO_DESCRIPTION,
  AEO_FACTS,
  PREVIEW_INSTAGRAM,
  PREVIEW_NAV_LOGO,
  PREVIEW_NAV_LOGO_MOBILE,
  PREVIEW_WALLPAPER_LAYERS,
} from "@/data/preview-landing";
import { getPageSeo } from "@/cms/public";
import {
  CONTACT_CONNECT_EMAIL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_SECONDARY_PHONE_DISPLAY,
  GOOGLE_MAPS_GEO,
  GOOGLE_MAPS_URL,
  JUSTDIAL_URL,
  OFFICE_ADDRESS,
} from "@/lib/contact";
import { OG_IMAGE, SITE_ORIGIN, SITE_UPDATED, ogImageTags } from "@/lib/seo";
import { SCAN_PROFILES } from "@/data/scan-profiles";

const SITE_URL = `${SITE_ORIGIN}/`;

export const Route = createFileRoute("/")({
  head: () => {
    const { title: PREVIEW_TITLE, description: PREVIEW_DESCRIPTION } = getPageSeo("home");
    return {
      meta: [
        { title: PREVIEW_TITLE },
        { name: "description", content: PREVIEW_DESCRIPTION },
        { property: "og:title", content: PREVIEW_TITLE },
        { property: "og:description", content: PREVIEW_DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: SITE_URL },
        { property: "og:site_name", content: "Admark Digitals" },
        ...ogImageTags(
          "Admark Digitals homepage: business technology consultancy in Mysuru",
          OG_IMAGE.home,
        ),
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: PREVIEW_TITLE },
        { name: "twitter:description", content: PREVIEW_DESCRIPTION },
      ],
      links: [
        { rel: "canonical", href: SITE_URL },
        // Above-the-fold hero assets: the nav logo and the five wallpaper layers.
        {
          rel: "preload",
          href: PREVIEW_NAV_LOGO_MOBILE.src,
          as: "image",
          type: "image/webp",
          media: "(max-width: 1023px)",
        },
        {
          rel: "preload",
          href: PREVIEW_NAV_LOGO.src,
          as: "image",
          type: "image/webp",
          media: "(min-width: 1024px)",
        },
        ...PREVIEW_WALLPAPER_LAYERS.map((href) => ({
          rel: "preload",
          href,
          as: "image",
          type: "image/svg+xml",
        })),
      ],
    };
  },
  component: Home,
});

function Home() {
  const organizationGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: "Admark Digitals",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}#organization` },
      },
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}#organization`,
        name: "Admark Digitals",
        description: AEO_DESCRIPTION,
        foundingDate: AEO_FACTS.foundedYear,
        numberOfEmployees: { "@type": "QuantitativeValue", value: AEO_FACTS.employees },
        knowsAbout: [...AEO_FACTS.industries],
        additionalProperty: [
          { "@type": "PropertyValue", name: "Legal form", value: AEO_FACTS.legalForm },
        ],
        areaServed: { "@type": "Country", name: "India" },
        geo: { "@type": "GeoCoordinates", ...GOOGLE_MAPS_GEO },
        contactPoint: [
          { "@type": "ContactPoint", contactType: "general enquiries", email: CONTACT_EMAIL },
          {
            "@type": "ContactPoint",
            contactType: "business enquiries",
            email: CONTACT_CONNECT_EMAIL,
          },
        ],
        url: SITE_URL,
        logo: `${SITE_URL}preview/admark-logo-nav.webp`,
        image: `${SITE_URL}preview/admark-logo-nav.webp`,
        email: CONTACT_EMAIL,
        telephone: [CONTACT_PHONE_DISPLAY, CONTACT_SECONDARY_PHONE_DISPLAY],
        address: {
          "@type": "PostalAddress",
          streetAddress: OFFICE_ADDRESS.streetAddress,
          addressLocality: OFFICE_ADDRESS.locality,
          addressRegion: OFFICE_ADDRESS.region,
          postalCode: OFFICE_ADDRESS.postalCode,
          addressCountry: "IN",
        },
        hasMap: GOOGLE_MAPS_URL,
        sameAs: [PREVIEW_INSTAGRAM, GOOGLE_MAPS_URL, JUSTDIAL_URL],
        founder: SCAN_PROFILES.map((person) => ({ "@id": `${SITE_ORIGIN}/scan/${person.slug}#person` })),
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}#webpage`,
        url: SITE_URL,
        name: "Admark Digitals",
        dateModified: SITE_UPDATED,
        isPartOf: { "@id": `${SITE_URL}#website` },
        about: { "@id": `${SITE_URL}#organization` },
        publisher: { "@id": `${SITE_URL}#organization` },
        author: {
          "@type": "Organization",
          "@id": `${SITE_URL}#organization`,
          name: "Admark Digitals",
        },
      },
      ...SCAN_PROFILES.map((person) => ({
        "@type": "Person",
        "@id": `${SITE_ORIGIN}/scan/${person.slug}#person`,
        name: person.name,
        jobTitle: person.designation,
        url: `${SITE_ORIGIN}/scan/${person.slug}`,
        sameAs: [person.linkedin],
        worksFor: { "@id": `${SITE_URL}#organization` },
      })),
    ],
  };

  return (
    <>
      <JsonLd data={organizationGraph} />
      <LandingPage />
    </>
  );
}
