import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_PAPERS } from "@/data/preview-landing";
import { RESEARCH_ARTICLES } from "@/data/research-articles";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";

const TITLE = "Research and Innovation | Admark Digitals";
const DESCRIPTION =
  "Published IEEE Xplore and IJERT research papers by the Admark Digitals founders, plus R&D notes on transformer monitoring and source-grounded AI.";

export type ResearchBlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  href?: string;
};

/**
 * Blog articles come from src/data/research-articles.ts, so the listing and article pages
 * always match.
 */
const RESEARCH_BLOGS: readonly ResearchBlogPost[] = RESEARCH_ARTICLES.map((article) => ({
  slug: article.slug,
  title: article.title.replace(/\.$/, ""),
  summary: article.summary,
  category: article.category,
  date: article.date,
  href: `/research/${article.slug}`,
}));


export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/research" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/research" }],
  }),
  component: ResearchPage,
});

function buildResearchSchema() {
  const articles = RESEARCH_ARTICLES.map((article) => ({
    name: article.title.replace(/\.$/, ""),
    url: absoluteUrl(`/research/${article.slug}`),
    description: article.summary,
  }));
  const papers = PREVIEW_PAPERS.map((paper) => ({
    name: paper.title,
    url: paper.href,
    description: `${paper.authors} · ${paper.source}`,
  }));
  const listId = `${absoluteUrl("/research")}#itemlist`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "CollectionPage",
          path: "/research",
          name: TITLE,
          description: DESCRIPTION,
        }),
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Admark Digitals research",
        numberOfItems: articles.length + papers.length,
        itemListElement: [
          ...papers.map((paper, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "ScholarlyArticle",
              name: paper.name,
              url: paper.url,
              description: paper.description,
              publisher: orgRef(),
            },
          })),
          ...articles.map((article, index) => ({
            "@type": "ListItem",
            position: papers.length + index + 1,
            item: {
              "@type": "Article",
              name: article.name,
              url: article.url,
              description: article.description,
              publisher: orgRef(),
            },
          })),
        ],
      },
    ],
  };
}

function ResearchPage() {
  return (
    <>
      <JsonLd data={buildResearchSchema()} />
      <PageShell>
      <Section id="research-hero" label="Research overview" tone="light" pad="roomy" cta={false}>
        <Eyebrow>Research and innovation</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Research by our founders, and notes from the field."
          accent="our founders,"
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">
          Peer-reviewed publications in IEEE Xplore and IJERT, alongside practical articles on
          custom software, automation, and operations.
        </p>
      </Section>

      <Section id="papers" label="Published papers" tone="tint" pad="regular" cta={false}>
        <Eyebrow>Publications</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Published in IEEE Xplore and IJERT."
          accent="IEEE Xplore and IJERT."
          className="mt-3"
        />

        <ol className="mt-8 divide-y divide-tone-line border-y border-tone-line">
          {PREVIEW_PAPERS.map((paper, idx) => (
            <li key={paper.href} className="py-5">
              <a
                href={paper.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-baseline gap-4"
              >
                <span className="type-caption font-medium text-tone-accent tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h3 text-tone-fg group-hover:underline">{paper.title}</h3>
                  <p className="type-caption mt-1 text-tone-muted">
                    {paper.authors} · {paper.source}
                  </p>
                </div>
                <span className="type-caption inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg">
                  Read
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="notes" label="R&D notes" tone="light" pad="regular" cta={false}>
        <Eyebrow>R&D notes</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Articles and field notes."
          accent="field notes."
          className="mt-3"
        />

        {RESEARCH_BLOGS.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {RESEARCH_BLOGS.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-card border border-tone-line bg-[#f5f5f6] p-6"
              >
                <div>
                  <p className="type-caption text-tone-muted">
                    {post.category} · {post.date}
                  </p>
                  <h3 className="type-h3 mt-2 text-tone-fg">{post.title}</h3>
                  <p className="type-body mt-2 text-tone-muted">{post.summary}</p>
                </div>
                {post.href ? (
                  <a
                    href={post.href}
                    className="type-caption mt-5 inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg hover:underline"
                  >
                    Read article
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-card border border-tone-line bg-[#f5f5f6] p-6 sm:p-8">
            <p className="type-body-lg font-medium text-tone-fg">
              More R&D notes will appear here as projects mature.
            </p>
            <p className="type-body mt-2 max-w-xl text-tone-muted">
              Deep dives on ERP builds, WhatsApp automation, and replacing spreadsheets with
              purpose-built software.
            </p>
          </div>
        )}
      </Section>

      <Section id="research-cta" label="Work with us" tone="red" pad="regular" cta={false}>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Work with us</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Have a problem worth engineering?"
              accent="worth engineering?"
              className="mt-3 max-w-2xl"
            />
          </div>
          <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
        </div>
      </Section>
    </PageShell>
    </>
  );
}
