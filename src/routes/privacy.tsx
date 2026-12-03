import { createFileRoute, Link } from "@tanstack/react-router";
import { BackgroundGrid } from "@/components/site/BackgroundGrid";
import { SiteHeader } from "@/components/site/SiteHeader";
import { CONTACT_EMAIL } from "@/lib/contact";

const TITLE = "Privacy | AdMark Digitals";
const DESCRIPTION =
  "The homepage contact form collects your name, email, phone and project notes, then sends them through Web3Forms. Email info@admarkdigitals.com with questions.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://www.admarkdigitals.com/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://www.admarkdigitals.com/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-background font-body text-foreground">
      <BackgroundGrid />
      <SiteHeader />

      <main className="site-container max-w-3xl pb-20 pt-[calc(4.25rem+2.5rem)] sm:pb-24 sm:pt-[calc(4.25rem+3rem)] md:pb-32 md:pt-[calc(4.25rem+4rem)]">
        <nav className="mb-10 text-sm text-muted-foreground sm:mb-12">
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Privacy</span>
        </nav>

        <h1 className="type-section-title mb-8">Privacy</h1>

        <div className="space-y-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <p>
            The contact form on the homepage collects your name, email address, phone number and
            project notes. It also records the requirement you select, such as a website, a SaaS
            build or an internship enquiry.
          </p>
          <p>
            When you press send, your browser posts those fields to Web3Forms, which delivers the
            message to AdMark Digitals so we can reply. We use it for that reply and for nothing
            else on this site.
          </p>
          <p>
            To ask about a message you sent, or about this notice, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-foreground underline decoration-border-bright underline-offset-4 transition-colors hover:decoration-brand-red"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </main>
    </div>
  );
}
