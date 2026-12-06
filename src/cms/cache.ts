/**
 * In-memory CMS snapshot read by public pages, plus the browser copy used in local mode.
 * No Firebase SDK import here: public pages must not download it.
 */
import { buildCmsSeed } from "@/cms/seed";
import type { CmsSnapshot } from "@/cms/types";

const STORAGE_KEY = "admark-cms-v2";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function mergeSnapshot(
  partial: Partial<CmsSnapshot> | null | undefined,
  base: CmsSnapshot,
): CmsSnapshot {
  return {
    logos: partial?.logos ?? base.logos,
    kpis: partial?.kpis ?? base.kpis,
    caseStudies: partial?.caseStudies ?? base.caseStudies,
    services: (partial?.services ?? base.services).map((service) => ({
      ...service,
      whatItIs: service.whatItIs ?? [],
      whoNeedsIt: service.whoNeedsIt ?? [],
      faqs: service.faqs ?? [],
    })),
    instagram: partial?.instagram ?? base.instagram,
    founders: partial?.founders ?? base.founders,
    homepage: partial?.homepage ?? base.homepage,
    aboutPage: partial?.aboutPage ?? base.aboutPage,
    careers: partial?.careers ?? base.careers,
    researchArticles: partial?.researchArticles ?? base.researchArticles,
    publications: partial?.publications ?? base.publications,
    testimonials: partial?.testimonials ?? base.testimonials,
    site: {
      seo: { ...base.site.seo, ...partial?.site?.seo },
      contactFaqs: partial?.site?.contactFaqs ?? base.site.contactFaqs,
    },
  };
}

export function readLocalOverlay(): Partial<CmsSnapshot> | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Migrate v1 overlay once if present.
      const legacy = window.localStorage.getItem("admark-cms-v1");
      if (!legacy) return null;
      const parsed = JSON.parse(legacy) as Partial<CmsSnapshot>;
      window.localStorage.setItem(STORAGE_KEY, legacy);
      return parsed;
    }
    return JSON.parse(raw) as Partial<CmsSnapshot>;
  } catch {
    return null;
  }
}

export function writeLocalOverlay(snapshot: CmsSnapshot) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

export function clearLocalOverlay() {
  if (canUseStorage()) window.localStorage.removeItem(STORAGE_KEY);
}

/** Seed + this browser's local copy (local mode only). */
export function loadLocalSnapshot(): CmsSnapshot {
  return mergeSnapshot(readLocalOverlay(), buildCmsSeed());
}

let cmsCache: CmsSnapshot | null = null;

export function getCmsCache(): CmsSnapshot {
  return cmsCache ?? loadLocalSnapshot();
}

export function setCmsCache(snapshot: CmsSnapshot) {
  cmsCache = snapshot;
}
