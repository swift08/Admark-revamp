import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/LandingPage";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  PREVIEW_DESCRIPTION,
  PREVIEW_NAV_LOGO,
  PREVIEW_TITLE,
  PREVIEW_WALLPAPER_LAYERS,
} from "@/data/preview-landing";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_SECONDARY_PHONE_DISPLAY,
} from "@/lib/contact";

const SITE_URL = "https://www.admarkdigitals.com/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PREVIEW_TITLE },
      { name: "description", content: PREVIEW_DESCRIPTION },
      { property: "og:title", content: PREVIEW_TITLE },
      { property: "og:description", content: PREVIEW_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      // Above-the-fold hero assets: the nav logo and the five wallpaper layers.
      { rel: "preload", href: PREVIEW_NAV_LOGO.src, as: "image", type: "image/webp" },
      ...PREVIEW_WALLPAPER_LAYERS.map((href) => ({
        rel: "preload",
        href,
        as: "image",
        type: "image/svg+xml",
      })),
    ],
  }),
  component: Home,
});

function Home() {
  const organizationGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}#website`,
        name: "AdMark Digitals",
        url: SITE_URL,
        publisher: { "@id": `${SITE_URL}#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}#organization`,
        name: "AdMark Digitals",
        url: SITE_URL,
        logo: `${SITE_URL}favicon.webp`,
        image: `${SITE_URL}favicon.webp`,
        email: CONTACT_EMAIL,
        telephone: [CONTACT_PHONE_DISPLAY, CONTACT_SECONDARY_PHONE_DISPLAY],
        address: {
          "@type": "PostalAddress",
          streetAddress: "Prashanth Plaza, 5th Cross, 4th Main, Saraswathipuram",
          addressLocality: "Mysuru",
          addressRegion: "Karnataka",
          postalCode: "570009",
          addressCountry: "IN",
        },
        sameAs: [
          "https://www.linkedin.com/company/admark-digitals",
          "https://www.instagram.com/admarkdigitals/",
        ],
      },
    ],
  };

  return (
    <>
      <JsonLd data={organizationGraph} />
      <LandingPage />
    </>
  );
}
