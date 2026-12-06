import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from "firebase/auth";
import { getCmsAuth } from "@/cms/firebase";
import { isCmsTeamEmail } from "@/cms/team";

function isCmsTeamUser(user: User) {
  return Boolean(user.emailVerified && isCmsTeamEmail(user.email));
}

/** Rules only accept a Google sign-in, so a password session cannot open the editor. */
async function isGoogleTeamSession(user: User) {
  if (!isCmsTeamUser(user)) return false;
  const token = await user.getIdTokenResult();
  return token.signInProvider === "google.com";
}

export function subscribeCmsAuth(callback: (user: User | null) => void) {
  const auth = getCmsAuth();
  if (!auth) {
    callback(null);
    return () => undefined;
  }
  return onAuthStateChanged(auth, (user) => {
    if (!user) {
      callback(null);
      return;
    }
    void isGoogleTeamSession(user)
      .then((allowed) => {
        if (allowed) {
          callback(user);
          return;
        }
        void signOut(auth);
        callback(null);
      })
      .catch(() => {
        void signOut(auth);
        callback(null);
      });
  });
}

export async function signInCmsWithGoogle() {
  const auth = getCmsAuth();
  if (!auth) throw new Error("Firebase Auth is not configured.");
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  if (!(await isGoogleTeamSession(cred.user))) {
    await signOut(auth);
    throw new Error("This Google account is not on the CMS team.");
  }
  return cred.user;
}

export async function signOutCms() {
  const auth = getCmsAuth();
  if (auth) await signOut(auth);
}

export function cmsAuthErrorMessage(error: unknown) {
  const code =
    typeof error === "object" && error && "code" in error
      ? String((error as { code: unknown }).code)
      : "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "Sign-in cancelled.";
  }
  if (code === "auth/popup-blocked") {
    return "The browser blocked the Google window. Allow popups and try again.";
  }
  if (code === "auth/unauthorized-domain") {
    return "This domain is not authorized for Google sign-in yet.";
  }
  if (code === "auth/too-many-requests") {
    return "Too many attempts. Wait a moment and try again.";
  }
  if (error instanceof Error && error.message.includes("CMS team")) return error.message;
  if (error instanceof Error && error.message.includes("not configured")) return error.message;
  return "Could not sign in with Google.";
}
