import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { Eyebrow, Heading, Section } from "@/components/system";
import { CONTACT_EMAIL } from "@/lib/contact";

const TITLE = "Privacy Notice | Admark Digitals";
const DESCRIPTION =
  "How Admark Digitals handles contact forms, waitlists, Google Tag Manager, cookies and analytics. Email info@admarkdigitals.com with questions.";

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
        <Heading
          size="display"
          as="h1"
          text="Privacy notice."
          accent="Privacy notice."
          className="mt-4"
        />
        <p className="type-caption mt-3 text-tone-muted">Last updated: 5 December 2026</p>

        <div className="type-body mt-8 max-w-3xl space-y-5 text-tone-muted">
          <p>
            This notice explains what happens when you use{" "}
            <a
              href="https://www.admarkdigitals.com"
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              www.admarkdigitals.com
            </a>
            , including our contact and waitlist forms, Google Tag Manager, cookies and similar
            technologies. Admark Digitals is based in Mysuru, Karnataka, India. We process personal
            data in line with India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act),
            where it applies.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Who we are</h2>
          <p>
            Admark Digitals operates this website. For privacy questions, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Contact and waitlist forms</h2>
          <p>
            The contact form on the homepage and on the{" "}
            <Link
              to="/contact"
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              Contact
            </Link>{" "}
            page asks for your name, phone number, what you need and, if you like, a short note. The
            waitlist forms for Recon by Admark and Rasoi by Admark on the{" "}
            <Link
              to="/products"
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              Products
            </Link>{" "}
            page ask for your name, phone number and, optionally, your business name. If you arrived
            from an ad, both forms also add the campaign tags from the link you clicked (such as
            utm_source or gclid) to the end of the message.
          </p>
          <p>
            When you press send, your browser opens WhatsApp with those details written into a
            message to us. This website does not send that form data to our own server and does not
            store it in a database. Nothing reaches us until you press send in WhatsApp, and
            WhatsApp&apos;s own privacy policy applies from that point. We use your message to reply
            to your enquiry and for nothing else.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Google Tag Manager and analytics</h2>
          <p>
            This site uses Google Tag Manager (GTM) to load measurement tags. Through GTM we count
            visits, page views and selected on-site events — for example when someone starts or
            submits a form, or clicks a call, email or WhatsApp button. Those events help us
            understand which pages are useful and how people find us.
          </p>
          <p>
            Your name, phone number and message text are not sent to Google Tag Manager or to the
            analytics tools loaded through it. Event payloads are limited to non-identifying labels
            such as form name, button type or campaign tags already present on the page.
          </p>
          <p>
            Google may set or read cookies and similar identifiers on your device when these tags
            run, and may process technical data such as approximate location derived from IP
            address, device and browser type, referring site and pages viewed. Google&apos;s own
            terms and privacy policy apply to that processing. You can read more in{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              Google&apos;s Privacy Policy
            </a>
            .
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Cookies and similar technologies</h2>
          <p>This website may use:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="text-tone-fg">Essential storage</span> — short-lived data the site
              needs to work (for example remembering campaign tags from an ad link for the current
              browser session so a later form message can include them).
            </li>
            <li>
              <span className="text-tone-fg">Analytics cookies</span> — set or read by Google (via
              Tag Manager) to measure traffic and events as described above.
            </li>
          </ul>
          <p>
            You can block or delete cookies in your browser settings. If you block analytics
            cookies, the site still works; we may simply see less accurate visit and enquiry counts.
            Browser &quot;Do Not Track&quot; signals are not consistently supported across tools; we
            do not currently change GTM behaviour based on that signal alone.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Why we use this data</h2>
          <p>We use the information above to:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>reply to project, partnership, careers and research enquiries you send us;</li>
            <li>measure and improve this website;</li>
            <li>understand which campaigns and pages lead to genuine enquiries;</li>
            <li>keep the site secure and working.</li>
          </ul>
          <p>
            We do not sell your personal information. We do not use the contact or waitlist form
            fields for advertising audiences.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">How long we keep messages</h2>
          <p>
            Messages you send on WhatsApp are kept only as long as we need them to handle your
            enquiry and run the business relationship that follows, unless a longer period is
            required by law. Analytics data held by Google is retained according to the retention
            settings on our Google accounts.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Your choices</h2>
          <p>
            You can email us to ask what personal data we hold about you from an enquiry, to correct
            it, or to ask us to delete it where that is allowed. For WhatsApp messages, you can also
            manage or delete the chat on your own device. For Google&apos;s analytics cookies, use
            your browser controls or Google&apos;s tools linked from their privacy policy.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Children</h2>
          <p>
            This website is aimed at businesses and professionals. We do not knowingly collect
            personal data from children.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Changes to this notice</h2>
          <p>
            We may update this page when our forms, tools or the law change. The &quot;Last
            updated&quot; date at the top will change when we do.
          </p>

          <h2 className="type-h3 pt-2 text-tone-fg">Contact</h2>
          <p>
            To ask about a message you sent, cookies, analytics, or this notice, email{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-tone-fg underline underline-offset-4 transition-colors hover:text-tone-accent"
            >
              {CONTACT_EMAIL}
            </a>
            . Our office address is listed in the website footer and on the Contact page.
          </p>
        </div>
      </Section>
    </PageShell>
  );
}
