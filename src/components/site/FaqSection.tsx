import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { cn } from "@/lib/utils";

/* ----------------------------------------------------------------------------------------- */
/* All questions and answers live here. The accordion and the FAQPage JSON-LD both read this. */
/* ----------------------------------------------------------------------------------------- */

type Faq = {
  q: string;
  a: string;
};

/**
 * TODO: add answers to these suggested questions, then paste them into the list below:
 *  - How do you approach pricing? (fixed quote, monthly, or per project)
 *  - Who owns the code and the data after the project is done?
 *  - How do you keep our data and the software secure?
 *  - Can we work with you remotely, and how do we stay in touch?
 *
 * Plain text only: the answers are also used as-is in the page's structured data for search.
 */
const FAQS: readonly Faq[] = [
  {
    q: "How long does a typical website project take?",
    a: "A conversion-focused marketing site lands in 1 to 3 weeks. A custom SaaS or ERP build runs 8 to 16 weeks depending on scope, integrations, and the depth of research required.",
  },
  {
    q: "Do you build custom ERP systems from scratch?",
    a: "Yes. We architect bespoke ERP and internal tooling: inventory, logistics, billing, dashboards, designed around your specific operational workflow, not a templated SaaS shell.",
  },
  {
    q: "Is SEO included in every build?",
    a: "Every project ships with technical SEO baked into the architecture: semantic markup, structured data, Core Web Vitals tuning, sitemaps and metadata. Content and ongoing SEO operations are scoped separately.",
  },
  {
    q: "Do you offer ongoing support after launch?",
    a: "Yes. We retain most clients on monthly or quarterly maintenance agreements covering performance monitoring, security patches, infrastructure scaling and iterative feature work.",
  },
];

/* ----------------------------------------------------------------------------------------- */

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export function FaqSection() {
  // One open at a time. The first starts open so the section never looks empty.
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  if (FAQS.length === 0) return null;

  return (
    // No Get a Quote here: the section ends with its own WhatsApp line.
    <Section id="faq" label="Frequently asked questions" tone="light" pad="roomy" cta={false}>
      <JsonLd data={FAQ_SCHEMA} />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <Eyebrow>Questions</Eyebrow>
          <Heading size="h1" as="h2" text="Questions, answered." accent="answered" className="mt-4" />
          <div className="mt-6 flex flex-col items-start gap-3">
            <p className="type-body-lg text-tone-fg">Still have a question?</p>
            <Button variant="whatsapp">Message us on WhatsApp</Button>
          </div>
        </div>

        <ul className="border-b border-tone-line">
          {FAQS.map((item, index) => {
            const isOpen = open === index;
            const buttonId = `${baseId}-q-${index}`;
            const panelId = `${baseId}-a-${index}`;
            return (
              <li key={item.q} className="border-t border-tone-line">
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                    className="type-body-lg group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left font-medium text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-outline)]"
                  >
                    <span className="min-w-0 group-hover:underline group-hover:decoration-black/40 group-hover:underline-offset-4">
                      {item.q}
                    </span>
                    {/* A "+" turned 45 degrees is a "×". */}
                    <Plus
                      className={cn(
                        "size-6 shrink-0 text-tone-fg transition-transform duration-300 ease-out motion-reduce:transition-none",
                        isOpen && "rotate-45",
                      )}
                      aria-hidden
                    />
                  </button>
                </h3>

                {/* Height animates between 0fr and 1fr. Closed panels are also invisible, so they leave the tab order and the reading order. */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={cn(
                    "grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none",
                    isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="type-body max-w-2xl pb-6 text-tone-muted">{item.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
