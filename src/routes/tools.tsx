import { createFileRoute } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MobileDisclosure } from "@/components/site/MobileDisclosure";
import { MobileRow, ROW_ITEM } from "@/components/site/MobileRow";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_TOOLS, PREVIEW_TOOLS_URL } from "@/data/preview-landing";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";
import { cn } from "@/lib/utils";

const SITE_URL = "https://www.admarkdigitals.com/tools";

export const Route = createFileRoute("/tools")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("tools");
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: SITE_URL },
      ],
      links: [{ rel: "canonical", href: SITE_URL }],
    };
  },
  component: ToolsPage,
});

const BADGE = "type-caption inline-flex items-center rounded-full px-2.5 py-0.5 font-medium";

const HOW_TO_STEPS = [
  {
    name: "Open the Sticker Sheet Maker",
    text: "Open the free browser tool from this page. No account or login is required.",
  },
  {
    name: "Add your Excel address list",
    text: "Upload or paste the Excel list of names and addresses you want on the labels.",
  },
  {
    name: "Preview the sticker sheet",
    text: "Check the label layout in the browser before you print so names and lines sit correctly.",
  },
  {
    name: "Print your labels",
    text: "Print the sheet on your usual label stock. Admark does not store your data.",
  },
] as const;

const TOOL_FAQS = [
  {
    q: "Is the Sticker Sheet Maker really free?",
    a: "Yes. It is free to use in the browser with no login, no subscription and no watermark. We built it as a practical utility for small businesses that need address labels without buying print software.",
  },
  {
    q: "Do you store my Excel file or address list?",
    a: "No. The tool runs in your browser. Admark Digitals does not store your spreadsheet, addresses or print layout on our servers.",
  },
  {
    q: "What file format should I use?",
    a: "Use a normal Excel list of names and addresses. Keep one row per label so each line of the sheet maps cleanly to a sticker. If a column is missing, add it in Excel before you upload or paste.",
  },
  {
    q: "Can I use it for invitations, courier slips or customer mailers?",
    a: "Yes. Any list that needs printed name-and-address labels works — invitations, courier packs, festival mailers, membership cards or wholesale dispatch lists.",
  },
  {
    q: "Will more free tools launch here?",
    a: "Yes. We publish free tools on this page once they are ready to use. Until then, the Sticker Sheet Maker is the live tool, and custom internal tools can be scoped as a project under Services.",
  },
] as const;

function buildToolsSchema() {
  const sticker = PREVIEW_TOOLS[0];
  const howtoId = `${SITE_URL}#howto-sticker`;
  const appId = `${SITE_URL}#software-sticker`;
  const faqId = `${SITE_URL}#faq`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "WebPage",
          path: "/tools",
          name: getPageSeo("tools").title,
          description: getPageSeo("tools").description,
        }),
        mainEntity: [{ "@id": appId }, { "@id": howtoId }, { "@id": faqId }],
      },
      {
        "@type": "SoftwareApplication",
        "@id": appId,
        name: sticker.name,
        description: sticker.line,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web browser",
        url: PREVIEW_TOOLS_URL,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "INR",
        },
        publisher: orgRef(),
        isAccessibleForFree: true,
      },
      {
        "@type": "HowTo",
        "@id": howtoId,
        name: "Print address labels from an Excel list",
        description: sticker.line,
        totalTime: "PT5M",
        tool: { "@id": appId },
        step: HOW_TO_STEPS.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.name,
          text: step.text,
          ...(index === 0 ? { url: PREVIEW_TOOLS_URL } : {}),
        })),
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        mainEntity: TOOL_FAQS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}#itemlist`,
        name: "Free Admark Digitals tools",
        numberOfItems: PREVIEW_TOOLS.length,
        itemListElement: PREVIEW_TOOLS.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.line,
            url: absoluteUrl("/tools"),
          },
        })),
      },
    ],
  };
}

