/**
 * Shared JSON-LD building blocks. Keep claims aligned with visible page copy —
 * no unverified ratings, prices, or dates.
 */

import {
  CONTACT_CONNECT_EMAIL,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_SECONDARY_PHONE_DISPLAY,
  GOOGLE_MAPS_GEO,
  GOOGLE_MAPS_URL,
  OFFICE_ADDRESS,
} from "@/lib/contact";
import { SITE_ORIGIN } from "@/lib/seo";

export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const LOCAL_BUSINESS_ID = `${SITE_ORIGIN}/#localbusiness`;

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  return path === "/"
    ? `${SITE_ORIGIN}/`
    : `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function orgRef() {
  return { "@id": ORG_ID };
}

export function websiteRef() {
  return { "@id": WEBSITE_ID };
}

export function postalAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: OFFICE_ADDRESS.streetAddress,
    addressLocality: OFFICE_ADDRESS.locality,
    addressRegion: OFFICE_ADDRESS.region,
    postalCode: OFFICE_ADDRESS.postalCode,
    addressCountry: "IN",
  };
}

export function geoCoordinates() {
  return {
    "@type": "GeoCoordinates" as const,
    latitude: GOOGLE_MAPS_GEO.latitude,
    longitude: GOOGLE_MAPS_GEO.longitude,
  };
}

/** NAP block reused by ContactPage / LocalBusiness. */
export function localBusinessNode() {
  return {
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": LOCAL_BUSINESS_ID,
    name: "Admark Digitals",
    url: absoluteUrl("/"),
    email: CONTACT_EMAIL,
    telephone: [CONTACT_PHONE_DISPLAY, CONTACT_SECONDARY_PHONE_DISPLAY],
    address: postalAddress(),
    geo: geoCoordinates(),
    hasMap: GOOGLE_MAPS_URL,
    areaServed: [
      { "@type": "City", name: "Mysuru" },
      { "@type": "State", name: "Karnataka" },
      { "@type": "Country", name: "India" },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "general enquiries",
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE_DISPLAY,
      },
      {
        "@type": "ContactPoint",
        contactType: "business enquiries",
        email: CONTACT_CONNECT_EMAIL,
      },
    ],
    parentOrganization: orgRef(),
  };
}

/** Visible breadcrumb trail, in order. The last item is the current page. */
export function breadcrumbListNode(items: readonly { name: string; path: string }[], path: string) {
  return {
    "@type": "BreadcrumbList" as const,
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function webPageNode(opts: {
  type?: string | string[];
  path: string;
  name: string;
  description: string;
  idSuffix?: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}${opts.idSuffix ?? "#webpage"}`,
    url,
    name: opts.name,
    description: opts.description,
    isPartOf: websiteRef(),
    about: orgRef(),
    publisher: orgRef(),
  };
}

export function itemListNode(
  items: readonly { name: string; url: string; description?: string }[],
  listId: string,
) {
  return {
    "@type": "ItemList" as const,
    "@id": listId,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: item.name,
      url: item.url,
      ...(item.description ? { description: item.description } : {}),
      item: {
        "@type": "Thing" as const,
        name: item.name,
        url: item.url,
        ...(item.description ? { description: item.description } : {}),
      },
    })),
  };
}
