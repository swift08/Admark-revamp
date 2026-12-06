import { createFileRoute, Link } from "@tanstack/react-router";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { PageShell } from "@/components/site/PageShell";
import { Eyebrow, Heading, Section } from "@/components/system";
import { CONTACT_EMAIL, UDYAM_NUMBER } from "@/lib/contact";

const TITLE = "Website Terms of Use | Admark Digitals";
const DESCRIPTION =
  "The terms for using the Admark Digitals website. The site is for information only. Every project has its own quotation, scope, payment milestones and agreement.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/terms" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/terms" }],
  }),
  component: TermsPage,
});

const LINK = "text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent";

/** Plain-language terms. Each block is one short heading and one paragraph. */
const TERMS = [
  {
    title: "Who runs this site",
    body: `This website is run by Admark Digitals, Mysuru, Karnataka, India (MSME / Udyam registered, ${UDYAM_NUMBER}). By using the site you agree to these terms. If you do not agree, please do not use it.`,
  },
  {
    title: "Information only",
    body: "The pages describe our services, products and past work. They are general information. They are not an offer, a quotation or a contract.",
  },
  {
    title: "Projects and payments",
    body: "Every project has its own quotation, scope, payment milestones and written agreement. Nothing on this site creates one. This site does not take payments or sell projects through an online checkout.",
  },
  {
    title: "Products and free tools",
    body: "Products and tools linked from this site, such as REXU and the Sticker Sheet Maker, may have their own terms. Anything marked beta or coming soon may change or be withdrawn.",
  },
  {
    title: "Our content",
    body: "The text, design, logos, images and code on this site belong to Admark Digitals or are used with permission. Client names, logos and work are shown with the client's approval and remain theirs. Please do not copy or reuse our content without written permission.",
  },
  {
    title: "Using the site properly",
    body: "Do not misuse the site, try to break or overload it, copy it in bulk with automated tools, or send us false or misleading details through the contact form.",
  },
  {
    title: "Links to other sites",
    body: "The site links to other websites, including client websites, WhatsApp, Instagram and Google Maps. We do not control them and are not responsible for their content or privacy practices.",
  },
  {
    title: "No guarantee",
    body: "We work to keep the site accurate and available, but it is provided as it is. To the extent the law allows, Admark Digitals is not liable for any loss that comes from using the site or relying on its content.",
  },
  {
    title: "Changes to these terms",
    body: "We may update these terms from time to time. The version on this page is the current one.",
  },
  {
    title: "Governing law",
    body: "These terms are governed by the laws of India.",
  },
] as const;

function TermsPage() {
  return (
    <PageShell>
      <Section id="terms" label="Website terms of use" tone="light" pad="roomy" cta={false}>
        <Breadcrumbs items={[{ label: "Terms of use", path: "/terms" }]} />
        <Eyebrow>Terms</Eyebrow>
        <Heading
          size="display"
          as="h1"
          text="Website terms of use."
          accent="terms of use."
          className="mt-4"
        />
        <p className="type-body-lg mt-5 max-w-2xl text-tone-muted">
          These are the ground rules for using this website. For how we handle your details, read
          the{" "}
          <Link to="/privacy" className={LINK}>
            Privacy Policy
          </Link>
          .
        </p>

        <div className="mt-10 max-w-3xl space-y-8">
          {TERMS.map((item) => (
            <div key={item.title}>
              <h2 className="type-h3 text-tone-fg">{item.title}</h2>
              <p className="type-body mt-2 text-tone-muted">{item.body}</p>
            </div>
          ))}
          <div>
            <h2 className="type-h3 text-tone-fg">Questions</h2>
            <p className="type-body mt-2 text-tone-muted">
              Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
                {CONTACT_EMAIL}
              </a>{" "}
              if anything here is unclear.
            </p>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
