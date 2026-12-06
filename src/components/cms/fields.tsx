import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useBlocker } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { discardCmsDrafts, draftsEnabled, type SaveMode } from "@/cms/store";
import type { CmsKey } from "@/cms/types";
import { useDraftKeys } from "@/cms/use-drafts";
import { cn } from "@/lib/utils";

/** SEO = search rankings. AEO = AI answers / citations. Both = do both jobs. */
export type ContentTag = "seo" | "aeo" | "both";

const TAG_META: Record<
  ContentTag,
  { label: string; short: string; title: string; className: string }
> = {
  seo: {
    label: "SEO",
    short: "Search",
    title: "Search engines — titles, meta, slugs, headings, alt text.",
    className: "bg-[#1d1d1f] text-white",
  },
  aeo: {
    label: "AEO",
    short: "AI answers",
    title: "AI answers — clear facts, definitions, Q&A.",
    className: "bg-[var(--cms-blue)] text-white",
  },
  both: {
    label: "Both",
    short: "Search + AI",
    title: "Matters for search rankings and AI answers.",
    className: "bg-[var(--cms-blue-soft)] text-[var(--cms-blue)]",
  },
};

export function TagBadge({ tag }: { tag: ContentTag }) {
  const meta = TAG_META[tag];
  return (
    <span
      title={meta.title}
      className={cn(
        "inline-flex h-[18px] shrink-0 items-center rounded-full px-1.5 text-[10px] font-semibold tracking-[0.02em]",
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}

export function TagLegend({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1.5", className)}>
      <span className="text-[12px] text-[var(--cms-faint)]">Priority</span>
      {(Object.keys(TAG_META) as ContentTag[]).map((tag) => (
        <span key={tag} className="inline-flex items-center gap-1.5">
          <TagBadge tag={tag} />
          <span className="text-[12px] text-[var(--cms-muted)]">{TAG_META[tag].short}</span>
        </span>
      ))}
    </div>
  );
}

export const inputClass = cn(
  "h-10 w-full rounded-[var(--cms-radius-sm)] border border-[var(--cms-line)] bg-white px-3",
  "text-[15px] text-[var(--cms-ink)] placeholder:text-[var(--cms-faint)]",
  "outline-none transition-[border-color,box-shadow]",
  "focus-visible:border-[var(--cms-blue)] focus-visible:shadow-[0_0_0_3px_var(--cms-blue-soft)]",
);

export const textareaClass = cn(
  "min-h-[88px] w-full resize-y rounded-[var(--cms-radius-sm)] border border-[var(--cms-line)] bg-white px-3 py-2.5",
  "text-[15px] leading-relaxed text-[var(--cms-ink)] placeholder:text-[var(--cms-faint)]",
  "outline-none transition-[border-color,box-shadow]",
  "focus-visible:border-[var(--cms-blue)] focus-visible:shadow-[0_0_0_3px_var(--cms-blue-soft)]",
);

export const panelClass =
  "space-y-3 rounded-[var(--cms-radius)] bg-[var(--cms-surface)] p-4 shadow-[var(--cms-shadow)]";

export const pageTitleClass = "text-[28px] font-semibold tracking-[-0.02em] text-[var(--cms-ink)]";

export const pageLeadClass = "mt-1 max-w-xl text-[15px] leading-snug text-[var(--cms-muted)]";

export const sectionLabelClass =
  "text-[15px] font-semibold tracking-[-0.01em] text-[var(--cms-ink)]";

export const checkLabelClass = "flex items-center gap-2 text-[13px] text-[var(--cms-muted)]";

export const chipClass = cn(
  "inline-flex items-center rounded-full bg-white px-3 py-1.5 text-[13px] text-[var(--cms-muted)]",
  "ring-1 ring-[var(--cms-line)] transition-colors",
  "hover:text-[var(--cms-ink)]",
);

export const chipActiveClass = cn(
  "inline-flex items-center rounded-full bg-[var(--cms-blue-soft)] px-3 py-1.5",
  "text-[13px] font-medium text-[var(--cms-blue)]",
);

export const pageStackClass = "mx-auto w-full max-w-[720px] space-y-4";

export const ghostBtnClass = cn(
  "inline-flex h-9 items-center justify-center rounded-full bg-white px-3.5",
  "text-[13px] font-medium text-[var(--cms-ink)] ring-1 ring-[var(--cms-line)]",
  "transition-colors hover:bg-[var(--cms-bg)]",
);

export function CmsHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <header>
      <h1 className={pageTitleClass}>{title}</h1>
      {lead ? <p className={pageLeadClass}>{lead}</p> : null}
    </header>
  );
}

export function Field({
  label,
  help,
  tag,
  children,
}: {
  label: string;
  help?: string;
  tag?: ContentTag;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[13px] font-medium text-[var(--cms-ink)]">{label}</span>
        {tag ? <TagBadge tag={tag} /> : null}
      </span>
      {children}
      {help ? (
        <span className="mt-1 block text-[12px] leading-snug text-[var(--cms-faint)]">{help}</span>
      ) : null}
    </label>
  );
}

export function EditorPanel({
  title,
  hint,
  defaultOpen = true,
  children,
}: {
  title: string;
  hint?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <section className={panelClass}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="min-w-0">
          <span className={sectionLabelClass}>{title}</span>
          {hint ? (
            <span className="mt-0.5 block text-[12px] text-[var(--cms-faint)]">{hint}</span>
          ) : null}
        </span>
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-[var(--cms-faint)] transition-transform duration-200",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      {open ? (
        <div id={panelId} className="space-y-3 border-t border-[var(--cms-line-soft)] pt-3">
          {children}
        </div>
      ) : null}
    </section>
  );
}

