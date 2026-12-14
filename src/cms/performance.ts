import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import {
  CMS_ADMIN_COLLECTION,
  canUseLocalCms,
  getCmsAuth,
  getCmsFirestore,
  isFirebaseConfigured,
} from "@/cms/firebase";

export type LeadSourceReport = {
  source: string;
  medium: string;
  campaign: string;
  leads: number;
  qualified: number;
};

export type SearchQueryReport = {
  query: string;
  page: string;
  clicks: number;
  averagePosition: number;
};

export type PerformanceReport = {
  period: string;
  searchClicks: number;
  searchImpressions: number;
  searchCtr: number;
  averagePosition: number;
  indexedPages: number;
  sessions: number;
  organicSessions: number;
  paidSpend: number;
  paidLeads: number;
  qualifiedPaidLeads: number;
  whatsappHandoffs: number;
  phoneClicks: number;
  emailClicks: number;
  formSubmissions: number;
  qualifiedLeads: number;
  leadSources: LeadSourceReport[];
  searchQueries: SearchQueryReport[];
};

const LOCAL_KEY = "admark_cms_performance_reports";
const REPORT_LIMIT = 36;

function emptyReports(): PerformanceReport[] {
  return [];
}

function normalizeReports(value: unknown): PerformanceReport[] {
  if (!Array.isArray(value)) return emptyReports();
  const reports = value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    const period = typeof record.period === "string" ? record.period : "";
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) return [];
    const number = (key: string) => {
      const parsed = Number(record[key]);
      return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
    };
    const leadSources = Array.isArray(record.leadSources)
      ? record.leadSources.flatMap((source) => {
          if (!source || typeof source !== "object") return [];
          const value = source as Record<string, unknown>;
          const text = (key: string) => (typeof value[key] === "string" ? value[key].slice(0, 120) : "");
          const leads = Number(value.leads);
          const qualified = Number(value.qualified);
          return [{
            source: text("source"),
            medium: text("medium"),
            campaign: text("campaign"),
            leads: Number.isFinite(leads) && leads >= 0 ? leads : 0,
            qualified: Number.isFinite(qualified) && qualified >= 0 ? qualified : 0,
          }];
        }).slice(0, 20)
      : [];
    const searchQueries = Array.isArray(record.searchQueries)
      ? record.searchQueries.flatMap((query) => {
          if (!query || typeof query !== "object") return [];
          const value = query as Record<string, unknown>;
          const text = (key: string) => (typeof value[key] === "string" ? value[key].slice(0, 240) : "");
          const clicks = Number(value.clicks);
          const averagePosition = Number(value.averagePosition);
          return [{
            query: text("query"),
            page: text("page"),
            clicks: Number.isFinite(clicks) && clicks >= 0 ? clicks : 0,
            averagePosition: Number.isFinite(averagePosition) && averagePosition >= 0 ? averagePosition : 0,
          }];
        }).slice(0, 20)
      : [];
    return [{
      period,
      searchClicks: number("searchClicks"),
      searchImpressions: number("searchImpressions"),
      searchCtr: number("searchCtr"),
      averagePosition: number("averagePosition"),
      indexedPages: number("indexedPages"),
      sessions: number("sessions"),
      organicSessions: number("organicSessions"),
      paidSpend: number("paidSpend"),
      paidLeads: number("paidLeads"),
      qualifiedPaidLeads: number("qualifiedPaidLeads"),
      whatsappHandoffs: number("whatsappHandoffs"),
      phoneClicks: number("phoneClicks"),
      emailClicks: number("emailClicks"),
      formSubmissions: number("formSubmissions"),
      qualifiedLeads: number("qualifiedLeads"),
      leadSources,
      searchQueries,
    }];
  });
  return reports.slice(-REPORT_LIMIT).sort((a, b) => a.period.localeCompare(b.period));
}

function requireLocalDevelopment() {
  if (!canUseLocalCms()) {
    throw new Error("Secure CMS sign-in is not configured for this production site.");
  }
}

export async function loadPerformanceReports(): Promise<PerformanceReport[]> {
  if (!isFirebaseConfigured()) {
    requireLocalDevelopment();
    try {
      const raw = window.localStorage.getItem(LOCAL_KEY);
      return raw ? normalizeReports(JSON.parse(raw)) : emptyReports();
    } catch {
      return emptyReports();
    }
  }

  const db = getCmsFirestore();
  if (!db || !getCmsAuth()?.currentUser) throw new Error("Sign in with an approved Google account.");
  const snapshot = await getDoc(doc(db, CMS_ADMIN_COLLECTION, "performance"));
  if (!snapshot.exists()) return emptyReports();
  return normalizeReports(snapshot.data().reports);
}

export async function savePerformanceReports(reports: PerformanceReport[]): Promise<void> {
  const normalized = normalizeReports(reports);
  if (!isFirebaseConfigured()) {
    requireLocalDevelopment();
    window.localStorage.setItem(LOCAL_KEY, JSON.stringify(normalized));
    return;
  }

  const db = getCmsFirestore();
  if (!db || !getCmsAuth()?.currentUser) throw new Error("Sign in with an approved Google account.");
  await setDoc(doc(db, CMS_ADMIN_COLLECTION, "performance"), {
    reports: normalized,
    updatedAt: serverTimestamp(),
  });
}

export const MAX_PERFORMANCE_REPORTS = REPORT_LIMIT;
