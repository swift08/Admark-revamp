import { CONTACT_WHATSAPP_URL } from "@/lib/contact";
import { pushGenerateLead } from "@/lib/gtm";
import { WhatsAppIcon } from "@/components/system/WhatsAppIcon";

/**
 * Sitewide WhatsApp bubble — fixed bottom-right on every page and viewport.
 * Inline position styles so it cannot be dropped by CSS purge or utility conflicts.
 */
export function WhatsAppFloat() {
  return (
    <a
      data-site-float
      href={CONTACT_WHATSAPP_URL}
      onClick={() => pushGenerateLead("whatsapp")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{
        position: "fixed",
        zIndex: 9999,
        right: "max(1rem, env(safe-area-inset-right))",
        bottom: "max(1rem, env(safe-area-inset-bottom))",
        width: "3.25rem",
        height: "3.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "9999px",
        backgroundColor: "#25D366",
        color: "#0a0a0a",
        boxShadow: "0 4px 24px rgba(37, 211, 102, 0.45)",
      }}
    >
      <WhatsAppIcon className="size-6 sm:size-7" />
    </a>
  );
}
