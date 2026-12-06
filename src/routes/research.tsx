import { createFileRoute } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MobileRow } from "@/components/site/MobileRow";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getPublishedPublications, getPublishedResearchArticles } from "@/cms/public";
import { formatMonth } from "@/lib/date";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";

export type ResearchBlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  href?: string;
};

export const Route = createFileRoute("/research")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("research");
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: "https://www.admarkdigitals.com/research" },
      ],
      links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/research" }],
    };
  },
  component: ResearchPage,
});

function buildResearchSchema() {
  const articles = getPublishedResearchArticles().map((article) => ({
    name: article.title.replace(/\.$/, ""),
    url: absoluteUrl(`/research/${article.slug}`),
    description: article.summary,
  }));
  const papers = getPublishedPublications().map((paper) => ({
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
          name: getPageSeo("research").title,
          description: getPageSeo("research").description,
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
  useCmsSnapshot();
  const publications = getPublishedPublications();
  const researchBlogs: readonly ResearchBlogPost[] = getPublishedResearchArticles().map(
    (article) => ({
      slug: article.slug,
      title: article.title.replace(/\.$/, ""),
      summary: article.summary,
      category: article.category,
      date: article.date,
      href: `/research/${article.slug}`,
    }),
  );

  return (
    <>
      <JsonLd data={buildResearchSchema()} />
      <PageShell>
        <Section id="research-hero" label="Research overview" tone="light" pad="roomy" cta={false}>
          <Breadcrumbs items={[{ label: "Research", path: "/research" }]} />
          <Eyebrow className="max-sm:hidden">Research and innovation</Eyebrow>
          <Heading
            size="display"
            as="h1"
            text="Research by our founders, and notes from the field."
            accent="our founders,"
            className="max-w-4xl max-sm:text-[2rem] sm:mt-4"
          />
          <p className="type-body-lg mt-3 max-w-2xl text-tone-muted sm:mt-5">
            Peer-reviewed publications in IEEE Xplore and IJERT, alongside practical articles on
            custom software, automation, and operations.
          </p>
        </Section>

        <Section id="papers" label="Published papers" tone="tint" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Publications</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Published in IEEE Xplore and IJERT."
            accent="IEEE Xplore and IJERT."
            className="sm:mt-3"
          />

          <ol className="mt-3 divide-y divide-tone-line border-y border-tone-line sm:mt-8">
            {publications.map((paper, idx) => (
              <li key={paper.href} className="py-4 sm:py-5">
                <a
                  href={paper.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto]"
                >
                  <span className="type-caption font-medium text-tone-accent-text tabular-nums max-sm:hidden">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="type-h3 text-tone-fg group-hover:underline">{paper.title}</h3>
                    <p className="type-caption mt-1 text-tone-muted">
                      {paper.authors} · {paper.source}
                    </p>
                  </div>
                  <span className="type-caption inline-flex min-h-11 items-center gap-1 font-medium text-tone-fg">
                    <span className="max-sm:sr-only">Read</span>
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="notes" label="R&D notes" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">R&D notes</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Articles and field notes."
            accent="field notes."
            className="sm:mt-3"
          />

          {researchBlogs.length > 0 ? (
            <MobileRow
              className="mt-4 sm:mt-8"
              desktopClassName="sm:grid sm:grid-cols-1 sm:gap-5 md:grid-cols-3"
            >
              {researchBlogs.map((post) => (
                <article
                  key={post.slug}
                  className="flex flex-col justify-between rounded-card border border-tone-line bg-[#f5f5f6] p-4 max-sm:w-[78%] max-sm:shrink-0 sm:p-6"
                >
                  <div>
                    <p className="type-caption text-tone-muted">
                      {post.category} · {formatMonth(post.date)}
                    </p>
                    <h3 className="type-h3 mt-2 text-tone-fg">{post.title}</h3>
                    <p className="type-body mt-2 text-tone-muted max-sm:line-clamp-4">
                      {post.summary}
                    </p>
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
            </MobileRow>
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
              <Eyebrow className="max-sm:hidden">Work with us</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Have a problem worth engineering?"
                accent="worth engineering?"
                className="max-w-2xl sm:mt-3"
              />
            </div>
            <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
