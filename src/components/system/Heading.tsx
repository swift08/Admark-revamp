import { cn } from "@/lib/utils";

export type HeadingSize = "display" | "h1" | "h2" | "h3";
export type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p";

type HeadingProps = {
  /** Visual step from the type scale. */
  size?: HeadingSize;
  /** Document tag. Defaults to the matching level; use it to keep the outline right. */
  as?: HeadingTag;
  /** The full heading text. Plain string, so every heading is one run of sentence-case copy. */
  text: string;
  /**
   * The ONE key phrase to paint red. It must appear verbatim inside `text`.
   * There is no italic accent and no grey second line: everything else is full-strength.
   */
  accent?: string;
  id?: string;
  className?: string;
};

// Full class names written out, so Tailwind's scanner can see every `type-*` utility.
const SIZE_CLASS: Record<HeadingSize, string> = {
  display: "type-display",
  h1: "type-h1",
  h2: "type-h2",
  h3: "type-h3",
};

const DEFAULT_TAG: Record<HeadingSize, HeadingTag> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
};

/**
 * Heading with the single accent treatment. The accent colour follows the section tone
 * (red on light, tint and dark; black on a red section, where red would vanish).
 */
export function Heading({ size = "h1", as, text, accent, id, className }: HeadingProps) {
  const Tag = as ?? DEFAULT_TAG[size];
  const at = accent ? text.indexOf(accent) : -1;

  if (accent && at === -1 && import.meta.env.DEV) {
    console.warn(`<Heading>: accent "${accent}" is not part of "${text}". Rendering without it.`);
  }

  return (
    <Tag id={id} className={cn(SIZE_CLASS[size], "text-tone-fg", className)}>
      {accent && at !== -1 ? (
        <>
          {text.slice(0, at)}
          <span className="text-tone-accent">{accent}</span>
          {text.slice(at + accent.length)}
        </>
      ) : (
        text
      )}
    </Tag>
  );
}
