import { GTM_ID, isGtmConfigured } from "@/lib/gtm";

/** Official GTM noscript fallback — place immediately after opening <body>. */
export function GtmNoscript() {
  if (!isGtmConfigured() || !GTM_ID) return null;

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height={0}
        width={0}
        title="Google Tag Manager"
        style={{ position: "absolute", width: 0, height: 0, border: 0 }}
      />
    </noscript>
  );
}
