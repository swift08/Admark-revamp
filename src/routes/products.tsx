import { createFileRoute } from "@tanstack/react-router";
import { getPageSeo } from "@/cms/public";
import { Check } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { MobileDisclosure } from "@/components/site/MobileDisclosure";
import { PageShell } from "@/components/site/PageShell";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { FEATURED_PROJECT } from "@/data/work";
import { absoluteUrl, orgRef, webPageNode } from "@/lib/schema";
import { OG_IMAGE, ogImageTags } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () => {
    const { title: TITLE, description: DESCRIPTION } = getPageSeo("products");
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:url", content: "https://www.admarkdigitals.com/products" },
        ...ogImageTags("Admark Digitals products: REXU, Recon and Rasoi", OG_IMAGE.products),
      ],
      links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/products" }],
    };
  },
  component: ProductsPage,
});

/** Extra detail for a product that is not public yet: status, verified benefits and a contact path. */
type EarlyAccess = {
  /** The one-line description. */
  description: string;
  statusTitle: string;
  statusBody: string;
  statusInvite: string;
  /** Optional small heading above the list, for example "Planned features" when nothing is live yet. */
  benefitsHeading?: string;
  /** Only features that exist today, or features clearly labelled as planned. */
  benefits: readonly string[];
  /** Optional plain statement shown under the list, for example about hardware. */
  note?: { title: string; body: string };
  /** A restrained hosting statement. No security or compliance claims until they are verified. */
  infrastructure?: string;
};

type Product = {
  id: string;
  name: string;
  kind: string;
  line: string;
  ctaLabel: string;
  /** Where the button goes. Defaults to the project enquiry form. */
  ctaHref?: string;
  /** Concrete feature bullets for live / beta products (shown under the one-liner). */
  features?: readonly string[];
  early?: EarlyAccess;
  /** Images only. No captions. */
  slides?: readonly { src: string; alt: string }[];
};

const RECON_SLIDES = [
  { src: "/products/recon-1.webp", alt: "You didn't start a business to live inside Excel." },
  {
    src: "/products/recon-2.webp",
    alt: "Every month the same cycle: download the bank statement, find invoices, match payments, check credits and debits, and repeat.",
  },
  { src: "/products/recon-3.webp", alt: "Upload your bank statement. We do the reconciliation." },
  { src: "/products/recon-4.webp", alt: "Upload. Match. Done. Every month for every payment." },
  {
    src: "/products/recon-5.webp",
    alt: "Reconciliation, without the month-end chaos. Get early access.",
  },
] as const;

// TODO: add a product URL and screenshots for each once they are confirmed for public use.
const PRODUCTS: readonly Product[] = [
  {
    id: "rexu",
    name: "REXU",
    kind: "Fleet management SaaS · Beta",
    line: "Fleet management software for logistics companies, cab operators and fleet owners — currently in beta at rexu.in.",
    ctaLabel: "Ask about REXU",
    ctaHref: FEATURED_PROJECT.url,
    features: [
      "Live vehicle tracking on a shared operations view",
      "Driver management with role-based access for branches",
      "QR-based vehicle and driver profiles for field access",
      "Trip and operational oversight for day-to-day fleet control",
      "Built for logistics fleets, cab operators and fleet owners",
    ],
  },
  {
    // Owner brief Q134 to Q146. No pricing and no customer names. The five posts are images only.
    id: "recon",
    name: "Recon by Admark",
    kind: "Coming soon · Beta testing",
    line: "Simplify bank reconciliation. Spend less time matching transactions.",
    ctaLabel: "Ask about Recon",
    slides: RECON_SLIDES,
    early: {
      description:
        "Recon by Admark is bank reconciliation software that helps businesses simplify transaction matching, reconcile financial records and generate reconciliation reports.",
      statusTitle: "Recon by Admark is coming soon.",
      statusBody:
        "Bank reconciliation doesn't have to be a repetitive monthly task. We're developing a simpler way for businesses and finance teams to reconcile transactions and generate reports.",
      statusInvite: "Get in touch to be among the first to explore Recon.",
      benefits: [
        "Match bank transactions against your financial records.",
        "Generate reconciliation reports.",
        "Excel import and Tally integration.",
      ],
      infrastructure:
        "Data infrastructure: Recon is hosted on privately managed server infrastructure operated by Admark.",
    },
  },
  {
    // Owner brief Q147 to Q156. No pricing, no screenshots, no pilot names and no performance claims.
    id: "rasoi",
    name: "Rasoi by Admark",
    kind: "Coming soon · In development",
    line: "Digital menus, QR-based ordering and smoother restaurant operations.",
    ctaLabel: "Ask about Rasoi",
    early: {
      description:
        "Rasoi by Admark is a QR-based restaurant ordering platform that lets guests browse menus, place orders and make payments while helping restaurant teams manage orders more efficiently.",
      statusTitle: "Coming soon: currently in development.",
      statusBody:
        "Rasoi by Admark is being developed to simplify restaurant ordering through QR-based digital menus, table ordering and connected order management. We're working towards making the dining experience simpler for guests and restaurant operations easier for staff.",
      statusInvite: "Get in touch to hear when Rasoi is ready for early access.",
      benefitsHeading: "Planned features",
      benefits: [
        "QR-based digital menu and table-based ordering.",
        "Kitchen display and staff alerts for incoming orders.",
        "Billing, with UPI and card payments through Razorpay, and cash payments handled by staff.",
        "Order analytics.",
      ],
      note: {
        title: "No additional hardware required.",
        body: "Generate and print your restaurant's QR codes, place them on your tables and let guests access your digital menu using their smartphones.",
      },
    },
  },
];

