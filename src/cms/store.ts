/**
 * CMS storage for the admin. Two copies of every module:
 *
 *   live   `cms/{key}`        what the public site shows. Anyone can read it, only the team writes it.
 *   draft  `cmsDrafts/{key}`  unpublished work. Only the team can read or write it.
 *
 * Editors always work on live + drafts ("working"). "Save draft" writes the draft copy;
 * "Publish" writes the live copy and removes the draft. Nothing reaches the public site
 * until it is published. In loopback development without Firebase there are no drafts: saving is local.
 */
import { buildCmsSeed } from "@/cms/seed";
import {
  clearLocalOverlay,
  loadLocalSnapshot,
  mergeSnapshot,
  setCmsCache,
  writeLocalOverlay,
} from "@/cms/cache";
import {
  CMS_COLLECTION,
  CMS_DRAFTS_COLLECTION,
  canUseLocalCms,
  getCmsAuth,
  getCmsFirestore,
  isFirebaseConfigured,
} from "@/cms/firebase";
import {
  CMS_ARRAY_KEYS,
  CMS_OBJECT_KEYS,
  cmsKeyTitle,
  type CmsKey,
  type CmsSnapshot,
} from "@/cms/types";
import { limitProblems, publishProblems } from "@/cms/validate";
import { doc, getDoc, serverTimestamp, writeBatch } from "firebase/firestore";

export { getCmsCache, setCmsCache } from "@/cms/cache";

export type SaveMode = "draft" | "publish";

const SCHEMA_VERSION = 2;
const ALL_KEYS: readonly CmsKey[] = [...CMS_ARRAY_KEYS, ...CMS_OBJECT_KEYS];

const isArrayKey = (key: CmsKey) => (CMS_ARRAY_KEYS as readonly string[]).includes(key);
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

/** Drafts exist only when Firebase is connected. */
export function draftsEnabled(): boolean {
  return isFirebaseConfigured();
}

/** What the public site shows. */
let live: CmsSnapshot | null = null;
/** Live + unpublished drafts: what the editors show and edit. */
let working: CmsSnapshot | null = null;

const NO_DRAFTS: readonly CmsKey[] = [];
let draftKeys: readonly CmsKey[] = NO_DRAFTS;
const listeners = new Set<() => void>();

function setDrafts(keys: Iterable<CmsKey>) {
  const set = new Set(keys);
  draftKeys = ALL_KEYS.filter((key) => set.has(key));
  listeners.forEach((listener) => listener());
}

/** Modules that have unpublished changes. A new array only when the set changes. */
export function getDraftKeys(): readonly CmsKey[] {
  return draftKeys;
}

export function getServerDraftKeys(): readonly CmsKey[] {
  return NO_DRAFTS;
}

