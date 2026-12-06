import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServicePageItem } from "@/data/service-pages";
import { cn } from "@/lib/utils";

type ModuleItems = NonNullable<ServicePageItem["modules"]>["items"];

const TH = "type-caption px-4 py-3 text-left font-medium text-tone-muted";
/** Phones show this many modules first, then a button for the rest. */
const PHONE_ROWS = 6;

/** The availability most rows share, so phones only spell out the exceptions. */
function commonAvailability(items: ModuleItems) {
  const counts = new Map<string, number>();
  for (const item of items) counts.set(item.availability, (counts.get(item.availability) ?? 0) + 1);
  let best = "";
  let bestCount = 0;
  for (const [value, count] of counts) {
    if (count > bestCount) {
      best = value;
      bestCount = count;
    }
  }
  return best;
}

/**
 * Module list. Desktop is unchanged: two columns. On phones it never scrolls sideways: the
 * Availability column goes, a row only says its availability when it differs from the usual,
 * and the first few rows show with a button for the rest.
 */
export function ModulesTable({ items }: { items: ModuleItems }) {
  const [showAll, setShowAll] = useState(false);
  const usual = commonAvailability(items);
  const long = items.length > PHONE_ROWS;

  return (
    <>
      <div className="mt-4 overflow-x-auto rounded-card border border-tone-line bg-white sm:mt-8">
        <table className="w-full border-collapse sm:min-w-[28rem]">
          <thead>
            <tr className="border-b border-tone-line">
              <th scope="col" className={TH}>
                Module
              </th>
              <th scope="col" className={cn(TH, "max-sm:hidden")}>
                Availability
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr
                key={item.name}
                className={cn(
                  "border-b border-tone-line last:border-b-0",
                  long && !showAll && index >= PHONE_ROWS && "max-sm:hidden",
                )}
              >
                <th scope="row" className="type-body px-4 py-3 text-left font-medium text-tone-fg">
                  {item.name}
                  {item.availability !== usual ? (
                    <span className="type-caption mt-0.5 block font-normal text-tone-muted sm:hidden">
                      {item.availability}
                    </span>
                  ) : null}
                </th>
                <td className="type-body px-4 py-3 text-tone-muted max-sm:hidden">
                  {item.availability}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {long ? (
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((value) => !value)}
          className="type-body mt-2 inline-flex min-h-11 items-center gap-2 font-medium text-tone-fg underline decoration-black/30 underline-offset-4 sm:hidden"
        >
          {showAll ? "Show fewer modules" : `Show all ${items.length} modules`}
          <ChevronDown
            className={cn(
              "size-4 transition-transform motion-reduce:transition-none",
              showAll && "rotate-180",
            )}
            aria-hidden
          />
        </button>
      ) : null}
    </>
  );
}
