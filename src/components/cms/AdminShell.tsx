import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import type { User } from "firebase/auth";
import { cmsAuthErrorMessage, signInCmsWithGoogle, signOutCms, subscribeCmsAuth } from "@/cms/auth";
import { CMS_MODULES, CMS_MODULE_KEY } from "@/cms/types";
import { canUseLocalCms, isFirebaseConfigured } from "@/cms/firebase";
import { hydrateCmsCache, importSeedToFirestore } from "@/cms/store";
import { useDraftKeys } from "@/cms/use-drafts";
import { cn } from "@/lib/utils";
import "./cms.css";

export const SEED_CONFIRM =
  "Replace ALL live website content with the built-in starter content? Every edit made in the CMS will be lost. This cannot be undone.";

function LoginGate() {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function signIn() {
    setBusy(true);
    setError(null);
    try {
      await signInCmsWithGoogle();
    } catch (err) {
      setError(cmsAuthErrorMessage(err));
      setBusy(false);
    }
  }

  return (
    <div className="cms-app flex min-h-screen items-center justify-center bg-[var(--cms-bg)] px-4">
      <div className="w-full max-w-[380px] rounded-[18px] bg-[var(--cms-surface)] p-8 shadow-[var(--cms-shadow)]">
        <p className="text-[13px] font-medium text-[var(--cms-faint)]">Admark</p>
        <h1 className="mt-1 text-[28px] font-semibold tracking-[-0.02em] text-[var(--cms-ink)]">
          Content CMS
        </h1>
        <p className="mt-2 text-[15px] text-[var(--cms-muted)]">
          Sign in with the Google account on the Admark team.
        </p>

        {error ? <p className="mt-4 text-[13px] text-[var(--cms-danger)]">{error}</p> : null}

        <button
          type="button"
          disabled={busy}
          onClick={() => {
            void signIn();
          }}
          className="mt-6 inline-flex h-10 w-full items-center justify-center rounded-full bg-[var(--cms-blue)] text-[15px] font-medium text-white transition-[background-color,transform] hover:bg-[var(--cms-blue-press)] active:scale-[0.98] disabled:opacity-70"
        >
          {busy ? "Signing in…" : "Continue with Google"}
        </button>
      </div>
    </div>
  );
}

function NavLink({
  to,
  label,
  active,
  exact = false,
  draft = false,
}: {
  to: string;
  label: string;
  active: boolean;
  exact?: boolean;
  draft?: boolean;
}) {
  return (
    <Link
      to={to}
      activeOptions={{ exact }}
      className={cn(
        "flex items-center justify-between gap-2 rounded-[8px] px-3 py-[7px] text-[13px] transition-colors",
        active
          ? "bg-[var(--cms-blue)] font-medium text-white"
          : "text-[var(--cms-ink)] hover:bg-black/[0.04]",
      )}
    >
      {label}
      {draft ? (
        <span
          title="Unpublished changes"
          className={cn(
            "rounded-full px-1.5 text-[10px] font-semibold",
            active ? "bg-white/25 text-white" : "bg-[#fff1d6] text-[#8a5a00]",
          )}
        >
          Draft
        </span>
      ) : null}
    </Link>
  );
}