export function subscribeDrafts(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Content for the admin editors: live + drafts once loaded, otherwise seed + local copy. */
export function loadCmsSnapshot(): CmsSnapshot {
  return working ?? loadLocalSnapshot();
}

async function readModules(collectionName: string): Promise<Partial<CmsSnapshot>> {
  const db = getCmsFirestore();
  if (!db) return {};
  const found: Record<string, unknown> = {};
  await Promise.all(
    ALL_KEYS.map(async (key) => {
      const snap = await getDoc(doc(db, collectionName, key));
      if (!snap.exists()) return;
      const data = snap.data() as { items?: unknown; data?: unknown };
      if (isArrayKey(key)) {
        if (Array.isArray(data.items)) found[key] = data.items;
      } else if (data.data && typeof data.data === "object") {
        found[key] = data.data;
      }
    }),
  );
  return found as Partial<CmsSnapshot>;
}

/**
 * Load the live content (and, once signed in, the team's drafts) for the admin.
 * Throws if Firestore can't be read, so an old copy can never overwrite the site.
 */
export async function hydrateCmsCache(): Promise<CmsSnapshot> {
  if (!isFirebaseConfigured()) {
    if (!canUseLocalCms()) {
      throw new Error("Secure CMS sign-in is not configured for this production site.");
    }
    const local = loadLocalSnapshot();
    live = local;
    working = local;
    setDrafts([]);
    setCmsCache(local);
    return local;
  }

  const seed = buildCmsSeed();
  const liveSnap = mergeSnapshot(await readModules(CMS_COLLECTION), seed);
  const drafts = getCmsAuth()?.currentUser ? await readModules(CMS_DRAFTS_COLLECTION) : {};

  live = liveSnap;
  working = mergeSnapshot(drafts, liveSnap);
  // A stored draft identical to the live copy is not a pending change.
  setDrafts((Object.keys(drafts) as CmsKey[]).filter((key) => !same(working![key], liveSnap[key])));
  setCmsCache(liveSnap);
  return working;
}

/** Firestore refuses `undefined`; the round trip drops those fields. */
function payload(key: CmsKey, value: unknown) {
  return {
    [isArrayKey(key) ? "items" : "data"]: JSON.parse(JSON.stringify(value)) as unknown,
    updatedAt: serverTimestamp(),
  };
}

function requireTeamSession() {
  if (!getCmsAuth()?.currentUser) throw new Error("Sign in before saving.");
  const db = getCmsFirestore();
  if (!db || !live || !working)
    throw new Error("The CMS has not finished loading. Reload the page.");
  return { db, live, working };
}

/**
 * Save the given modules.
 *  - "draft": private copy, the live site is untouched.
 *  - "publish": goes live and clears the draft. Refuses content that isn't ready.
 * Throws when it can't save, so the editor shows the error instead of "Saved".
 */
export async function saveCmsModules(patch: Partial<CmsSnapshot>, mode: SaveMode): Promise<void> {
  const keys = Object.keys(patch) as CmsKey[];

  const tooBig = limitProblems(patch);
  if (tooBig.length > 0) throw new Error(tooBig.join(" "));
  if (mode === "publish") {
    const notReady = publishProblems(patch);
    if (notReady.length > 0) {
      throw new Error(`Not ready to publish. ${notReady.join(" ")}`);
    }
  }

  if (!isFirebaseConfigured()) {
    if (!canUseLocalCms()) {
      throw new Error("Secure CMS sign-in is not configured for this production site.");
    }
    const next = { ...(working ?? loadLocalSnapshot()), ...patch } as CmsSnapshot;
    writeLocalOverlay(next);
    live = next;
    working = next;
    setCmsCache(next);
    return;
  }

  const session = requireTeamSession();
  const { db } = session;
  const batch = writeBatch(db);
  const nextDrafts = new Set(draftKeys);
  const nextLive = { ...session.live } as Record<CmsKey, unknown>;
  const nextWorking = { ...session.working } as Record<CmsKey, unknown>;
  let ops = 0;
  let wroteLive = false;

  for (const key of keys) {
    const value = patch[key];
    nextWorking[key] = value;

    if (mode === "draft") {
      if (same(value, session.live[key])) {
        // Back to what is live: no draft needed.
        if (nextDrafts.has(key)) {
          batch.delete(doc(db, CMS_DRAFTS_COLLECTION, key));
          ops += 1;
        }
        nextDrafts.delete(key);
      } else if (!same(value, session.working[key]) || !nextDrafts.has(key)) {
        batch.set(doc(db, CMS_DRAFTS_COLLECTION, key), payload(key, value));
        nextDrafts.add(key);
        ops += 1;
      }
      continue;
    }

    if (!same(value, session.live[key])) {
      batch.set(doc(db, CMS_COLLECTION, key), payload(key, value));
      nextLive[key] = value;
      wroteLive = true;
      ops += 1;
    }
    if (nextDrafts.has(key)) {
      batch.delete(doc(db, CMS_DRAFTS_COLLECTION, key));
      nextDrafts.delete(key);
      ops += 1;
    }
  }

  if (wroteLive) {
    batch.set(doc(db, CMS_COLLECTION, "meta"), {
      schemaVersion: SCHEMA_VERSION,
      updatedAt: serverTimestamp(),
    });
  }
  if (ops > 0) await batch.commit();

  live = nextLive as unknown as CmsSnapshot;
  working = nextWorking as unknown as CmsSnapshot;
  setDrafts(nextDrafts);
  if (mode === "publish") setCmsCache(live);
}

/** Publish the pending drafts of these modules as they stand. */
export async function publishCmsDrafts(keys: readonly CmsKey[]): Promise<void> {
  const base = working;
  if (!base) throw new Error("The CMS has not finished loading. Reload the page.");
  const patch: Record<string, unknown> = {};
  for (const key of keys) patch[key] = base[key];
  await saveCmsModules(patch as Partial<CmsSnapshot>, "publish");
}

/** Throw away the unpublished changes of these modules; the editors go back to what is live. */
export async function discardCmsDrafts(keys: readonly CmsKey[]): Promise<void> {
  if (!isFirebaseConfigured()) return;
  const session = requireTeamSession();
  const batch = writeBatch(session.db);
  const nextDrafts = new Set(draftKeys);
  const nextWorking = { ...session.working } as Record<CmsKey, unknown>;
  let ops = 0;
  for (const key of keys) {
    nextWorking[key] = session.live[key];
    if (nextDrafts.has(key)) {
      batch.delete(doc(session.db, CMS_DRAFTS_COLLECTION, key));
      nextDrafts.delete(key);
      ops += 1;
    }
  }
  if (ops > 0) await batch.commit();
  working = nextWorking as unknown as CmsSnapshot;
  setDrafts(nextDrafts);
}

/** Readable list of what is waiting to be published, for messages. */
export function describeDrafts(keys: readonly CmsKey[] = draftKeys): string {
  return keys.map(cmsKeyTitle).join(", ");
}

export function resetCmsSnapshot() {
  clearLocalOverlay();
  live = null;
  working = null;
  setCmsCache(buildCmsSeed());
}

/** Overwrite every live module with the TypeScript seed. Pending drafts stay as drafts. */
export async function importSeedToFirestore() {
  if (!isFirebaseConfigured()) {
    throw new Error("Firebase is not configured. Set VITE_FIREBASE_* env vars first.");
  }
  const session = requireTeamSession();
  const seed = buildCmsSeed();
  const batch = writeBatch(session.db);
  for (const key of ALL_KEYS)
    batch.set(doc(session.db, CMS_COLLECTION, key), payload(key, seed[key]));
  batch.set(doc(session.db, CMS_COLLECTION, "meta"), {
    schemaVersion: SCHEMA_VERSION,
    updatedAt: serverTimestamp(),
  });
  await batch.commit();

  live = seed;
  const kept = new Set(draftKeys);
  const nextWorking = { ...seed } as Record<CmsKey, unknown>;
  for (const key of kept) nextWorking[key] = session.working[key];
  working = nextWorking as unknown as CmsSnapshot;
  setDrafts(kept);
  setCmsCache(seed);
  return seed;
}
