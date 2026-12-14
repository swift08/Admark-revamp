/**
 * Firebase settings for the CMS, with no Firebase SDK import, so public pages can check
 * whether Firebase is configured without downloading the SDK.
 */
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

export function isFirebaseConfigured() {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

/** Firebase-free editing is permitted only on a loopback Vite development server. */
export function canUseLocalCms() {
  return (
    import.meta.env.DEV &&
    typeof window !== "undefined" &&
    ["localhost", "127.0.0.1", "::1"].includes(window.location.hostname)
  );
}

/** Firestore paths: one doc per module under collection `cms` (what the live site shows). */
export const CMS_COLLECTION = "cms";

/**
 * Unpublished work in progress, same document ids. The rules let only the team read it,
 * so a draft is never visible on the public site or through the public REST API.
 */
export const CMS_DRAFTS_COLLECTION = "cmsDrafts";

/** Team-only reports used by the private CMS performance dashboard. */
export const CMS_ADMIN_COLLECTION = "cmsAdmin";
