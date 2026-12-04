import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WaitlistForm } from "@/components/site/WaitlistForm";

const PHONE_QUERY = "(max-width: 767px)";

type WaitlistDrawerProps = {
  /** Anchor id of the form, for example "recon-waitlist". Links to `#id` open the drawer on phones. */
  id: string;
  product: string;
  formId: string;
};

/**
 * Early-access waitlist form. From 768px it sits inline on the page, exactly as before.
 * On phones it stays out of the page (the inline form is about 480px tall) and opens as a
 * full-screen drawer when someone taps a link to `#id`, such as the "Join the Waitlist" button.
 * It is one form in the page either way: only the CSS around it changes.
 */
export function WaitlistDrawer({ id, product, formId }: WaitlistDrawerProps) {
  const [open, setOpen] = useState(false);
  const closeButton = useRef<HTMLButtonElement>(null);

  // Links to "#id" open the drawer on phones. On larger screens they scroll to the inline form as usual.
  useEffect(() => {
    const isPhone = () => window.matchMedia(PHONE_QUERY).matches;
    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest(`a[href="#${id}"]`) || !isPhone()) return;
      event.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === `#${id}` && isPhone()) setOpen(true);
    return () => document.removeEventListener("click", onClick);
  }, [id]);

  // While open: lock page scroll, close on Escape, and put focus on the close button.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  // If the screen grows past phone width while open, drop the drawer state.
  useEffect(() => {
    const query = window.matchMedia(PHONE_QUERY);
    const onChange = () => {
      if (!query.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <div
      role={open ? "dialog" : undefined}
      aria-modal={open ? true : undefined}
      aria-label={open ? `${product} early access waitlist` : undefined}
      className={
        open
          ? "max-md:fixed max-md:inset-0 max-md:z-[60] max-md:overflow-y-auto max-md:overscroll-contain max-md:bg-white max-md:p-5"
          : "max-md:hidden"
      }
    >
      <div className="mb-4 flex items-center justify-between gap-3 md:hidden">
        <p className="font-display text-lg font-medium tracking-tight text-tone-fg">
          Join the waitlist
        </p>
        <button
          ref={closeButton}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close the waitlist form"
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-black/20 text-tone-fg focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      <WaitlistForm id={id} product={product} formId={formId} />
    </div>
  );
}
