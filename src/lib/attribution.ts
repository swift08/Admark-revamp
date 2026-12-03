/**
 * Ad attribution for the session. Reads the campaign parameters from the URL, keeps them in
 * sessionStorage so they survive navigation, and formats them for the WhatsApp message footer.
 */

const KEYS = ["utm_source", "utm_medium", "utm_campaign", "gclid", "fbclid"] as const;

export type AttributionKey = (typeof KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORAGE_KEY = "admark_attribution";
const MAX_LENGTH = 200;

/** Read what is saved for this session. Never throws (storage can be blocked). */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};
    const result: Attribution = {};
    for (const key of KEYS) {
      const value = (parsed as Record<string, unknown>)[key];
      if (typeof value === "string" && value) result[key] = value;
    }
    return result;
  } catch {
    return {};
  }
}

/**
 * Call once when the page loads. If the URL carries any campaign parameter, save them for the
 * session (a newer ad click replaces the older one). With none in the URL, keep what was saved.
 * Returns the attribution now in effect.
 */
export function captureAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const found: Attribution = {};
  for (const key of KEYS) {
    const value = params.get(key)?.trim();
    if (value) found[key] = value.slice(0, MAX_LENGTH);
  }
  if (Object.keys(found).length === 0) return getAttribution();
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(found));
  } catch {
    // Storage blocked: the values still apply to this page view.
  }
  return found;
}

/** Footer lines for the WhatsApp message, or an empty string when nothing was captured. */
export function attributionFooter(attribution: Attribution): string {
  const lines = KEYS.filter((key) => attribution[key]).map((key) => `${key}: ${attribution[key]}`);
  return lines.length > 0 ? `\n\n---\n${lines.join("\n")}` : "";
}