function StickerFaq() {
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();

  return (
    <ul className="mt-6 divide-y divide-tone-line border-t border-b border-tone-line">
      {TOOL_FAQS.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <li key={item.q}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="type-body flex w-full cursor-pointer items-start justify-between gap-4 py-4 text-left font-medium text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>{item.q}</span>
                <Plus
                  className={cn(
                    "mt-0.5 size-5 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
                    isOpen && "rotate-45",
                  )}
                  aria-hidden
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-4"
            >
              <p className="type-body max-w-2xl text-tone-muted">{item.a}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function ToolsPage() {
  return (
    <>
      <JsonLd data={buildToolsSchema()} />
      <PageShell>
        <Section id="tool-hero" label="Free tools" tone="light" pad="compact" cta={false}>
          <Breadcrumbs items={[{ label: "Free tools", path: "/tools" }]} />
          <Eyebrow className="max-sm:hidden">Free tools</Eyebrow>
          <Heading
            size="h1"
            as="h1"
            text="Print address labels from an Excel list."
            accent="an Excel list."
            className="max-w-3xl sm:mt-2.5"
          />
          <p className="type-body-lg mt-3 max-w-xl text-tone-muted">
            Simple, free utilities for small businesses. Turn an Excel list into printed address
            labels with no login, free forever, and we do not store your data.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={PREVIEW_TOOLS_URL}>Open the Sticker Sheet Maker</Button>
            <Button variant="secondary" to="/products" arrow={false} className="max-sm:hidden">
              Our software products
            </Button>
          </div>
        </Section>

        <Section id="tools" label="Available tools" tone="tint" pad="compact" cta={false}>
          <Eyebrow className="max-sm:hidden">Available now</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Free tools for small businesses."
            accent="small businesses."
            className="max-sm:sr-only sm:mt-2"
          />
          <p className="type-body mt-2 max-w-xl text-tone-muted max-sm:hidden">
            Practical utilities built to save time on everyday tasks. More launching once they are
            ready to use.
          </p>

          <ul className="grid gap-4 sm:mt-5 sm:grid-cols-2 lg:grid-cols-3">
            {PREVIEW_TOOLS.map((tool) => (
              <li
                key={tool.id}
                className="flex flex-col justify-between gap-6 rounded-card border border-tone-line bg-white p-5 max-sm:hidden sm:p-6"
              >
                <div>
                  <span className={`${BADGE} bg-brand-red text-white`}>Available</span>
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
            <li className="flex min-h-16 items-center justify-center sm:min-h-40 rounded-card border border-dashed border-black/35 bg-white p-5 text-center sm:p-6">
              <p className="font-display text-xl font-medium tracking-tight text-tone-muted">
                More Tools Coming Soon
              </p>
            </li>
          </ul>
        </Section>

        <Section id="sticker-howto" label="How to use" tone="light" pad="regular" cta={false}>
          <Eyebrow className="max-sm:hidden">Sticker Sheet Maker</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="How to print address labels from Excel."
            accent="from Excel."
            className="max-w-3xl max-sm:text-[1.625rem] sm:mt-3"
          />
          <div className="type-body-lg mt-4 max-w-2xl space-y-4 text-tone-muted sm:mt-6 sm:space-y-5">
            <p>
              Small businesses still print a lot of address labels — festival invitations, courier
              packs, membership renewals, wholesale dispatch lists. Doing that by hand from a
              spreadsheet means copy-paste into Word, broken layouts and wasted sticker sheets.
            </p>
            {/* Phones: the first paragraph, then a Read more for the rest. */}
            <MobileDisclosure
              label="Read more"
              openLabel="Show less"
              toggleAfter
              className="max-sm:-mt-2"
            >
              <div className="space-y-4 sm:space-y-5">
                <p>
                  The Sticker Sheet Maker turns an Excel list into a print-ready label layout in the
                  browser. Open the tool, add your list, preview the sheet, then print. There is no
                  login, no paid plan and no upload that stays on our servers. Your addresses stay
                  on your machine for the session.
                </p>
                <p>
                  Start with a clean spreadsheet: one row per recipient, with name and address
                  columns filled in the order you want them to appear. Keep phone numbers or notes
                  in separate columns only if you want them on the label; otherwise leave them out
                  so each sticker stays readable at sticker size.
                </p>
                <p>
                  If a row looks wrong in the preview, fix it in Excel and reload rather than
                  fighting the print dialog. Use the label stock your printer already knows — the
                  tool lays out the sheet; it does not sell hardware or force a brand of sticker
                  paper.
                </p>
                <p>
                  This is the kind of free utility we publish while we build larger products and
                  custom systems. If you need something built for your team — packing slips,
                  warehouse tags, or an internal label workflow tied to your ERP — that work lives
                  under Services, scoped to your process.
                </p>
              </div>
            </MobileDisclosure>
          </div>

          <MobileRow
            as="ol"
            className="mt-4 sm:mt-10"
            desktopClassName="sm:grid sm:gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            {HOW_TO_STEPS.map((step, index) => (
              <li
                key={step.name}
                className={cn("rounded-card border border-tone-line bg-white p-4 sm:p-5", ROW_ITEM)}
              >
                <p className="type-caption font-medium text-tone-accent-text">
                  Step {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="type-h3 mt-2 text-tone-fg">{step.name}</h3>
                <p className="type-body mt-2 text-tone-muted">{step.text}</p>
              </li>
            ))}
          </MobileRow>

          <div className="mt-6 max-sm:hidden">
            <Button href={PREVIEW_TOOLS_URL}>Open the Sticker Sheet Maker</Button>
          </div>
        </Section>

        <Section
          id="sticker-faq"
          label="Sticker Sheet Maker FAQ"
          tone="tint"
          pad="regular"
          cta={false}
        >
          <Eyebrow className="max-sm:hidden">FAQ</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Questions about the Sticker Sheet Maker."
            accent="Sticker Sheet Maker."
            className="max-w-3xl max-sm:text-[1.625rem] sm:mt-3"
          />
          <StickerFaq />
        </Section>

        <Section id="tools-cta" label="Custom tools" tone="red" pad="compact" cta={false}>
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <Eyebrow className="max-sm:hidden">Need a tool built for your team?</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Custom internal tools and automation."
                accent="and automation."
                className="max-w-2xl sm:mt-2"
              />
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              <Button variant="secondary" to="/services" className="max-sm:hidden">
                See all services
              </Button>
            </div>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
