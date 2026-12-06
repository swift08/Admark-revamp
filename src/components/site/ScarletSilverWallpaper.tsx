const assetBase = "/figma/scarlet-silver";

/** Decorative hero artwork only — empty alt + role=presentation; parent is aria-hidden. */
export function ScarletSilverWallpaper({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`relative w-full aspect-[1672/941] overflow-hidden bg-[#e5e8f0] ${className}`}
    >
      <img
        alt=""
        role="presentation"
        src={`${assetBase}/frame.svg`}
        width={1672}
        height={941}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 block max-w-none size-full"
      />
      <div className="absolute inset-[2.23%_1.32%_0_47.91%]">
        <div className="absolute inset-[-2.07%_-2.24%]">
          <img
            alt=""
            role="presentation"
            src={`${assetBase}/deep-crease.svg`}
            width={887}
            height={958}
            decoding="async"
            className="block max-w-none size-full"
          />
        </div>
      </div>
      <div className="absolute inset-[2.23%_0_0_47.85%]">
        <div className="absolute inset-[-0.87%_-0.92%]">
          <img
            alt=""
            role="presentation"
            src={`${assetBase}/red-fold.svg`}
            width={888}
            height={936}
            decoding="async"
            className="block max-w-none size-full"
          />
        </div>
      </div>
      <div className="absolute inset-[1.76%_15.88%_0_0]">
        <div className="absolute inset-[-3.03%_-1.99%]">
          <img
            alt=""
            role="presentation"
            src={`${assetBase}/silver-surface.svg`}
            width={1463}
            height={980}
            decoding="async"
            className="block max-w-none size-full"
          />
        </div>
      </div>
      <div className="absolute inset-[1.76%_0_0_0]">
        <div className="absolute inset-[-0.35%_-0.23%_-0.37%_-0.18%]">
          <img
            alt=""
            role="presentation"
            src={`${assetBase}/highlights.svg`}
            width={1679}
            height={931}
            decoding="async"
            className="block max-w-none size-full"
          />
        </div>
      </div>
    </div>
  );
}
