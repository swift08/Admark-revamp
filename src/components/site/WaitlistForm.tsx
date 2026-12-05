import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/system";
import { attributionFooter, captureAttribution } from "@/lib/attribution";
import { CONTACT_WHATSAPP_BASE_URL } from "@/lib/contact";
import { pushFormStart, pushFormSubmit, pushGenerateLead } from "@/lib/gtm";
import { PHONE_ERROR, parsePhone } from "@/lib/phone";
import { cn } from "@/lib/utils";

/** How long the "Opening WhatsApp" state shows before the thank-you pop-up opens. */
const HANDOFF_MS = 700;

const INPUT =
  "h-12 scroll-mt-4 w-full rounded-xl border border-black/45 bg-white px-3.5 text-base text-tone-fg placeholder:text-black/55 focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-brand-red";
const LABEL = "type-caption mb-1.5 block font-medium text-tone-fg";
const ERROR = "type-caption mt-1 text-brand-red";

type Errors = { name?: string; phone?: string; consent?: string };
type Status = "idle" | "sending" | "sent";

type WaitlistFormProps = {
  /** Anchor id, so a button elsewhere on the page can jump to the form. */
  id: string;
  /** The product name written into the WhatsApp message and the analytics event. */
  product: string;
  /** Short GTM form id, for example "recon-waitlist". */
  formId: string;
};

/**
 * Early-access waitlist. Same hand-off as the contact form: it opens WhatsApp with the details
 * written in, to the Admark number. Nothing is sent to a server and nothing is stored.
 */
