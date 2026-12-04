import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Eyebrow, Heading, Section } from "@/components/system";
import { CONTACT_EMAIL } from "@/lib/contact";

const TITLE = "Privacy | Admark Digitals";
const DESCRIPTION =
  "The contact form opens WhatsApp with your name, phone number and project notes ready to send. This site does not store them. Email info@admarkdigitals.com with questions.";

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
    <PageShell>
      <Section id="privacy" label="Privacy notice" tone="light" pad="roomy" cta={false}>
        <Eyebrow>Privacy</Eyebrow>
        <Heading size="display" as="h1" text="Privacy." accent="Privacy." className="mt-4" />

        <div className="type-body mt-8 max-w-3xl space-y-5 text-tone-muted">
          <p>
            The contact form on the homepage and on the Contact page asks for your name, phone
            number, what you need and, if you like, a short note. The waitlist forms for Recon by
            Admark and Rasoi by Admark on the Products page ask for your name, phone number and,
            optionally, your business name. If you arrived from an ad, both forms also add the
            campaign tags from the link you clicked (such as utm_source or gclid) to the end of
            the message.
          </p>
          <p>
            When you press send, your browser opens WhatsApp with those details written into a
            message to us. This site does not send them to a server and does not store them.
            Nothing reaches us until you press send in WhatsApp, and WhatsApp&apos;s own privacy
            policy applies from that point. We use your message to reply to you and for nothing
            else.
          </p>
          <p>
            This site uses Google Tag Manager to count visits and enquiries. Your name and phone
            number are not passed to it.
          </p>
          <p>
            To ask about a message you sent, or about this notice, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
