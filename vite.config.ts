import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";

/**
 * Pages are NOT prerendered: the CMS content has to be read when a page is requested, so an
 * edit in /admin reaches the live site (and search engines) without a redeploy. Instead the
 * server renders each page and Vercel's CDN keeps it for a minute, then refreshes it in the
 * background (stale-while-revalidate), so visitors still get edge-cached responses.
 */
const PAGE_CACHE = "public, max-age=0, s-maxage=60, stale-while-revalidate=600";

/**
 * Baseline security headers for every page. The CSP allows what the site really loads: Google
 * Tag Manager and the tags in its container (GA4, Google Ads signals, Meta Pixel), Google Maps,
 * and Firebase Auth and Firestore. A new third-party tag added in GTM must also be added here, or
 * the browser blocks it. It keeps 'unsafe-inline' because the router and GTM inject inline
 * scripts. Tighten it with nonces later if that is ever needed.
 */
const GOOGLE_TAGS = [
  "https://*.googletagmanager.com",
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.g.doubleclick.net",
  "https://www.googleadservices.com",
  "https://pagead2.googlesyndication.com",
  "https://www.google.com",
  "https://*.google.com",
  "https://*.google.co.in",
].join(" ");
const META_PIXEL = "https://connect.facebook.net https://www.facebook.com";
/**
 * The Meta Pixel (4707370986148569) is linked to a Meta Conversions API Gateway. Its config tells
 * the browser to also send each event to this endpoint, and to the fallback if that fails. These
 * are the two exact hosts, never a wildcard for all of AWS or Google Cloud. If Meta re-provisions
 * the gateway the hostnames change; a console error saying `/events?cee=no` violates the CSP is
 * the sign to update them (or switch the gateway off in Events Manager).
 */
const META_GATEWAY =
  "https://7r-3c0d146726ae4cb698a4c85f7b2ff5f9.ecs.us-west-2.on.aws https://vwdb33u4tj1q.cloud.run";
const FIREBASE =
  "https://*.googleapis.com wss://*.googleapis.com https://*.firebaseapp.com https://*.firebaseio.com wss://*.firebaseio.com";

const SECURITY_HEADERS = {
  "content-security-policy": [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline' https://apis.google.com ${GOOGLE_TAGS} https://connect.facebook.net`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self' data:",
    `connect-src 'self' ${GOOGLE_TAGS} ${META_PIXEL} ${META_GATEWAY} ${FIREBASE}`,
    "frame-src https://*.googletagmanager.com https://td.doubleclick.net https://maps.google.com https://www.google.com https://*.firebaseapp.com https://accounts.google.com https://www.facebook.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
  ].join("; "),
  "x-content-type-options": "nosniff",
  "x-frame-options": "SAMEORIGIN",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
};

export default defineConfig(({ command }) => {
  // The CSP would block Vite's hot-reload socket, so only builds get the security headers.
  const security = command === "build" ? SECURITY_HEADERS : {};
  return {
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        server: { entry: "server" },
      }),
      nitro({
        preset: process.env.VERCEL ? "vercel" : "node-server",
        // Server-rendered pages run in Mumbai, next to most visitors.
        vercel: { functions: { regions: ["bom1"] } },
        routeRules: {
          "/**": { headers: { ...security, "cache-control": PAGE_CACHE } },
          // The admin is a signed-in app: never cache it.
          "/admin/**": { headers: { ...security, "cache-control": "no-store" } },
        },
      }),
      viteReact(),
    ],
  };
});