export function AdminShell({ children }: { children?: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [content, setContent] = useState<"loading" | "ready" | "error">("loading");
  const [loadAttempt, setLoadAttempt] = useState(0);
  const draftKeys = useDraftKeys();

  useEffect(() => {
    const unsub = subscribeCmsAuth((next) => {
      setUser(next);
      setReady(true);
    });
    return unsub;
  }, []);

  // Load the live content and, once signed in, the team's drafts. Nothing loads before sign-in.
  const uid = user?.uid;
  useEffect(() => {
    if (!ready) return;
    // Local editing is a development convenience. A production build without Firebase must
    // never fall back to an unauthenticated editor.
    if (!isFirebaseConfigured() && !canUseLocalCms()) return;
    if (isFirebaseConfigured() && !uid) {
      setContent("ready");
      return;
    }
    let cancelled = false;
    setContent("loading");
    hydrateCmsCache()
      .then(() => {
        if (!cancelled) setContent("ready");
      })
      .catch((error) => {
        console.warn("[cms] Could not load the content", error);
        if (!cancelled) setContent("error");
      });
    return () => {
      cancelled = true;
    };
  }, [ready, uid, loadAttempt]);

  useEffect(() => {
    setNavOpen(false);
  }, [pathname]);

  if (!ready) {
    return (
      <div className="cms-app flex min-h-screen items-center justify-center bg-[var(--cms-bg)]">
        <p className="text-[14px] text-[var(--cms-muted)]">Loading content…</p>
      </div>
    );
  }

  if (!isFirebaseConfigured() && !canUseLocalCms()) {
    return (
      <div className="cms-app flex min-h-screen items-center justify-center bg-[var(--cms-bg)] px-4">
        <div className="w-full max-w-[420px] rounded-[18px] bg-[var(--cms-surface)] p-8 text-center shadow-[var(--cms-shadow)]">
          <p className="text-[15px] font-semibold text-[var(--cms-ink)]">
            The CMS is temporarily unavailable.
          </p>
          <p className="mt-2 text-[13px] text-[var(--cms-muted)]">
            Secure sign-in is not configured for this site. Please contact the Admark team.
          </p>
        </div>
      </div>
    );
  }

  if (content === "loading") {
    return (
      <div className="cms-app flex min-h-screen items-center justify-center bg-[var(--cms-bg)]">
        <p className="text-[14px] text-[var(--cms-muted)]">Loading content…</p>
      </div>
    );
  }

  if (isFirebaseConfigured() && !user) {
    return <LoginGate />;
  }

  if (content === "error") {
    return (
      <div className="cms-app flex min-h-screen items-center justify-center bg-[var(--cms-bg)] px-4">
        <div className="w-full max-w-[380px] rounded-[18px] bg-[var(--cms-surface)] p-8 text-center shadow-[var(--cms-shadow)]">
          <p className="text-[15px] font-semibold text-[var(--cms-ink)]">
            Couldn&apos;t load the content.
          </p>
          <p className="mt-2 text-[13px] text-[var(--cms-muted)]">
            Editing is paused so an old copy can&apos;t overwrite the site. Check your connection
            and try again. If this keeps happening, the account may not be on the team list.
          </p>
          <button
            type="button"
            onClick={() => setLoadAttempt((n) => n + 1)}
            className="mt-5 inline-flex h-9 items-center justify-center rounded-full bg-[var(--cms-blue)] px-4 text-[14px] font-medium text-white hover:bg-[var(--cms-blue-press)]"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cms-app min-h-screen bg-[var(--cms-bg)] text-[var(--cms-ink)]">
      <div className="sticky top-0 z-30 flex h-12 items-center justify-between border-b border-[var(--cms-line-soft)] bg-[color-mix(in_srgb,var(--cms-bg)_85%,transparent)] px-4 backdrop-blur-xl md:hidden">
        <button
          type="button"
          className="text-[13px] font-medium text-[var(--cms-blue)]"
          onClick={() => setNavOpen((v) => !v)}
        >
          {navOpen ? "Done" : "Menu"}
        </button>
        <p className="text-[13px] font-semibold">CMS</p>
        <Link to="/" className="text-[13px] font-medium text-[var(--cms-blue)]">
          Site
        </Link>
      </div>

      {navOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/20 md:hidden"
          onClick={() => setNavOpen(false)}
        />
      ) : null}

      <div className="mx-auto flex min-h-screen max-w-[1200px]">
        <aside
          className={cn(
            "z-40 flex w-[220px] shrink-0 flex-col border-r border-[var(--cms-line-soft)] bg-[var(--cms-bg)]",
            "fixed inset-y-0 left-0 pt-12 md:static md:pt-0",
            navOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
            "transition-transform duration-200 ease-out md:transition-none",
          )}
        >
          <div className="px-4 pt-6 pb-3">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <p className="text-[11px] font-medium tracking-[0.02em] text-[var(--cms-faint)] uppercase">
                  Admark
                </p>
                <p className="mt-0.5 text-[17px] font-semibold tracking-[-0.02em]">CMS</p>
              </div>
              <Link
                to="/"
                className="hidden text-[12px] font-medium text-[var(--cms-blue)] md:inline"
              >
                Site
              </Link>
            </div>
            <p className="mt-1 text-[11px] text-[var(--cms-faint)]">
              {user?.email ?? (isFirebaseConfigured() ? "Firebase connected" : "Local mode")}
            </p>
          </div>

          <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 pb-4" aria-label="CMS modules">
            <NavLink
              to="/admin"
              label="Overview"
              exact
              active={pathname === "/admin" || pathname === "/admin/"}
              draft={draftKeys.length > 0}
            />
            <div className="my-2 mx-2 h-px bg-[var(--cms-line-soft)]" />
            {CMS_MODULES.map((mod) => (
              <NavLink
                key={mod.id}
                to={mod.path}
                exact
                label={mod.title}
                active={pathname === mod.path}
                draft={draftKeys.includes(CMS_MODULE_KEY[mod.id])}
              />
            ))}
          </nav>

          <div className="space-y-2 border-t border-[var(--cms-line-soft)] px-4 py-4">
            {isFirebaseConfigured() ? (
              <button
                type="button"
                className="block text-[12px] text-[var(--cms-muted)] hover:text-[var(--cms-ink)]"
                onClick={() => {
                  if (!window.confirm(SEED_CONFIRM)) return;
                  void (async () => {
                    try {
                      await importSeedToFirestore();
                      setImportMsg("Seed imported.");
                    } catch (error) {
                      setImportMsg(error instanceof Error ? error.message : "Import failed.");
                    }
                  })();
                }}
              >
                Import seed
              </button>
            ) : null}
            {importMsg ? <p className="text-[11px] text-[var(--cms-faint)]">{importMsg}</p> : null}
            {user ? (
              <button
                type="button"
                className="block text-[12px] text-[var(--cms-muted)] hover:text-[var(--cms-ink)]"
                onClick={() => {
                  void signOutCms();
                }}
              >
                Sign out
              </button>
            ) : null}
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <div className="px-5 py-6 sm:px-8 sm:py-8">{children ?? <Outlet />}</div>
        </main>
      </div>
    </div>
  );
}