/**
 * Save controls shared by every editor.
 * With Firebase: "Save draft" keeps the work private, "Publish" puts it on the live site.
 * Without Firebase (local mode) there is a single "Save".
 * `keys` are the stored modules this screen edits, so the bar can show their draft state.
 */
export function SaveBar({
  dirty,
  onSave,
  keys = [],
  note,
}: {
  dirty: boolean;
  onSave: (mode: SaveMode) => void | Promise<void>;
  keys?: readonly CmsKey[];
  note?: string;
}) {
  const withDrafts = draftsEnabled();
  const draftKeys = useDraftKeys();
  const hasDraft = withDrafts && keys.some((key) => draftKeys.includes(key));
  const [busy, setBusy] = useState<SaveMode | "discard" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);
  const [leaving, setLeaving] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useBlocker({
    shouldBlockFn: () => !window.confirm("You have unsaved changes. Leave without saving?"),
    enableBeforeUnload: dirty && !leaving,
    disabled: !dirty || leaving,
  });

  useEffect(() => {
    if (dirty) setDone(null);
  }, [dirty]);

  // A "Not saved" message is about the last attempt. Clear it as soon as the editor
  // changes anything, so it never lingers after the problem has been fixed.
  useEffect(() => {
    if (!error) return;
    const clear = (event: Event) => {
      const target = event.target as Node | null;
      if (target && barRef.current?.contains(target)) return;
      setError(null);
    };
    document.addEventListener("input", clear, true);
    document.addEventListener("click", clear, true);
    return () => {
      document.removeEventListener("input", clear, true);
      document.removeEventListener("click", clear, true);
    };
  }, [error]);

  async function handleSave(mode: SaveMode) {
    setBusy(mode);
    setError(null);
    setDone(null);
    try {
      await onSave(mode);
      setDone(
        !withDrafts
          ? "Saved."
          : mode === "draft"
            ? "Draft saved. It is not on the live site yet."
            : "Published. The live site updates within a few minutes.",
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed. Your changes are not saved.");
    } finally {
      setBusy(null);
    }
  }

  async function handleDiscard() {
    const ok = window.confirm(
      "Discard the unpublished changes in this section?\n\nThe editor goes back to what is live now. This cannot be undone.",
    );
    if (!ok) return;
    setBusy("discard");
    setError(null);
    try {
      await discardCmsDrafts(keys);
      // Editors keep their own copy of the content, so reload to show what is live.
      setLeaving(true);
      setTimeout(() => window.location.reload(), 0);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not discard the draft.");
      setBusy(null);
    }
  }

  const working = busy !== null;
  const status = error
    ? `Not saved: ${error}`
    : busy === "publish"
      ? "Publishing…"
      : busy === "discard"
        ? "Discarding…"
        : busy
          ? "Saving…"
          : dirty
            ? "Unsaved changes"
            : (done ??
              (hasDraft
                ? "Draft saved. It is not on the live site yet."
                : (note ?? (withDrafts ? "Live and up to date." : "Saved"))));

  const primary = (enabled: boolean) =>
    cn(
      "inline-flex h-9 items-center justify-center rounded-full px-4 text-[14px] font-medium text-white transition-[opacity,transform,background-color]",
      enabled
        ? "bg-[var(--cms-blue)] hover:bg-[var(--cms-blue-press)] active:scale-[0.98]"
        : "cursor-not-allowed bg-[#c7c7cc]",
    );

  const canPublish = dirty || hasDraft;

  return (
    <div
      ref={barRef}
      className="sticky bottom-0 z-10 -mx-5 mt-6 border-t border-[var(--cms-line-soft)] bg-[color-mix(in_srgb,var(--cms-bg)_88%,transparent)] px-5 py-3 backdrop-blur-xl sm:-mx-8 sm:px-8"
    >
      <div className="mx-auto flex max-w-[720px] flex-wrap items-center gap-x-3 gap-y-2">
        {withDrafts ? (
          <>
            <button
              type="button"
              disabled={!canPublish || working}
              onClick={() => {
                void handleSave("publish");
              }}
              className={primary(canPublish && !working)}
            >
              {busy === "publish" ? "Publishing…" : "Publish"}
            </button>
            <button
              type="button"
              disabled={!dirty || working}
              onClick={() => {
                void handleSave("draft");
              }}
              className={cn(
                "inline-flex h-9 items-center justify-center rounded-full bg-white px-4 text-[14px] font-medium text-[var(--cms-ink)] ring-1 ring-[var(--cms-line)] transition-colors hover:bg-[var(--cms-bg)]",
                (!dirty || working) && "cursor-not-allowed opacity-50 hover:bg-white",
              )}
            >
              {busy === "draft" ? "Saving…" : "Save draft"}
            </button>
            {hasDraft ? (
              <button
                type="button"
                disabled={working}
                onClick={() => {
                  void handleDiscard();
                }}
                className="text-[13px] text-[var(--cms-muted)] hover:text-[var(--cms-danger)] disabled:opacity-50"
              >
                Discard draft
              </button>
            ) : null}
          </>
        ) : (
          <button
            type="button"
            disabled={!dirty || working}
            onClick={() => {
              void handleSave("publish");
            }}
            className={primary(dirty && !working)}
          >
            {busy ? "Saving…" : "Save"}
          </button>
        )}
        <p
          role="status"
          className={cn(
            "min-w-0 text-[13px]",
            error
              ? "basis-full font-medium text-[var(--cms-danger)]"
              : dirty
                ? "font-medium text-[var(--cms-blue)]"
                : "text-[var(--cms-faint)]",
          )}
        >
          {status}
        </p>
      </div>
    </div>
  );
}
