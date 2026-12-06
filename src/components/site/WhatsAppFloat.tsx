import { useRouterState } from "@tanstack/react-router";
import { CONTACT_HREF } from "@/components/system";
import { WhatsAppIcon } from "@/components/system/WhatsAppIcon";

/**
 * Sitewide floating button, fixed bottom-right. Opens the one contact form (which sends on
 * WhatsApp); hidden on /contact, where the form is already on screen.
 * Inline styles so overflow / Tailwind ancestors cannot clip or hide it.
 */
export function WhatsAppFloat() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/contact") return null;

  return (
    <a
      data-site-float
      href={CONTACT_HREF}
      aria-label="Message us: open the contact form"
      style={{
        position: "fixed",
        right: "max(1rem, env(safe-area-inset-right, 0px))",
        bottom: "max(1rem, env(safe-area-inset-bottom, 0px))",
        zIndex: 2147483000,
        display: "flex",
        width: "3.75rem",
        height: "3.75rem",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        backgroundColor: "#25D366",
        color: "#ffffff",
        border: "3px solid #ffffff",
        boxShadow: "0 6px 28px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(37, 211, 102, 0.4)",
        textDecoration: "none",
        pointerEvents: "auto",
      }}
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