const BADGE = "type-caption inline-flex items-center rounded-full px-2.5 py-0.5 font-medium";

/** Live products and products still in development. */
const PUBLIC_PRODUCTS = PRODUCTS;

function buildProductsSchema() {
  const products = PUBLIC_PRODUCTS.map((product) => {
    const isComingSoon = Boolean(product.early);
    const description = product.early?.description ?? product.line;
    const url =
      product.id === "rexu" ? FEATURED_PROJECT.url : absoluteUrl(`/products#${product.id}`);
    const featureList = product.features ?? product.early?.benefits;
    return {
      "@type": "Product" as const,
      "@id": absoluteUrl(`/products#${product.id}`),
      name: product.name,
      description,
      brand: { "@type": "Brand" as const, name: "Admark Digitals" },
      manufacturer: orgRef(),
      url,
      category: product.kind,
      ...(featureList && featureList.length > 0
        ? {
            additionalProperty: featureList.map((name) => ({
              "@type": "PropertyValue" as const,
              name,
            })),
          }
        : {}),
      offers: {
        "@type": "Offer" as const,
        url: absoluteUrl(`/products#${product.id}`),
        availability: isComingSoon ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
        seller: orgRef(),
      },
    };
  });
  const listId = `${absoluteUrl("/products")}#itemlist`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...webPageNode({
          type: "CollectionPage",
          path: "/products",
          name: getPageSeo("products").title,
          description: getPageSeo("products").description,
        }),
        mainEntity: { "@id": listId },
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: "Admark Digitals products",
        numberOfItems: products.length,
        itemListElement: products.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: { "@id": product["@id"] },
        })),
      },
      ...products,
    ],
  };
}

