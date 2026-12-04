import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_TOOLS, PREVIEW_TOOLS_URL } from "@/data/preview-landing";

const SITE_URL = "https://www.admarkdigitals.com/tools";
const TITLE = "Free Business Tools | Sticker Sheet Maker | Admark Digitals";
const DESCRIPTION =
  "Free, browser-based tools for small businesses from Admark Digitals. Print address labels from Excel with the Sticker Sheet Maker — no login, no data stored.";

export const Route = createFileRoute("/tools")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: SITE_URL },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
  }),
  component: ToolsPage,
});

const BADGE = "type-caption inline-flex items-center rounded-full px-2.5 py-0.5 font-medium";

function ToolsPage() {
  return (
    <PageShell>
      <Section id="tool-hero" label="Free tools" tone="light" pad="compact" cta={false}>
        <Eyebrow>Free tools</Eyebrow>
        <Heading
          size="h1"
          as="h1"
          text="Print address labels from an Excel list."
          accent="an Excel list."
          className="mt-2.5 max-w-3xl"
        />
        <p className="type-body-lg mt-3 max-w-xl text-tone-muted">
          Simple, free utilities for small businesses. Turn an Excel list into printed address
          labels with no login, free forever, and we do not store your data.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button href={PREVIEW_TOOLS_URL}>Open the Sticker Sheet Maker</Button>
          <Button variant="secondary" to="/products" arrow={false}>
            Our software products
          </Button>
        </div>
      </Section>

      <Section id="tools" label="Available tools" tone="tint" pad="compact" cta={false}>
        <Eyebrow>Available now</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Free tools for small businesses."
          accent="small businesses."
          className="mt-2"
        />
        <p className="type-body mt-2 max-w-xl text-tone-muted">
          Practical utilities built to save time on everyday tasks. More launching once they are
          ready to use.
        </p>

        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PREVIEW_TOOLS.map((tool) => (
            <li
              key={tool.id}
              className="flex flex-col justify-between gap-6 rounded-card border border-tone-line bg-white p-5 sm:p-6"
            >
              <div>
                <span className={`${BADGE} bg-[#e11d48] text-white`}>Available</span>
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-tone-fg">
                  {tool.name}
                </h3>
                <p className="type-body mt-1 text-tone-muted">{tool.line}</p>
              </div>
              <div>
                <Button variant="secondary" href={PREVIEW_TOOLS_URL} arrow>
                  Open the tool
                </Button>
              </div>
            </li>
          ))}
          <li className="flex min-h-40 items-center justify-center rounded-card border border-dashed border-black/35 bg-white p-5 text-center sm:p-6">
            <p className="font-display text-xl font-medium tracking-tight text-tone-muted">
              More Tools Coming Soon
            </p>
          </li>
        </ul>
      </Section>

      <Section id="tools-cta" label="Custom tools" tone="red" pad="compact" cta={false}>
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <Eyebrow>Need a tool built for your team?</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Custom internal tools and automation."
              accent="and automation."
              className="mt-2 max-w-2xl"
            />
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
            <Button variant="secondary" to="/services">
              See all services
            </Button>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