export function WaitlistForm({ id, product, formId }: WaitlistFormProps) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState<string>(CONTACT_WHATSAPP_BASE_URL);
  const [sentName, setSentName] = useState("");
  /** Changing this key remounts the form, which clears every field after the pop-up closes. */
  const [formKey, setFormKey] = useState(0);
  const formStarted = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const thanksDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const dialog = thanksDialog.current;
    if (status === "sent" && dialog && !dialog.open) dialog.showModal();
  }, [status]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot: a person never sees this field. If it has a value, a bot filled it, so stop silently.
    if (String(data.get("hp_field") ?? "").trim()) return;

    const name = String(data.get("name") ?? "").trim();
    const phoneRaw = String(data.get("phone") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const consent = data.get("consent") === "on";
    const phone = parsePhone(phoneRaw);

    const next: Errors = {
      name: name ? undefined : "Enter your name.",
      phone: phoneRaw ? (phone ? undefined : PHONE_ERROR) : "Enter a phone number.",
      consent: consent ? undefined : "Tick the box so we can reply to your enquiry.",
    };
    setErrors(next);
    const first = next.name ? "name" : next.phone ? "phone" : next.consent ? "consent" : "";
    if (first || !phone) {
      form.querySelector<HTMLElement>(`#${id} [name="${first || "phone"}"]`)?.focus();
      return;
    }

    const attribution = captureAttribution();
    const text =
      [
        `Waitlist: ${product}`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        ...(business ? [`Business: ${business}`] : []),
      ].join("\n") + attributionFooter(attribution);
    const url = `${CONTACT_WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;

    setWaUrl(url);
    setSentName(name.split(/\s+/)[0] ?? "");
    setStatus("sending");
    pushGenerateLead("whatsapp");
    // No name or phone is sent to analytics.
    pushFormSubmit(formId, { ...attribution });
    // Opened straight from the click, so pop-up blockers allow it.
    window.open(url, "_blank", "noopener,noreferrer");
    timer.current = window.setTimeout(() => setStatus("sent"), HANDOFF_MS);
  }

  function handleThanksClose() {
    setErrors({});
    setStatus("idle");
    setFormKey((key) => key + 1);
  }

  return (
    <div id={id} className="scroll-mt-4">
      <form
        key={formKey}
        onSubmit={handleSubmit}
        onFocus={() => {
          if (!formStarted.current) {
            formStarted.current = true;
            pushFormStart(formId);
          }
        }}
        noValidate
        aria-label={`${product} early access waitlist`}
        className="grid gap-4"
      >
        {/* Honeypot: hidden from people, from Tab and from screen readers. */}
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label htmlFor={`${id}-hp`}>Leave this field empty</label>
          <input id={`${id}-hp`} name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="min-w-0">
            <label htmlFor={`${id}-name`} className={LABEL}>
              Name
            </label>
            <input
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              required
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? `${id}-name-error` : undefined}
              onInput={(event) => {
                if (errors.name && event.currentTarget.value.trim()) {
                  setErrors((prev) => ({ ...prev, name: undefined }));
                }
              }}
              className={INPUT}
            />
            {errors.name ? (
              <p id={`${id}-name-error`} role="alert" className={ERROR}>
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor={`${id}-phone`} className={LABEL}>
              Phone
            </label>
            <input
              id={`${id}-phone`}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile (+91 optional)"
              required
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? `${id}-phone-error` : undefined}
              onInput={(event) => {
                if (errors.phone && parsePhone(event.currentTarget.value)) {
                  setErrors((prev) => ({ ...prev, phone: undefined }));
                }
              }}
              onBlur={(event) => {
                const value = event.currentTarget.value.trim();
                if (value && !parsePhone(value)) {
                  setErrors((prev) => ({ ...prev, phone: PHONE_ERROR }));
                }
              }}
              className={INPUT}
            />
            {errors.phone ? (
              <p id={`${id}-phone-error`} role="alert" className={ERROR}>
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="min-w-0">
            <label htmlFor={`${id}-business`} className={LABEL}>
              Business name <span className="font-normal text-tone-muted">(optional)</span>
            </label>
            <input
              id={`${id}-business`}
              name="business"
              autoComplete="organization"
              maxLength={120}
              className={INPUT}
            />
          </div>
        </div>

        <div className="scroll-mt-4">
          <label className="type-caption flex min-h-11 cursor-pointer items-start gap-3 py-1 text-tone-fg">
            <input
              type="checkbox"
              name="consent"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
              onChange={() => setErrors((prev) => ({ ...prev, consent: undefined }))}
              className="ds-check scroll-mt-4"
            />
            <span>
              I agree that Admark Digitals may contact me about early access to {product}. Read the{" "}
              <Link to="/privacy" className="underline underline-offset-4">
                Privacy notice
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id={`${id}-consent-error`} role="alert" className={ERROR}>
              {errors.consent}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-5">
          <Button
            type="submit"
            disabled={status === "sending"}
            arrow={status !== "sending"}
            className="min-h-12 w-full shrink-0 lg:w-auto"
          >
            {status === "sending" ? (
              <>
                <span
                  className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none"
                  aria-hidden
                />
                Opening WhatsApp…
              </>
            ) : (
              "Join the Waitlist"
            )}
          </Button>
          <p className="type-caption text-tone-muted">
            This opens WhatsApp with your request ready. Nothing is sent until you press send there.
          </p>
        </div>
      </form>

      {status === "sent" ? (
        <dialog
          ref={thanksDialog}
          data-tone="light"
          aria-labelledby={`${id}-thanks-title`}
          onClose={handleThanksClose}
          onClick={(event) => {
            // A click on the dimmed backdrop lands on the dialog element itself.
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className={cn(
            "m-auto w-[min(92vw,28rem)] rounded-card bg-tone-bg p-[clamp(1.5rem,3vw,2rem)] text-tone-fg shadow-2xl backdrop:bg-black/60",
          )}
        >
          <span className="grid size-12 place-items-center rounded-full bg-[#0a0a0a] text-white">
            <Check className="size-6" aria-hidden />
          </span>
          <h3
            id={`${id}-thanks-title`}
            className="mt-5 font-display text-2xl leading-tight font-medium tracking-tight"
          >
            {sentName ? `Thank you, ${sentName}.` : "Thank you."}
          </h3>
          <p className="type-body mt-2 text-tone-muted">
            WhatsApp is open with your request. Press send there to join the {product} early access
            waitlist. If nothing opened, use the button below.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={waUrl}>Open WhatsApp</Button>
            <Button variant="secondary" onClick={() => thanksDialog.current?.close()}>
              Close
            </Button>
          </div>
        </dialog>
      ) : null}
    </div>
  );
}
