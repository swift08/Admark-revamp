/**
 * Firebase client for the Content CMS. Only the admin imports this file; public pages use
 * `@/cms/config` and `@/cms/cache` so they never download the SDK.
 * When VITE_FIREBASE_* env vars are missing, helpers return null. The store may use
 * seed + localStorage only on a loopback development server; production fails closed.
 */
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";
import { firebaseConfig, isFirebaseConfigured } from "@/cms/config";

export {
  canUseLocalCms,
  CMS_ADMIN_COLLECTION,
  CMS_COLLECTION,
  CMS_DRAFTS_COLLECTION,
  isFirebaseConfigured,
} from "@/cms/config";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (!isFirebaseConfigured()) return null;
  if (app) return app;
  app = getApps().length ? getApps()[0]! : initializeApp(firebaseConfig);
  return app;
}

export function getCmsAuth(): Auth | null {
  const firebaseApp = getFirebaseApp();
  if (!firebaseApp) return null;
  if (!auth) auth = getAuth(firebaseApp);
  return auth;
}

export function getCmsFirestore(): Firestore | null {
  const firebaseApp = getFirebaseApp();
  if (!firebaseApp) return null;
  if (!db) db = getFirestore(firebaseApp);
  return db;
}
