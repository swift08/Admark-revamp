import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";
import { SERVICE_PAGES } from "./src/data/service-pages";
import { RESEARCH_ARTICLES } from "./src/data/research-articles";

/**
 * Marketing routes are static content, so they are prerendered at build time and
 * served from the CDN edge instead of running a server function on every request.
 * `/services/$slug` is dynamic, so every slug is listed explicitly.
 */
const PRERENDER_PATHS = [
  "/",
  "/services",
  "/work",
  "/work/trust-and-hope",
  "/research",
  "/careers",
  "/privacy",
  "/terms",
  "/sitemap",
  "/about",
  "/contact",
  "/products",
  "/tools",
  "/scan",
  ...SERVICE_PAGES.map((item) => `/services/${item.slug}`),
  ...RESEARCH_ARTICLES.map((article) => `/research/${article.slug}`),
];

export default defineConfig({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      server: { entry: "server" },
      pages: PRERENDER_PATHS.map((path) => ({ path })),
      prerender: {
        enabled: true,
        // Only the listed pages, not whatever links the crawler happens to find.
        crawlLinks: false,
        failOnError: true,
      },
    }),
    nitro({
      preset: process.env.VERCEL ? "vercel" : "node-server",
      // Anything that still renders on demand (404s, /scan/$slug) runs in Mumbai.
      vercel: { functions: { regions: ["bom1"] } },
    }),
    viteReact(),
  ],
});
