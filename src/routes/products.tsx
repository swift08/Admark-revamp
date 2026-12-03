import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { PREVIEW_TOOLS, PREVIEW_TOOLS_URL } from "@/data/preview-landing";

const TITLE = "Products & Tools | AdMark Digitals";
const DESCRIPTION =
  "Recon, an accounting and reconciliation SaaS platform, and Rasoi, a QR-based menu ordering platform for hotels. Plus free tools for small businesses.";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/products" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/products" }],
  }),
  component: ProductsPage,
});

type Product = {
  id: string;
  name: string;
  kind: string;
  line: string;
  ctaLabel: string;
  /** Instagram carousel shown under the product. Each slide links to `INSTAGRAM_POST`. */
  slides?: readonly { src: string; alt: string }[];
};

const RECON_INSTAGRAM_POST = "https://www.instagram.com/p/DgUpN4vkqNk/";

const RECON_SLIDES = [
  { src: "/products/recon-1.webp", alt: "You didn't start a business to live inside Excel." },
  { src: "/products/recon-2.webp", alt: "But every month, the same cycle: download the bank statement, find invoices, match payments, check credits and debits, repeat." },
  { src: "/products/recon-3.webp", alt: "Upload your bank statement. We do the reconciliation." },
  { src: "/products/recon-4.webp", alt: "Upload. Match. Done. Every month for every payment." },
  { src: "/products/recon-5.webp", alt: "Reconciliation, without the month-end chaos. Get early access." },
] as const;

// TODO: add a product URL, screenshots and a short feature list for each once they are confirmed.
const PRODUCTS: readonly Product[] = [
  {
    id: "recon",
    name: "Recon",
    kind: "SaaS platform",
    line: "An accounting and reconciliation platform.",
    ctaLabel: "Ask about Recon",
    slides: RECON_SLIDES,
  },
  {
    id: "rasoi",
    name: "Rasoi",
    kind: "For hotels",
    line: "A QR-based menu ordering platform for hotels.",
    ctaLabel: "Ask about Rasoi",
  },
];

const BADGE =
  "type-caption inline-flex items-center rounded-full px-2.5 py-0.5 font-medium";

function ProductsPage() {
  return (
    <PageShell>
      <Section id="products-hero" label="Products and tools" tone="light" pad="compact" cta={false}>
        <Eyebrow>Products &amp; Tools</Eyebrow>
        <Heading
          size="h1"
          as="h1"
          text="Our own products, and free tools for your business."
          accent="free tools for your business."
          className="mt-2.5 max-w-3xl"
        />
        <p className="type-body-lg mt-3 max-w-xl text-tone-muted">
          Software we build and run ourselves, separate from the custom work in Services.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Button variant="secondary" href="#products" arrow={false}>
            Products
          </Button>
          <Button variant="secondary" href="#tools" arrow={false}>
            Free tools
          </Button>
        </div>
      </Section>

      <Section id="products" label="Products" tone="tint" pad="compact" cta={false}>
        <Eyebrow>Products</Eyebrow>
        <Heading size="h2" as="h2" text="Two products, built by us." accent="built by us." className="mt-2" />

        <div className="mt-5 grid gap-4">
          {PRODUCTS.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className="flex scroll-mt-6 flex-col gap-6 rounded-card border border-tone-line bg-white p-5 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div>
                  <span className={`${BADGE} bg-black text-white`}>{product.kind}</span>
                  <h3 className="mt-4 font-display text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-tone-fg">
                    {product.name}
                  </h3>
                  <p className="type-body-lg mt-2 max-w-md text-tone-muted">{product.line}</p>
                </div>
                <div className="shrink-0">
                  <Button href={CONTACT_HREF}>{product.ctaLabel}</Button>
                </div>
              </div>

              {product.slides ? (
                <div>
                  <ul
                    aria-label={`${product.name} on Instagram`}
                    className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:-mx-7 sm:px-7 md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
                  >
                    {product.slides.map((slide, slideIndex) => (
                      <li key={slide.src} className="w-[62%] shrink-0 snap-start sm:w-[40%] md:w-auto">
                        <a
                          href={RECON_INSTAGRAM_POST}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ds-lift block overflow-hidden rounded-card border border-tone-line focus-visible:outline-2 focus-visible:outline-offset-2"
                        >
                          <img
                            src={slide.src}
                            alt={`Slide ${slideIndex + 1} of ${product.slides?.length}: ${slide.alt} Opens the Instagram post in a new tab.`}
                            width={819}
                            height={1024}
                            loading="lazy"
                            decoding="async"
                            className="aspect-[4/5] h-auto w-full object-cover"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="type-caption mt-3 text-tone-muted">Tap a slide to see the post on Instagram.</p>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section id="tools" label="Free tools" tone="light" pad="compact" cta={false}>
        <Eyebrow>Free tools</Eyebrow>
        <Heading
          size="h2"
          as="h2"
          text="Free tools for small businesses."
          accent="small businesses."
          className="mt-2"
        />
        <p className="type-body mt-2 max-w-xl text-tone-muted">
          Simple tools to save time and run your business smoothly. More launching soon.
        </p>

        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {PREVIEW_TOOLS.map((tool) => (
            <li
              key={tool.id}
              className="flex flex-col justify-between gap-6 rounded-card border border-tone-line bg-[#f5f5f6] p-5 sm:p-6"
            >
              <div>
                <span
                  className={`${BADGE} ${tool.soon ? "border border-tone-line bg-white text-tone-muted" : "bg-[#e11d48] text-white"}`}
                >
                  {tool.soon ? "Coming soon" : "Available"}
                </span>
                <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-tone-fg">{tool.name}</h3>
                <p className="type-body mt-1 text-tone-muted">{tool.line}</p>
              </div>
              {tool.soon ? null : (
                <div>
                  <Button variant="secondary" href={PREVIEW_TOOLS_URL} arrow>
                    Open the tool
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="products-cta" label="Get a quote" tone="red" pad="compact" cta={false}>
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <Eyebrow>Need something built for you?</Eyebrow>
            <Heading
              size="h2"
              as="h2"
              text="Custom software is in Services."
              accent="in Services."
              className="mt-2 max-w-2xl"
            />
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button href={CONTACT_HREF}>Get a Quote</Button>
            <Button variant="secondary" to="/services">
              See all services
            </Button>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
