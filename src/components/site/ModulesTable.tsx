import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ServicePageItem } from "@/data/service-pages";
import { cn } from "@/lib/utils";

type ModuleItems = NonNullable<ServicePageItem["modules"]>["items"];

const TH = "type-caption px-4 py-3 text-left font-medium text-tone-muted";
/** Phones show this many modules first, then a button for the rest. */
const PHONE_ROWS = 6;

/** The availability most rows share, so only the exceptions are spelled out. */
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

/** Laptop column count that leaves the fewest empty cells in the last row. */
const COLUMNS = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
} as const;

function pickColumns(count: number): keyof typeof COLUMNS {
  for (const columns of [4, 3, 5, 2] as const) if (count % columns === 0) return columns;
  return [4, 3].reduce((best, columns) =>
    count % columns > count % best ? columns : best,
  ) as keyof typeof COLUMNS;
}

/**
 * Module list. Phones get a one-column table that never scrolls sideways: the Availability column
 * goes, a row only says its availability when it differs from the usual, and the first few rows
 * show with a button for the rest. Laptops get a compact grid of cards instead of a two-column
 * table with a wide empty gap; the usual availability is said once above the grid.
 */
export function ModulesTable({ items }: { items: ModuleItems }) {
  const [showAll, setShowAll] = useState(false);
  const usual = commonAvailability(items);
  const uniform = items.every((item) => item.availability === usual);
  const long = items.length > PHONE_ROWS;

  return (
    <>
      <div className="mt-4 overflow-x-auto rounded-card border border-tone-line bg-white sm:hidden">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-tone-line">
              <th scope="col" className={TH}>
                Module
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
                    <span className="type-caption mt-0.5 block font-normal text-tone-muted">
                      {item.availability}
                    </span>
                  ) : null}
                </th>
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

      <div className="mt-8 hidden sm:block">
        <p className="type-caption text-tone-muted">
          {uniform ? `All modules: ${usual}` : `Unless marked otherwise: ${usual}`}
        </p>
        <ul className={cn("mt-3 grid gap-3 sm:grid-cols-2", COLUMNS[pickColumns(items.length)])}>
          {items.map((item) => (
            <li
              key={item.name}
              className="rounded-card border border-tone-line bg-white px-4 py-3.5"
            >
              <p className="type-body font-medium text-tone-fg">{item.name}</p>
              {item.availability !== usual ? (
                <p className="type-caption mt-1 text-tone-muted">{item.availability}</p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
