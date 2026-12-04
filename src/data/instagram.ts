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

/** The Recon carousel post. Three of the tiles are its first three slides. */
const RECON_POST = "https://www.instagram.com/admarkdigitals/p/DgUpN4vkqNk/";

/**
 * The homepage panel shows the first five: the two reels in the top row (9:16, shown in full),
 * then three Recon slides (4:5) in the second row. It renders only the heading + Follow button
 * while this list is empty.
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
    imageSrc: "/products/recon-1.webp",
    alt: "Recon carousel, slide 1: You didn't start a business to live inside Excel.",
    href: RECON_POST,
    type: "post",
  },
  {
    imageSrc: "/products/recon-2.webp",
    alt: "Recon carousel, slide 2: But every month, the same cycle.",
    href: RECON_POST,
    type: "post",
  },
  {
    imageSrc: "/products/recon-3.webp",
    alt: "Recon carousel, slide 3: Upload your bank statement. We do the reconciliation.",
    href: RECON_POST,
    type: "post",
  },
];