function ProductsPage() {
  return (
    <>
      <JsonLd data={buildProductsSchema()} />
      <PageShell>
        <Section
          id="products-hero"
          label="Products overview"
          tone="light"
          pad="compact"
          cta={false}
        >
          <Breadcrumbs items={[{ label: "Products", path: "/products" }]} />
          <Eyebrow className="max-sm:hidden">Products</Eyebrow>
          <Heading
            size="h1"
            as="h1"
            text="Software products, built by us."
            accent="built by us."
            className="max-w-3xl sm:mt-2.5"
          />
          <p className="type-body-lg mt-3 max-w-xl text-tone-muted max-sm:hidden">
            Software we build and run ourselves, separate from our custom client work in Services.
          </p>
          <p className="type-body mt-4 max-w-2xl text-tone-muted">
            REXU is fleet management software in beta at rexu.in. Recon and Rasoi are coming soon.
            A system built for one business is under Services.
          </p>
          <div className="ds-btn-row mt-4 sm:mt-5">
            {/* Phones: the products are already right below, so this jump is not needed. */}
            <Button href="#products" className="max-sm:hidden">
              Explore products
            </Button>
            <Button variant="secondary" to="/tools" arrow={false}>
              Free tools
            </Button>
          </div>
        </Section>

        <Section id="products" label="Products" tone="tint" pad="compact" cta={false}>
          <div className="grid gap-4">
            {PUBLIC_PRODUCTS.map((product) => (
              <article
                key={product.id}
                id={product.id}
                className="flex scroll-mt-6 flex-col gap-4 rounded-card border border-tone-line bg-white p-4 sm:gap-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <div>
                    <span className={`${BADGE} bg-black text-white`}>{product.kind}</span>
                    <h3 className="mt-3 font-display sm:mt-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em] text-tone-fg">
                      {product.name}
                    </h3>
                    <p className="type-body-lg mt-2 max-w-md text-tone-muted">{product.line}</p>
                  </div>
                  <div className="shrink-0">
                    {/* Every enquiry goes to the one contact form, with this product already chosen. */}
                    <div className="ds-btn-row">
                      <Button href={`/contact?need=${product.id}#start-a-project`}>
                        {product.ctaLabel}
                      </Button>
                      {product.ctaHref ? (
                        <Button variant="secondary" href={product.ctaHref} arrow={false}>
                          Visit rexu.in
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </div>

                {product.slides ? (
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                    {product.slides.map((slide) => (
                      <li key={slide.src}>
                        <img
                          src={slide.src}
                          alt={slide.alt}
                          width={819}
                          height={1024}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/5] h-auto w-full rounded-card border border-tone-line object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}

                {product.features && product.features.length > 0 ? (
                  <MobileDisclosure label={`What ${product.name} includes`}>
                    <ul
                      aria-label={`What ${product.name} includes`}
                      className="grid gap-2 border-t border-tone-line pt-4 sm:grid-cols-2 sm:gap-x-8 sm:pt-6"
                    >
                      {product.features.map((feature) => (
                        <li key={feature} className="type-body flex items-start gap-2 text-tone-fg">
                          <Check className="mt-1 size-4 shrink-0" aria-hidden />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </MobileDisclosure>
                ) : null}

                {product.early ? (
                  <>
                    <div className="grid gap-6 border-t border-tone-line pt-4 sm:pt-6 lg:grid-cols-2">
                      <div>
                        <p className="type-body text-tone-muted max-sm:hidden">
                          {product.early.description}
                        </p>
                        {product.early.benefitsHeading ? (
                          <p className="type-caption mt-4 font-medium text-tone-fg">
                            {product.early.benefitsHeading}
                          </p>
                        ) : null}
                        <ul
                          aria-label={product.early.benefitsHeading ?? `What ${product.name} does`}
                          className={
                            product.early.benefitsHeading ? "mt-2 grid gap-2" : "mt-4 grid gap-2"
                          }
                        >
                          {product.early.benefits.map((benefit) => (
                            <li
                              key={benefit}
                              className="type-body flex items-start gap-2 text-tone-fg"
                            >
                              {product.early?.benefitsHeading ? (
                                <span
                                  className="mt-2.5 size-1.5 shrink-0 rounded-full bg-tone-fg"
                                  aria-hidden
                                />
                              ) : (
                                <Check className="mt-1 size-4 shrink-0" aria-hidden />
                              )}
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                        {product.early.note ? (
                          <div className="mt-4">
                            <p className="type-body font-medium text-tone-fg">
                              {product.early.note.title}
                            </p>
                            <p className="type-body mt-1 text-tone-muted max-sm:hidden">
                              {product.early.note.body}
                            </p>
                          </div>
                        ) : null}
                        {product.early.infrastructure ? (
                          <p className="type-caption mt-4 text-tone-muted max-sm:hidden">
                            {product.early.infrastructure}
                          </p>
                        ) : null}
                      </div>
                      {/* Phones skip this grey status card: the badge and the Ask button above already say it. */}
                      <div className="self-start rounded-card bg-[#f5f5f6] p-5 max-md:hidden sm:p-6">
                        <p className="font-display text-xl font-medium tracking-tight text-tone-fg">
                          {product.early.statusTitle}
                        </p>
                        <p className="type-body mt-2 text-tone-muted">{product.early.statusBody}</p>
                        <p className="type-body mt-3 font-medium text-tone-fg">
                          {product.early.statusInvite}
                        </p>
                        {product.slides ? null : (
                          <div className="mt-5 grid h-28 place-content-center rounded-xl border border-dashed border-black/25 bg-white text-center">
                            <p className="type-caption font-medium text-tone-fg">
                              Preview coming soon
                            </p>
                            <p className="type-caption text-tone-muted">{product.name}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                ) : null}
              </article>
            ))}
          </div>
        </Section>

        <Section id="products-cta" label="Get a quote" tone="red" pad="compact" cta={false}>
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <Eyebrow className="max-sm:hidden">Need something built for you?</Eyebrow>
              <Heading
                size="h2"
                as="h2"
                text="Custom software is in Services."
                accent="in Services."
                className="mt-2 max-w-2xl"
              />
            </div>
            <div className="ds-btn-row shrink-0">
              <Button href={CONTACT_HREF}>Book a Free Consultation</Button>
              <Button variant="secondary" to="/services">
                See all services
              </Button>
            </div>
          </div>
        </Section>
      </PageShell>
    </>
  );
}
