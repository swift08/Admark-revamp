/**
 * Server-side CMS loading, so the HTML that search engines, AI crawlers and link previews
 * read already contains the published CMS content.
 *
 * The server reads Firestore over its REST API (no SDK on the server) and keeps the result
 * for CACHE_MS (and Vercel's CDN keeps each page for about a minute on top of that), so a CMS
 * save shows up on the live site within a few minutes, with no redeploy. The browser
 * never fetches CMS content itself: it reuses the snapshot the server rendered with.
 */
import { buildCmsSeed } from "@/cms/seed";
import { CMS_COLLECTION, isFirebaseConfigured } from "@/cms/config";
import { getCmsCache, setCmsCache } from "@/cms/cache";
import { CMS_ARRAY_KEYS, CMS_OBJECT_KEYS, type CmsSnapshot } from "@/cms/types";

const CACHE_MS = 120_000;
const FETCH_TIMEOUT_MS = 4_000;

type FirestoreValue = {
  nullValue?: null;
  booleanValue?: boolean;
  integerValue?: string;
  doubleValue?: number;
  stringValue?: string;
  timestampValue?: string;
  referenceValue?: string;
  mapValue?: { fields?: Record<string, FirestoreValue> };
  arrayValue?: { values?: FirestoreValue[] };
};

type FirestoreDocument = { name: string; fields?: Record<string, FirestoreValue> };

function decode(value: FirestoreValue): unknown {
  if ("stringValue" in value) return value.stringValue;
  if ("booleanValue" in value) return value.booleanValue;
  if ("integerValue" in value) return Number(value.integerValue);
  if ("doubleValue" in value) return value.doubleValue;
  if ("timestampValue" in value) return value.timestampValue;
  if ("referenceValue" in value) return value.referenceValue;
  if ("arrayValue" in value) return (value.arrayValue?.values ?? []).map(decode);
  if ("mapValue" in value) return decodeFields(value.mapValue?.fields);
  return null;
}

function decodeFields(fields: Record<string, FirestoreValue> | undefined) {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields ?? {})) out[key] = decode(value);
  return out;
}

/** Published Firestore modules laid over the TypeScript seed. Modules missing in Firestore keep the seed. */
async function fetchSnapshot(): Promise<CmsSnapshot> {
  const seed = buildCmsSeed();
  if (!isFirebaseConfigured()) return seed;

  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID as string;
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY as string;
  const root = `projects/${projectId}/databases/(default)/documents`;
  // batchGet by document id: the security rules allow get on each CMS doc but not listing the collection.
  const url = `https://firestore.googleapis.com/v1/${root}:batchGet?key=${apiKey}`;
  const names = [...CMS_ARRAY_KEYS, ...CMS_OBJECT_KEYS].map(
    (key) => `${root}/${CMS_COLLECTION}/${key}`,
  );

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ documents: names }),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Firestore REST ${response.status}`);
    const body = (await response.json()) as Array<{ found?: FirestoreDocument }>;
    const byId = new Map(
      body
        .filter((entry) => entry.found)
        .map((entry) => [
          entry.found!.name.split("/").pop() ?? "",
          decodeFields(entry.found!.fields),
        ]),
    );

    const merged: Record<string, unknown> = { ...seed };
    for (const key of CMS_ARRAY_KEYS) {
      const items = byId.get(key)?.items;
      if (Array.isArray(items)) merged[key] = items;
    }
    for (const key of CMS_OBJECT_KEYS) {
      const data = byId.get(key)?.data;
      if (data && typeof data === "object") merged[key] = data;
    }
    const snapshot = merged as CmsSnapshot;
    snapshot.services = snapshot.services.map((service) => ({
      ...service,
      whatItIs: service.whatItIs ?? [],
      whoNeedsIt: service.whoNeedsIt ?? [],
      faqs: service.faqs ?? [],
    }));
    return snapshot;
  } finally {
    clearTimeout(timer);
  }
}

let cached: { at: number; snapshot: CmsSnapshot } | null = null;
let inflight: Promise<CmsSnapshot> | null = null;

async function getServerSnapshot(): Promise<CmsSnapshot> {
  if (cached && Date.now() - cached.at < CACHE_MS) return cached.snapshot;
  inflight ??= fetchSnapshot()
    .then((snapshot) => {
      cached = { at: Date.now(), snapshot };
      return snapshot;
    })
    .catch((error) => {
      console.warn("[cms] Firestore read failed on the server, using the last good copy", error);
      return cached?.snapshot ?? buildCmsSeed();
    })
    .finally(() => {
      inflight = null;
    });
  return inflight;
}

/**
 * Make sure the CMS cache is filled for this render. Call it from route loaders.
 * Server: Firestore (cached). Browser: the snapshot the server already sent.
 */
export async function ensureCmsSnapshot(): Promise<CmsSnapshot> {
  if (typeof window !== "undefined") return getCmsCache();
  const snapshot = await getServerSnapshot();
  setCmsCache(snapshot);
  return snapshot;
}
