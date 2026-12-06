import { Plus } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button, CONTACT_HREF, Eyebrow, Heading, Section } from "@/components/system";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getContactFaqs } from "@/cms/public";
import { cn } from "@/lib/utils";

/** Questions come from the CMS (Site settings). The accordion and the FAQPage JSON-LD both read them. */
export function FaqSection() {
  // One open at a time. All start closed, which keeps the section short on phones.
  const [open, setOpen] = useState<number | null>(null);
  const baseId = useId();
  useCmsSnapshot();
  const faqs = getContactFaqs();

  if (faqs.length === 0) return null;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <Section id="faq" label="Frequently asked questions" tone="light" pad="roomy" cta={false}>
      <JsonLd data={faqSchema} />

      <div className="grid gap-5 sm:gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-16">
        <div className="flex flex-col items-start">
          <Eyebrow className="max-sm:hidden">Questions</Eyebrow>
          <Heading
            size="h1"
            as="h2"
            text="Questions, answered."
            accent="answered"
            className="sm:mt-4"
          />
          <div className="mt-6 flex flex-col items-start gap-3 max-sm:hidden">
            <p className="type-body-lg text-tone-fg">Still have a question?</p>
            <Button href={CONTACT_HREF}>Ask us in the form</Button>
          </div>
        </div>

        <ul className="border-b border-tone-line">
          {faqs.map((item, index) => {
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
                    className="type-body-lg group flex min-h-14 w-full items-center justify-between gap-4 py-3.5 text-left sm:min-h-16 sm:gap-6 sm:py-5 font-medium text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-outline)]"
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
                    <p className="type-body max-w-2xl pb-4 text-tone-muted sm:pb-6">{item.a}</p>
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
