import { CONTACT_WHATSAPP_URL } from "@/lib/contact";
import { pushGenerateLead } from "@/lib/gtm";
import { useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type RefObject } from "react";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { WhatsAppIcon } from "@/components/system/WhatsAppIcon";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp bubble, merged with the mobile call-to-action bar.
 * On the home page, below 768px, once the visitor scrolls past the hero the bubble is
 * replaced by the bar (Start a Project + WhatsApp). Both are never on screen together.
 * Everywhere else, and on larger screens, only the bubble shows.
 *
 * One rule for every page: the bubble steps aside (fades out, takes no clicks) while it would sit
 * on a primary button or on the footer, so it never covers a call to action.
 */
export function WhatsAppFloat() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { barVisible, bubbleHiddenOnPhone, atContact } = useMobileBarVisible(pathname === "/");
  const bubbleRef = useRef<HTMLAnchorElement>(null);
  // Re-checked when the bubble comes back after the contact section, so it never reappears on top of the footer.
  const yielded = useYieldToCtas(bubbleRef, `${pathname}${atContact ? "#contact" : ""}`);
  if (pathname === "/scan" || pathname.startsWith("/scan/")) return null;

  return (
    <>
      {!atContact ? (
        <a
          ref={bubbleRef}
          data-site-float
          href={CONTACT_WHATSAPP_URL}
          onClick={() => pushGenerateLead("whatsapp")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          tabIndex={yielded ? -1 : undefined}
          aria-hidden={yielded ? true : undefined}
          className={cn(
            // Ink glyph, not white: white on this green is 2:1, ink is 10:1 (same rule as the WhatsApp button).
            "fixed z-40 flex size-[3.25rem] items-center justify-center rounded-full bg-[#25D366] text-[#0a0a0a] shadow-[0_4px_24px_rgba(37,211,102,0.45)] transition-[opacity,scale,background-color] duration-200 hover:bg-[#20bd5a] focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:outline-none sm:size-14 motion-reduce:transition-none bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-[max(1.5rem,env(safe-area-inset-right))]",
            yielded ? "pointer-events-none scale-90 opacity-0" : "opacity-100 hover:scale-105",
            bubbleHiddenOnPhone && "max-md:hidden",
          )}
        >
          <WhatsAppIcon className="size-6 sm:size-7" />
        </a>
      ) : null}
      {barVisible ? <MobileCtaBar /> : null}
    </>
  );
}

/** Gap (px) kept between the bubble and anything it should not cover. */
const YIELD_MARGIN_PX = 14;

/**
 * True while the bubble would overlap a primary button (.ds-btn, or anything marked
 * data-fab-avoid) or the footer. Checked on scroll and resize, one frame at a time.
 */
function useYieldToCtas(bubble: RefObject<HTMLElement | null>, pathname: string): boolean {
  const [yielded, setYielded] = useState(false);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const el = bubble.current;
      if (!el) {
        setYielded(false);
        return;
      }
      const fab = el.getBoundingClientRect();
      const box = {
        left: fab.left - YIELD_MARGIN_PX,
        right: fab.right + YIELD_MARGIN_PX,
        top: fab.top - YIELD_MARGIN_PX,
        bottom: fab.bottom + YIELD_MARGIN_PX,
      };
      const footer = document.querySelector("footer");
      if (footer && footer.getBoundingClientRect().top < box.bottom) {
        setYielded(true);
        return;
      }
      const targets = document.querySelectorAll<HTMLElement>("main .ds-btn, main [data-fab-avoid]");
      for (const target of targets) {
        const r = target.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        if (r.left < box.right && r.right > box.left && r.top < box.bottom && r.bottom > box.top) {
          setYielded(true);
          return;
        }
      }
      setYielded(false);
    };
    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(check);
    };

    schedule();
    // The page may still be laying out after a route change, so check once more shortly after.
    const settle = window.setTimeout(schedule, 400);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, [bubble, pathname]);

  return yielded;
}

/**
 * True while the hero is scrolled out of view and neither the contact form nor the footer is on screen.
 * Also toggles `has-cta-bar` on <html> so the page reserves room under the bar (mobile only).
 */
function useMobileBarVisible(enabled: boolean): {
  barVisible: boolean;
  bubbleHiddenOnPhone: boolean;
  atContact: boolean;
} {
  const [pastHero, setPastHero] = useState(false);
  const [atContact, setAtContact] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setPastHero(false);
      setAtContact(false);
      setAtFooter(false);
      return;
    }
    const hero = document.getElementById("top");
    const contact = document.getElementById("contact");
    const footer = document.querySelector("footer");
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
    if (footer) {
      // The footer has its own contact links and call to action, so the bar steps aside for it.
      const observer = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
      observer.observe(footer);
      observers.push(observer);
    }
    return () => observers.forEach((observer) => observer.disconnect());
  }, [enabled]);

  const phoneBarWanted = enabled && pastHero && !atContact;
  const visible = phoneBarWanted && !atFooter;

  // Room under the page stays reserved while the bar is wanted, even while it steps aside for the
  // footer, so the page height never jumps when the bar hides.
  useEffect(() => {
    document.documentElement.classList.toggle("has-cta-bar", phoneBarWanted);
    return () => document.documentElement.classList.remove("has-cta-bar");
  }, [phoneBarWanted]);

  // Past the hero, the phone has the bar. At the contact section the bar steps aside for the form,
  // and the bubble stays hidden too: it would sit on top of the form, which has its own WhatsApp button.
  return { barVisible: visible, bubbleHiddenOnPhone: enabled && pastHero, atContact };
}
