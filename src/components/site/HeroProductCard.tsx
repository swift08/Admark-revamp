/**
 * Compact product visual for the homepage hero: a stylised operations dashboard in the same dark
 * frame as the "What we build" mockups. Pure markup (no images), purely decorative, and loaded
 * lazily on wide screens only. Figures are illustrative and the card is labelled "Sample".
 */
const REVENUE_K = [38, 52, 45, 61, 74, 92, 58] as const;
const PEAK = Math.max(...REVENUE_K);

const TILES = [
  { label: "Orders today", value: "26" },
  { label: "Invoices sent", value: "18" },
] as const;

export default function HeroProductCard({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none rounded-2xl border border-white/10 bg-[#111113] p-4 text-white shadow-[0_24px_48px_rgba(10,10,10,0.35),0_2px_6px_rgba(10,10,10,0.3)] ${className ?? ""}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </div>
        <span className="rounded-full border border-white/15 px-2 py-0.5 text-[0.625rem] leading-none tracking-wide text-white/70 uppercase">
          Sample
        </span>
      </div>

      <p className="mt-3 text-xs text-white/70">This week, revenue (₹ thousand)</p>
      <div className="mt-2 flex h-16 items-end gap-1.5">
        {REVENUE_K.map((value, index) => (
          <span
            key={index}
            className={`flex-1 rounded-sm ${value === PEAK ? "bg-[#ff5c7c]" : "bg-white/25"}`}
            style={{ height: `${Math.round((value / PEAK) * 100)}%` }}
          />
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {TILES.map((tile) => (
          <div key={tile.label} className="rounded-lg bg-white/[0.06] px-2.5 py-2">
            <p className="font-display text-lg leading-none font-bold">{tile.value}</p>
            <p className="mt-1 text-[0.6875rem] leading-tight text-white/70">{tile.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Decorative group for wide screens (1100px and up): the dashboard card tilted like a floating UI
 * card, a white "Invoice paid" card peeking out behind it, two small chips and a faint dotted ring.
 * Positioned absolutely in the hero's empty left area, so it never affects layout. Static for
 * users who prefer reduced motion (the float classes only apply when motion is allowed).
 */
export function HeroProductScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[52%] left-5 z-[2] hidden w-[300px] origin-left -translate-y-1/2 scale-[0.7] min-[1100px]:block min-[1180px]:scale-[0.8] min-[1280px]:left-[clamp(24px,4vw,72px)] min-[1280px]:scale-[0.88] min-[1400px]:top-[54%] min-[1400px]:scale-100"
    >
      {/* Faint ring that anchors the card. */}
      <span className="absolute top-1/2 left-1/2 size-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-red/20" />

      {/* Red-tinted glow under the card. */}
      <span className="absolute inset-x-8 -bottom-5 h-14 rounded-full bg-brand-red/30 blur-2xl" />

      {/* Second card, behind and offset, peeking out above the main card. */}
      <div className="hero-float-b absolute -top-9 -left-4 w-[236px]">
        <div className="rotate-[4deg] rounded-2xl border border-black/10 bg-white/85 px-4 pt-3 pb-12 shadow-[0_18px_36px_-14px_rgba(15,23,42,0.35)]">
          <div className="flex items-center justify-between gap-3 text-xs text-black/70">
            <span className="font-medium text-black">Invoice INV-2041</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[0.625rem] leading-none font-semibold text-emerald-700">
              Paid
            </span>
          </div>
        </div>
      </div>

      {/* Main card, tilted in 3D. */}
      <div className="hero-float-a relative">
        <HeroProductCard className="w-full [transform:perspective(900px)_rotateY(8deg)_rotate(-5deg)] shadow-[0_44px_80px_-24px_rgba(10,10,10,0.5),0_18px_36px_-14px_rgba(var(--brand-red-rgb),0.35),0_2px_6px_rgba(10,10,10,0.3)]!" />
      </div>

      {/* Floating chips, partly over the card edge. */}
      <span className="hero-float-c absolute top-[4.25rem] right-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs leading-none font-semibold text-emerald-700 shadow-[0_8px_18px_-8px_rgba(5,150,105,0.5)]">
        +12% vs last week
      </span>
      <span className="hero-float-b absolute -bottom-3 -left-3 rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs leading-none font-semibold text-black shadow-[0_8px_18px_-8px_rgba(15,23,42,0.45)]">
        <span className="text-emerald-600">✓</span> Paid
      </span>
    </div>
  );
}
