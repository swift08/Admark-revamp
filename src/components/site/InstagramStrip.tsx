import { Play } from "lucide-react";
import { Button, Eyebrow, Heading, Section } from "@/components/system";
import { INSTAGRAM_ITEMS, type InstagramItem } from "@/data/instagram";
import { PREVIEW_INSTAGRAM } from "@/data/preview-landing";

const MAX_ITEMS = 6;

/**
 * Every tile has the same height, so the row lines up. Width follows the type: posts are square,
 * reels are 9:16. Both are fixed up front (box size plus the img width and height attributes),
 * so nothing shifts while images load, and neither kind gets cropped.
 * Widths: 14rem x 1 (post) or 14rem x 9/16 (reel), and 15rem from sm up.
 */
const TILE: Record<InstagramItem["type"], { box: string; width: number; height: number }> = {
  post: { box: "aspect-square w-56 sm:w-60", width: 480, height: 480 },
  reel: { box: "aspect-[9/16] w-[7.875rem] sm:w-[8.4375rem]", width: 270, height: 480 },
};

/** Slim strip of the latest Instagram posts and reels. Renders nothing while the list is empty. */
export function InstagramStrip() {
  const items = INSTAGRAM_ITEMS.slice(0, MAX_ITEMS);
  if (items.length === 0) return null;

  return (
    // No Get a Quote here: the strip's job is the Follow button.
    // Dark on purpose: it breaks up the run of pale sheets between Free tools and Research.
    <Section id="instagram" label="Instagram" tone="dark" pad="regular" cta={false}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Instagram</Eyebrow>
          <Heading
            size="h2"
            as="h2"
            text="Latest from @admarkdigitals"
            accent="@admarkdigitals"
            className="mt-3"
          />
        </div>
        <Button href={PREVIEW_INSTAGRAM} className="self-start sm:self-auto">
          Follow
        </Button>
      </div>

      {/* One row. It bleeds to the sheet edges and scrolls sideways when the tiles do not fit. */}
      <ul className="-mx-[var(--ds-pad-x)] mt-7 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto px-[var(--ds-pad-x)] pb-1 [scroll-padding-inline:var(--ds-pad-x)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((item) => {
          const tile = TILE[item.type];
          return (
            <li key={item.href} className="shrink-0 snap-start">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ds-outline)]"
              >
                <span className={`relative block overflow-hidden rounded-2xl bg-white/10 ${tile.box}`}>
                  <img
                    src={item.imageSrc}
                    alt={item.alt}
                    width={tile.width}
                    height={tile.height}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  {item.type === "reel" ? (
                    <span
                      className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-black/60 backdrop-blur-sm"
                      aria-hidden
                    >
                      <Play className="size-3.5 fill-white text-white" />
                    </span>
                  ) : null}
                </span>
                {item.caption ? (
                  <span className="type-caption mt-2 line-clamp-2 block text-tone-muted">{item.caption}</span>
                ) : null}
                <span className="sr-only">
                  {item.type === "reel" ? "Watch this reel" : "View this post"} on Instagram (opens in a new tab)
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
