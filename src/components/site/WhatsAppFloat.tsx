import { CONTACT_WHATSAPP_URL } from "@/lib/contact";
import { pushGenerateLead } from "@/lib/gtm";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { WhatsAppIcon } from "@/components/system/WhatsAppIcon";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp bubble, merged with the mobile call-to-action bar.
 * On the home page, below 768px, once the visitor scrolls past the hero the bubble is
 * replaced by the bar (Get a Quote + WhatsApp). Both are never on screen together.
 * Everywhere else, and on larger screens, only the bubble shows.
 */
export function WhatsAppFloat() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { barVisible, bubbleHiddenOnPhone, atContact } = useMobileBarVisible(pathname === "/");
  if (pathname === "/scan" || pathname.startsWith("/scan/")) return null;

  return (
    <>
      {!atContact ? (
        <a
          href={CONTACT_WHATSAPP_URL}
          onClick={() => pushGenerateLead("whatsapp")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className={cn(
            // Ink glyph, not white: white on this green is 2:1, ink is 10:1 (same rule as the WhatsApp button).
            "fixed z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-[#0a0a0a] shadow-[0_4px_24px_rgba(37,211,102,0.45)] transition-transform hover:scale-105 hover:bg-[#20bd5a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-background bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))]",
            bubbleHiddenOnPhone && "max-md:hidden",
          )}
        >
          <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
        </a>
      ) : null}
      {barVisible ? <MobileCtaBar /> : null}
    </>
  );
}

/**
 * True while the hero is scrolled out of view and the contact form is not on screen.
 * Also toggles `has-cta-bar` on <html> so the page reserves room under the bar (mobile only).
 */
function useMobileBarVisible(enabled: boolean): {
  barVisible: boolean;
  bubbleHiddenOnPhone: boolean;
  atContact: boolean;
} {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setPastHero(false);
      setAtContact(false);
      return;
    }
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    const observers: IntersectionObserver[] = [];

    if (hero) {
      const observer = new IntersectionObserver(([entry]) => {
        setPastHero(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      observer.observe(hero);
      observers.push(observer);
    }
    if (contact) {
      const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting));
      observer.observe(contact);
      observers.push(observer);
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, [enabled]);

  const visible = enabled && pastHero && !atContact;

  useEffect(() => {
    document.documentElement.classList.toggle("has-cta-bar", visible);
    return () => document.documentElement.classList.remove("has-cta-bar");
  }, [visible]);

  // Past the hero, the phone has the bar. At the contact section the bar steps aside for the form,
  // and the bubble stays hidden too: it would sit on top of the form, which has its own WhatsApp button.
  return { barVisible: visible, bubbleHiddenOnPhone: enabled && pastHero, atContact };
}
