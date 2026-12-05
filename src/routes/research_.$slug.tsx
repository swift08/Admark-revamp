import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import {
  getResearchArticle,
  RESEARCH_ARTICLES,
  type ResearchArticle,
} from "@/data/research-articles";
import { absoluteUrl, orgRef } from "@/lib/schema";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const SITE = "https://www.admarkdigitals.com";

export const Route = createFileRoute("/research_/$slug")({
  loader: ({ params }): ResearchArticle => {
    const article = getResearchArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => {
    const article = loaderData as ResearchArticle | undefined;
    const href = article ? `${SITE}/research/${article.slug}` : `${SITE}/research`;
    const title = article?.metaTitle ?? "Research and Innovation | Admark Digitals";
    const description = article?.metaDescription ?? "";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: href },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href }],
    };
  },
  component: ResearchArticlePage,
});

function buildArticleSchema(article: ResearchArticle) {
  const url = absoluteUrl(`/research/${article.slug}`);
  const datePublished = `${article.date}-01`;
  const articleBody = article.body
    .map((block) => (block.type === "p" ? block.text : block.items.join(" ")))
    .join(" ");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.title.replace(/\.$/, ""),
        description: article.metaDescription,
        articleBody,
        datePublished,
        dateModified: datePublished,
        mainEntityOfPage: url,
        image: [DEFAULT_OG_IMAGE],
        author: {
          "@type": "Organization",
          name: "Admark Digitals",
          url: absoluteUrl("/"),
        },
        publisher: orgRef(),
        articleSection: article.category,
        url,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Research",
            item: absoluteUrl("/research"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: article.title.replace(/\.$/, ""),
            item: url,
          },
        ],
      },
    ],
  };
}

function ResearchArticlePage() {
  const article = Route.useLoaderData();
  const moreArticles = RESEARCH_ARTICLES.filter((item) => item.slug !== article.slug);

  return (
    <>
      <JsonLd data={buildArticleSchema(article)} />
      <PageShell>
      <Section id="article-hero" label={article.category} tone="light" pad="roomy" cta={false}>
        <nav
          aria-label="Breadcrumb"
          className="type-caption mb-6 flex flex-wrap items-center gap-2 text-tone-muted"
        >
          <Link to="/research" className="transition-colors hover:text-tone-fg">
            Research
          </Link>
        </nav>

        <Eyebrow>
          {article.category} · {article.date}
        </Eyebrow>
        <Heading
          size="display"
          as="h1"
          text={article.title}
          accent={article.accent}
          className="mt-4 max-w-4xl"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">{article.summary}</p>
      </Section>

      <Section id="article-body" label="Article" tone="tint" pad="regular" cta={false}>
        <div className="mx-auto max-w-2xl space-y-6">
          {article.body.map((block, index) =>
            block.type === "p" ? (
              <p key={index} className="type-body-lg text-tone-muted">
                {block.text}
              </p>
            ) : (
              <ul key={index} className="type-body-lg list-disc space-y-3 pl-6 text-tone-muted">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ),
          )}
        </div>
      </Section>

      {moreArticles.length > 0 ? (
        <Section id="more-articles" label="More from Research" tone="light" pad="compact" cta={false}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="More from Research."
                accent="Research."
                className="mt-2"
              />
            </div>
            <Button variant="secondary" to="/research">
              All research
            </Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {moreArticles.map((other) => (
              <Link
                key={other.slug}
                to="/research/$slug"
                params={{ slug: other.slug }}
                className="ds-lift group flex flex-col justify-between gap-3 rounded-card border border-tone-line bg-[#f5f5f6] p-5 transition-colors hover:border-black/40 sm:p-6"
              >
                <div>
                  <p className="type-caption text-tone-muted">
                    {other.category} · {other.date}
                  </p>
                  <h3 className="type-h3 mt-2 text-tone-fg">{other.title.replace(/\.$/, "")}</h3>
                  <p className="type-body mt-2 text-tone-muted">{other.summary}</p>
                </div>
                <span className="type-caption inline-flex items-center gap-1 font-medium text-tone-fg group-hover:underline">
                  Read article
                  <ArrowUpRight className="size-4 shrink-0" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      ) : null}

      <Section id="article-cta" label="Next steps" tone="red" pad="regular" cta={false}>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <Heading
            size="h2"
            as="h2"
            text={article.cta.heading}
            accent={article.cta.accent}
            className="max-w-2xl"
          />
          {article.cta.kind === "contact" ? (
            <Button href={CONTACT_HREF}>{article.cta.label}</Button>
          ) : (
            <Button to="/services/$slug" params={{ slug: article.cta.slug }}>
              {article.cta.label}
            </Button>
          )}
        </div>
      </Section>
    </PageShell>
    </>
  );
}
