import { Button, GetQuoteButton } from "@/components/system/Button";

/**
 * Slim sticky bar for phones: the primary CTA and WhatsApp side by side.
 * Rendered only by <WhatsAppFloat>, which also hides the floating bubble while this shows.
 * data-tone="dark" flips the primary button to the white pill used on dark grounds.
 */
export function MobileCtaBar() {
  return (
    <div
      data-tone="dark"
      data-site-float
      role="region"
      aria-label="Get in touch"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <GetQuoteButton className="flex-1" />
        <Button variant="whatsapp" arrow={false} className="flex-1">
          WhatsApp
        </Button>
      </div>
    </div>
  );
}
