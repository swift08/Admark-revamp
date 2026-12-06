import { useRef } from "react";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { FounderAvatar } from "@/components/site/FounderAvatar";
import { useCmsSnapshot } from "@/cms/CmsProvider";
import { getScanProfilesFromCms } from "@/cms/public";
import { useAutoScroll } from "@/lib/auto-scroll";

/**
 * Homepage founders: names, designations and one link. No biographies here; those live on /scan.
 */
export function FoundersStrip() {
  useCmsSnapshot();
  const profiles = getScanProfilesFromCms();
  const rowRef = useRef<HTMLUListElement>(null);
  // On phones the four founders sit in one slow-moving row instead of a tall stack.
  useAutoScroll(rowRef);
  return (
    <Section id="founders" label="Meet the Founders" tone="light" pad="regular" cta={false}>
      <div className="flex flex-col gap-4 md:gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Eyebrow className="max-md:hidden">Founders</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="The people behind Admark."
            accent="behind Admark."
            className="max-w-2xl max-sm:whitespace-nowrap max-sm:text-[min(6.2vw,1.75rem)] md:mt-3"
          />
        </div>
        <Button variant="secondary" to="/scan" className="max-md:hidden">
          Meet the Founders
        </Button>
      </div>

      <ul
        ref={rowRef}
        aria-label="Founders"
        className="-mr-[var(--ds-pad-x)] mt-5 flex gap-3 overflow-x-auto pr-[var(--ds-pad-x)] [scrollbar-width:none] md:mt-10 md:mr-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-6 md:overflow-visible md:border-t md:border-tone-line md:pt-8 md:pr-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
      >
        {profiles.map((person, index) => (
          <li
            key={person.slug}
            className="flex w-[15rem] shrink-0 items-center gap-3 rounded-2xl border border-tone-line px-3 py-2.5 md:w-auto md:gap-4 md:rounded-none md:border-0 md:p-0"
          >
            <FounderAvatar
              name={person.name}
              initials={person.initials}
              image={person.image}
              index={index}
              className="max-md:size-11 max-md:text-lg"
            />
            <div className="min-w-0">
              <p className="font-display text-lg leading-tight font-medium tracking-tight text-tone-fg">
                {person.name}
              </p>
              <p className="type-caption mt-1 text-tone-muted">{person.designation}</p>
            </div>
          </li>
        ))}
      </ul>
      <Button variant="secondary" to="/scan" className="mt-4 w-full md:hidden">
        Meet the Founders
      </Button>
    </Section>
  );
}
