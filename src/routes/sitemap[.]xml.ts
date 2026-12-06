import { createFileRoute } from "@tanstack/react-router";
import { getPublishedFounders, getPublishedResearchArticles } from "@/cms/public";
import { ensureCmsSnapshot } from "@/cms/ssr";
import { getMergedServicePages } from "@/lib/cms-services";
import { SITE_ORIGIN } from "@/lib/seo";

type Entry = {
  path: string;
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  priority: string;
  lastmod?: string;
};

const STATIC_PAGES: readonly Entry[] = [
  { path: "/", changefreq: "daily", priority: "1.0" },
  { path: "/services", changefreq: "weekly", priority: "0.9" },
  { path: "/work", changefreq: "weekly", priority: "0.8" },
  { path: "/work/trust-and-hope", changefreq: "monthly", priority: "0.7" },
  { path: "/products", changefreq: "weekly", priority: "0.8" },
  { path: "/tools", changefreq: "monthly", priority: "0.6" },
  { path: "/research", changefreq: "weekly", priority: "0.7" },
  { path: "/about", changefreq: "monthly", priority: "0.7" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
  { path: "/careers", changefreq: "weekly", priority: "0.6" },
  { path: "/scan", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy", changefreq: "yearly", priority: "0.3" },
  { path: "/terms", changefreq: "yearly", priority: "0.3" },
  { path: "/sitemap", changefreq: "monthly", priority: "0.3" },
];

/** Only full YYYY-MM-DD dates are valid lastmod values; anything else is left out. */
function isoDate(value: string | undefined) {
  return value && /^\d{4}-\d{2}-\d{2}/.test(value) ? value.slice(0, 10) : undefined;
}

function escapeXml(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

async function buildEntries(): Promise<Entry[]> {
  await ensureCmsSnapshot();
  const services: Entry[] = getMergedServicePages()
    .filter((page) => page.indexable !== false)
    .map((page) => ({ path: `/services/${page.slug}`, changefreq: "weekly", priority: "0.9" }));
  const research: Entry[] = getPublishedResearchArticles().map((article) => ({
    path: `/research/${article.slug}`,
    changefreq: "monthly",
    priority: "0.6",
    lastmod: isoDate(article.date),
  }));
  const founders: Entry[] = getPublishedFounders().map((founder) => ({
    path: `/scan/${founder.slug}`,
    changefreq: "monthly",
    priority: "0.5",
  }));
  return [...STATIC_PAGES, ...services, ...research, ...founders];
}

function renderSitemap(entries: Entry[]) {
  const urls = entries
    .map((entry) =>
      [
        "  <url>",
        `    <loc>${escapeXml(`${SITE_ORIGIN}${entry.path}`)}</loc>`,
        ...(entry.lastmod ? [`    <lastmod>${entry.lastmod}</lastmod>`] : []),
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        "  </url>",
      ].join("\n"),
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Built from the published CMS content on each request (CMS reads are cached for a minute). */
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(renderSitemap(await buildEntries()), {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
          },
        }),
    },
  },
});
