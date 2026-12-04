import { cn } from "@/lib/utils";

type FounderAvatarProps = {
  name: string;
  initials: string;
  /** Real portrait. Without one, a compact brand-coloured circle with the initials is shown. */
  image?: string;
  /** Alternates red and ink so a row of founders reads as a set. */
  index?: number;
  /** Diameter: 72px (md) or 96px (lg). */
  size?: "md" | "lg";
  className?: string;
};

const SIZE = {
  md: { box: "size-[72px] text-2xl", px: 72 },
  lg: { box: "size-24 text-3xl", px: 96 },
} as const;

/**
 * Founder portrait, or initials in a compact circle until real portraits are supplied.
 * TODO(assets): add `image` to each profile in src/data/scan-profiles.ts once headshots exist.
 * White on #e11d48 is 4.7:1 and white on ink is 19:1, both AA at this size.
 */
export function FounderAvatar({
  name,
  initials,
  image,
  index = 0,
  size = "md",
  className,
}: FounderAvatarProps) {
  const { box, px } = SIZE[size];

  if (image) {
    return (
      <img
        src={image}
        alt={name}
        width={px}
        height={px}
        loading="lazy"
        decoding="async"
        className={cn("shrink-0 rounded-full object-cover object-top", box, className)}
      />
    );
  }

  return (
    <span
      aria-hidden
      className={cn(
        "font-display grid shrink-0 place-items-center rounded-full font-bold tracking-tight text-white",
        index % 2 === 0 ? "bg-[#e11d48]" : "bg-[#0a0a0a]",
        box,
        className,
      )}
    >
      {initials}
    </span>
  );
}
