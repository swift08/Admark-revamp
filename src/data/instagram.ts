/** One tile in the "Latest from @admarkdigitals" strip. */
export type InstagramItem = {
  /** Thumbnail. Put files in /public/instagram and use "/instagram/name.jpg", or use a full URL. */
  imageSrc: string;
  /** Describe what the thumbnail shows. Read out by screen readers, so keep it plain. */
  alt: string;
  /** The post or reel on Instagram. The whole tile links here. */
  href: string;
  type: "post" | "reel";
  /** Real pixel size of the thumbnail. When set, the tile uses this exact shape instead of a fixed ratio. */
  width?: number;
  height?: number;
  /**
   * Optional CSS object-position (e.g. "0% 50%" or "50% 18%") to keep baked-in text visible
   * inside the tile.
   */
  objectPosition?: string;
  /** Optional one-line caption under the tile. */
  caption?: string;
};

/**
 * The homepage panel shows the first six tiles, in order. It renders only the heading + Follow
 * button while this list is empty.
 *
 * The reel covers are the real cover images at their own size, with the Instagram play buttons
 * from the screenshots removed. They are small (about 256px wide), so swap in larger originals if
 * they get soft on high-resolution screens.
 */
export const INSTAGRAM_ITEMS: readonly InstagramItem[] = [
  {
    imageSrc: "/instagram/reel-losing-money-cover.webp",
    width: 256,
    height: 386,
    alt: "Admark Digitals Instagram reel — Losing money? Where is your profit going?",
    href: "https://www.instagram.com/admarkdigitals/reel/Df9zKNbhmlb/",
    type: "reel",
  },
  {
    imageSrc: "/instagram/reel-free-tool-cover.webp",
    width: 255,
    height: 431,
    alt: "Admark Digitals Instagram reel — Free tool for print-ready stickers",
    href: "https://www.instagram.com/admarkdigitals/reel/DgaCdOYyS1I/",
    type: "reel",
  },
  {
    imageSrc: "/instagram/reel-build-or-fail.jpg",
    width: 360,
    height: 640,
    alt: "Admark Digitals Instagram reel — Harsh reality of a startup",
    href: "https://www.instagram.com/reel/Ddd0NtHxBn1/",
    type: "reel",
  },
  {
    imageSrc: "/instagram/reel-follow-the-story.jpg",
    width: 360,
    height: 640,
    alt: "Admark Digitals Instagram reel — The art of building",
    href: "https://www.instagram.com/reel/Ddb0iHPM_Zt/",
    type: "reel",
  },
  {
    imageSrc: "/instagram/reel-the-bet.jpg",
    width: 360,
    height: 640,
    alt: "Admark Digitals Instagram reel — The other side of risk",
    href: "https://www.instagram.com/reel/DdLqdeqRwa-/",
    type: "reel",
  },
  {
    imageSrc: "/instagram/reel-something-cooking.jpg",
    width: 360,
    height: 640,
    alt: "Admark Digitals Instagram reel — Something big is cooking, REXU coming soon",
    href: "https://www.instagram.com/reel/DdDzNjMxkVO/",
    type: "reel",
  },
];
