import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageShell } from "@/components/site/PageShell";
import { Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_TOOLS_URL } from "@/data/preview-landing";
import { getPublishedFounders, getPublishedResearchArticles } from "@/cms/public";
import { SITE_COMPANY_LINKS, SITE_LEGAL_LINKS, SITE_PRODUCT_LINKS } from "@/data/site-links";
import { getMergedServicePages } from "@/lib/cms-services";

const TITLE = "HTML Sitemap | Admark Digitals";
const DESCRIPTION =
  "Every main page on the Admark Digitals website in one list: services, work, products and tools, company pages and legal pages.";

export const Route = createFileRoute("/sitemap")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/sitemap" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/sitemap" }],
  }),
  component: SitemapPage,
});

const GROUP_TITLE = "type-h3 text-tone-fg";
const LIST_LINK =
  "type-body inline-flex min-h-11 items-center text-tone-muted underline-offset-4 transition-colors hover:text-tone-fg hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 lg:min-h-9";

function SitemapPage() {
  // Subscribe so the list updates when the CMS hydrates.
  useCmsSnapshot();
  const researchArticles = getPublishedResearchArticles();
  const servicePages = getMergedServicePages().filter((page) => page.indexable !== false);
  const founders = getPublishedFounders();
  return (
    <PageShell>
      <Section id="sitemap" label="Sitemap" tone="light" pad="roomy" cta={false}>
        <Breadcrumbs items={[{ label: "Sitemap", path: "/sitemap" }]} />
        <Eyebrow>Sitemap</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Every page, one list."
          accent="one list."
          className="mt-4"
        />

        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Main pages">
            <h2 className={GROUP_TITLE}>Main pages</h2>
            <ul className="mt-2">
              <li>
                <Link to="/" className={LIST_LINK}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className={LIST_LINK}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/work" className={LIST_LINK}>
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/work/trust-and-hope" className={LIST_LINK}>
                  Trust &amp; Hope Radiology case study
                </Link>
              </li>
              <li>
                <Link to="/products" className={LIST_LINK}>
                  Products & Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className={LIST_LINK}>
                  About Admark
                </Link>
              </li>
              <li>
                <Link to="/contact" className={LIST_LINK}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className={GROUP_TITLE}>Services</h2>
            <ul className="mt-2">
              {servicePages.map((page) => (
                <li key={page.slug}>
                  <Link to="/services/$slug" params={{ slug: page.slug }} className={LIST_LINK}>
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-10">
            <nav aria-label="Products and tools">
              <h2 className={GROUP_TITLE}>Products and tools</h2>
              <ul className="mt-2">
                {SITE_PRODUCT_LINKS.map((item) => (
                  <li key={item.hash}>
                    <Link to="/products" hash={item.hash} className={LIST_LINK}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={PREVIEW_TOOLS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LIST_LINK}
                  >
                    Sticker Sheet Maker
                  </a>
                </li>
                <li>
                  <Link to="/tools" className={LIST_LINK}>
                    All Free Tools
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Company">
              <h2 className={GROUP_TITLE}>Company</h2>
              <ul className="mt-2">
                {SITE_COMPANY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={LIST_LINK}>
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/scan" className={LIST_LINK}>
                    Meet the Founders
                  </Link>
                </li>
                {founders.map((founder) => (
                  <li key={founder.slug}>
                    <Link to="/scan/$slug" params={{ slug: founder.slug }} className={LIST_LINK}>
                      {founder.name}
                    </Link>
                  </li>
                ))}
                {researchArticles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      to="/research/$slug"
                      params={{ slug: article.slug }}
                      className={LIST_LINK}
                    >
                      {article.title.replace(/\.$/, "")}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Legal">
              <h2 className={GROUP_TITLE}>Legal</h2>
              <ul className="mt-2">
                {SITE_LEGAL_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={LIST_LINK}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
