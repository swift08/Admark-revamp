import { useSyncExternalStore } from "react";
import { getDraftKeys, getServerDraftKeys, subscribeDrafts } from "@/cms/store";
import type { CmsKey } from "@/cms/types";

/** Modules with unpublished changes. Re-renders when a draft is saved, published or discarded. */
export function useDraftKeys(): readonly CmsKey[] {
  return useSyncExternalStore(subscribeDrafts, getDraftKeys, getServerDraftKeys);
}
