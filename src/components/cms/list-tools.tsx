import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import { draftsEnabled } from "@/cms/store";
import { cn } from "@/lib/utils";

const iconBtn =
  "inline-flex size-8 items-center justify-center rounded-full text-[var(--cms-muted)] hover:bg-black/[0.05] hover:text-[var(--cms-ink)] disabled:opacity-30 disabled:hover:bg-transparent";

/** Move up / move down / delete for one item in a list. Leave `onMove` out for lists with no order. */
export function ItemTools({
  index,
  count,
  onMove,
  onDelete,
  deleteLabel = "Delete",
  className,
}: {
  index: number;
  count: number;
  onMove?: (by: -1 | 1) => void;
  onDelete?: () => void;
  deleteLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {onMove ? (
        <>
          <button
            type="button"
            aria-label="Move up"
            title="Move up"
            className={iconBtn}
            disabled={index <= 0}
            onClick={() => onMove(-1)}
          >
            <ArrowUp className="size-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label="Move down"
            title="Move down"
            className={iconBtn}
            disabled={index >= count - 1}
            onClick={() => onMove(1)}
          >
            <ArrowDown className="size-4" aria-hidden />
          </button>
        </>
      ) : null}
      {onDelete ? (
        <button
          type="button"
          aria-label={deleteLabel}
          title={deleteLabel}
          className={iconBtn}
          onClick={onDelete}
        >
          <Trash2 className="size-4" aria-hidden />
        </button>
      ) : null}
    </div>
  );
}

/**
 * Ask before deleting. With drafts on, the delete only changes the draft, so the message says
 * so: it leaves the live site when published and "Discard draft" brings it back until then.
 */
export function confirmDelete(what: string, consequence?: string): boolean {
  const when = draftsEnabled()
    ? "It is removed from your draft and leaves the live site only when you publish. Until then, Discard draft brings it back."
    : "It is removed when you save.";
  return window.confirm(`Delete ${what}?\n\n${consequence ? `${consequence}\n\n` : ""}${when}`);
}

/** Lists shown in a fixed order by the public site. */
export function bySortOrder<T extends { sortOrder: number }>(list: readonly T[]): T[] {
  return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
}

/** Swap an item with its neighbour and renumber `sortOrder` so the public order matches. */
export function moveItem<T extends { sortOrder: number }>(
  list: readonly T[],
  index: number,
  by: -1 | 1,
): T[] {
  const target = index + by;
  if (index < 0 || target < 0 || target >= list.length) return [...list];
  const next = [...list];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item!);
  return next.map((entry, i) => ({ ...entry, sortOrder: i }));
}

/** Position for a newly added item: last. */
export function nextSortOrder(list: readonly { sortOrder: number }[]): number {
  return list.length === 0 ? 0 : Math.max(...list.map((item) => item.sortOrder)) + 1;
}

/** Move one entry in a plain array (rows with no sortOrder, such as FAQs). */
export function moveRow<T>(list: readonly T[], index: number, by: -1 | 1): T[] {
  const target = index + by;
  if (index < 0 || target < 0 || target >= list.length) return [...list];
  const next = [...list];
  const [item] = next.splice(index, 1);
  next.splice(target, 0, item!);
  return next;
}
