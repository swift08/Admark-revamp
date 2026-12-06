import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { getCmsCache, setCmsCache } from "@/cms/cache";
import type { CmsSnapshot } from "@/cms/types";

type CmsContextValue = {
  snapshot: CmsSnapshot;
  ready: boolean;
  refresh: () => Promise<void>;
};

const CmsContext = createContext<CmsContextValue | null>(null);

/**
 * Gives the public site the CMS snapshot the server rendered with (root route loader),
 * so the browser shows exactly the same content with no fetch and no swap after load.
 */
export function CmsProvider({ initial, children }: { initial?: CmsSnapshot; children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<CmsSnapshot>(() => {
    if (initial) setCmsCache(initial);
    return initial ?? getCmsCache();
  });

  const value = useMemo(
    () => ({
      snapshot,
      ready: true,
      refresh: async () => setSnapshot(getCmsCache()),
    }),
    [snapshot],
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCmsSnapshot() {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    return {
      snapshot: getCmsCache(),
      ready: true,
      refresh: async () => undefined,
    };
  }
  return ctx;
}
