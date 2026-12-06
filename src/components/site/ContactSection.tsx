import { Link } from "@tanstack/react-router";
import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { Button, Eyebrow, Section } from "@/components/system";
import { PREVIEW_NEEDS, PREVIEW_PRODUCT_NEEDS } from "@/data/preview-landing";
import { attributionFooter, captureAttribution } from "@/lib/attribution";
import { CONTACT_WHATSAPP_BASE_URL, CONTACT_WHATSAPP_URL } from "@/lib/contact";
import { pushFormStart, pushFormSubmit, pushGenerateLead } from "@/lib/gtm";
import { PHONE_ERROR, parsePhone } from "@/lib/phone";
import { cn } from "@/lib/utils";

/** Shown in the thank-you pop-up after the form is sent. Wording chosen by the owner (Q77). */
const RESPONSE_TIME_TEXT = "We reply within one business day.";

/** How long the "Opening WhatsApp" state shows before the success state replaces the form. */
const HANDOFF_MS = 700;

/* ----------------------------------------------------------------------------------------- */
/* Phone numbers                                                                              */
/* ----------------------------------------------------------------------------------------- */

/* ----------------------------------------------------------------------------------------- */
/* Form                                                                                       */
/* ----------------------------------------------------------------------------------------- */

type Errors = { name?: string; phone?: string; need?: string; consent?: string };
type Status = "idle" | "sending" | "sent";

const INPUT =
  "h-12 scroll-mt-4 w-full rounded-xl border border-black/45 bg-white px-3.5 text-base text-tone-fg placeholder:text-black/55 focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-brand-red";
const TEXTAREA =
  "min-h-[4rem] scroll-mt-4 w-full md:min-h-[5.25rem] rounded-xl border border-black/45 bg-white px-3.5 py-2.5 text-base text-tone-fg placeholder:text-black/55 focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-brand-red resize-y";
const LABEL = "type-caption mb-1.5 block font-medium text-tone-fg";
const ERROR = "type-caption mt-1 text-brand-red";

type ContactSectionProps = {
  /** Anchor id. The homepage uses "contact"; the /contact page uses "start-a-project". */
  id?: string;
  eyebrow?: string;
  /** Heading text. The last word is set in the accent colour. */
  heading?: string;
};

export function ContactSection({
  id = "contact",
  eyebrow = "Contact",
  heading = "Tell us what you need.",
}: ContactSectionProps) {
  const headingWords = heading.split(" ");
  const headingAccent = headingWords.pop();
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState<string>(CONTACT_WHATSAPP_URL);
  const [sentName, setSentName] = useState("");
  /** Changing this key remounts the form, which clears every field after the pop-up closes. */
  const [formKey, setFormKey] = useState(0);
  const formStarted = useRef(false);
  const timer = useRef<number | undefined>(undefined);
  const thanksDialog = useRef<HTMLDialogElement>(null);
  const needSelect = useRef<HTMLSelectElement>(null);

  // Save the campaign parameters (utm_*, gclid, fbclid) from the first page load for this session.
  useEffect(() => {
    captureAttribution();
    return () => window.clearTimeout(timer.current);
  }, []);

  // A link such as /contact?need=recon#start-a-project opens the form with that product chosen.
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("need")?.toLowerCase();
    const product = PREVIEW_PRODUCT_NEEDS.find((item) => item.id === wanted);
    if (product && needSelect.current) needSelect.current.value = product.label;
  }, []);

  // The thank-you pop-up is a native modal dialog: focus is trapped inside and Escape closes it.
  useEffect(() => {
    const dialog = thanksDialog.current;
    if (status === "sent" && dialog && !dialog.open) dialog.showModal();
  }, [status]);

  function onFieldFocus(event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      event.currentTarget.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    // Honeypot: a real visitor never sees or fills hp_field. If it has a value, a bot filled it,
    // so stop silently: no WhatsApp window and no lead event, which keeps fake leads out of GTM and Meta.
    if (String(data.get("hp_field") ?? "").trim()) return;
    const name = String(data.get("name") ?? "").trim();
    const phoneRaw = String(data.get("phone") ?? "").trim();
    const need = String(data.get("need") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const phone = parsePhone(phoneRaw);

    const consent = data.get("consent") === "on";
    const next: Errors = {
      consent: consent ? undefined : "Tick the box so we can reply to your enquiry.",
      name: name ? undefined : "Enter your name.",
      phone: phoneRaw ? (phone ? undefined : PHONE_ERROR) : "Enter a phone number.",
      need: need || message ? undefined : "Choose an option or tell us what you need.",
    };
    setErrors(next);
    const first = next.name
      ? "name"
      : next.phone
        ? "phone"
        : next.need
          ? "need"
          : next.consent
            ? "consent"
            : "";
    if (first || !phone) {
      form.querySelector<HTMLElement>(`[name="${first || "phone"}"]`)?.focus();
      return;
    }

    // Name and Phone, then whichever of Need and Message were given, then the campaign footer.
    const attribution = captureAttribution();
    const text =
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        ...(need ? [`Need: ${need}`] : []),
        ...(message ? [`Message: ${message}`] : []),
      ].join("\n") + attributionFooter(attribution);
    const url = `${CONTACT_WHATSAPP_BASE_URL}?text=${encodeURIComponent(text)}`;

    setWaUrl(url);
    setSentName(name.split(/\s+/)[0] ?? "");
    setStatus("sending");
    pushGenerateLead("whatsapp");
    // Analytics: GTM is set up in this repo, so this is a real event. No name or phone is sent.
    pushFormSubmit("contact", { need: need || "Described in message", ...attribution });
    // Opened straight from the click, exactly as before, so pop-up blockers allow it.
    window.open(url, "_blank", "noopener,noreferrer");
    timer.current = window.setTimeout(() => setStatus("sent"), HANDOFF_MS);
  }

  /** Runs when the pop-up closes (button, Escape or a click outside): back to an empty form. */
  function handleThanksClose() {
    setErrors({});
    setStatus("idle");
    setFormKey((key) => key + 1);
  }

  return (
    <Section
      id={id}
      label={eyebrow}
      tone="red"
      pad="compact"
      cta={false}
      className="!py-[clamp(2rem,5svh,4rem)]"
    >
      <div className="grid gap-5 md:gap-8 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
        {/* Left (5/12): heading, promise, and two direct contact rows */}
        <div className="min-w-0 lg:col-span-5">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-2 max-w-lg font-display text-[clamp(2.25rem,4.2vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.04em] text-tone-fg">
            {headingWords.join(" ")} <span className="ds-accent">{headingAccent}</span>
          </h2>
          <p className="type-body-lg mt-4 max-w-md text-tone-fg max-md:hidden">
            Share a few details and we will pick it up from there on WhatsApp.
          </p>
        </div>

        {/* Right (7/12): compact white form card */}
        <div
          data-tone="light"
          className="min-w-0 rounded-card bg-tone-bg p-[clamp(1.25rem,2vw,2rem)] text-tone-fg lg:col-span-7"
        >
          <form
            key={formKey}
            onSubmit={handleSubmit}
            onFocus={() => {
              if (!formStarted.current) {
                formStarted.current = true;
                pushFormStart(id);
              }
            }}
            noValidate
            className="grid gap-3.5 md:gap-4"
          >
            {/* Honeypot: hidden from people, from Tab and from screen readers. Bots tend to fill every field. */}
            <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              <label htmlFor="contact-hp-field">Leave this field empty</label>
              <input
                id="contact-hp-field"
                name="hp_field"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            {/* Name & Phone side by side on sm+ */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="contact-name" className={LABEL}>
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  onFocus={onFieldFocus}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  onInput={(event) => {
                    if (errors.name && event.currentTarget.value.trim()) {
                      setErrors((prev) => ({ ...prev, name: undefined }));
                    }
                  }}
                  className={INPUT}
                />
                {errors.name ? (
                  <p id="contact-name-error" role="alert" className={ERROR}>
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div className="min-w-0">
                <label htmlFor="contact-phone" className={LABEL}>
                  Phone
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="10-digit mobile (+91 optional)"
                  required
                  onFocus={onFieldFocus}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "contact-phone-error" : undefined}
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
                  <p id="contact-phone-error" role="alert" className={ERROR}>
                    {errors.phone}
                  </p>
                ) : null}
              </div>
            </div>

            {/* One drop-down on every screen size: services first, then our own products. */}
            <div className="scroll-mt-4">
              <label htmlFor="contact-need" className={LABEL}>
                What do you need?
              </label>
              <div className="relative">
                <select
                  ref={needSelect}
                  id="contact-need"
                  name="need"
                  defaultValue=""
                  aria-invalid={errors.need ? true : undefined}
                  aria-describedby={errors.need ? "contact-need-error" : undefined}
                  onChange={() => setErrors((prev) => ({ ...prev, need: undefined }))}
                  className={cn(
                    INPUT,
                    "appearance-none pr-11 [color-scheme:light] [&:has(option[value='']:checked)]:text-black/60",
                  )}
                >
                  <option value="" disabled>
                    Choose one
                  </option>
                  <optgroup label="Services">
                    {PREVIEW_NEEDS.map((need) => (
                      <option key={need} value={need} className="text-black">
                        {need}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Our products">
                    {PREVIEW_PRODUCT_NEEDS.map((product) => (
                      <option key={product.id} value={product.label} className="text-black">
                        {product.label}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-black/70"
                  aria-hidden
                />
              </div>
            </div>

            {/* Required when nothing in the drop-down fits: one of the two must be filled. */}
            <div>
              <label htmlFor="contact-message" className={LABEL}>
                Anything we should know?
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={2}
                maxLength={500}
                placeholder="Not in the list? Tell us what you need here."
                aria-invalid={errors.need ? true : undefined}
                aria-describedby={errors.need ? "contact-need-error" : undefined}
                onFocus={onFieldFocus}
                onChange={(event) => {
                  if (errors.need && event.currentTarget.value.trim()) {
                    setErrors((prev) => ({ ...prev, need: undefined }));
                  }
                }}
                className={TEXTAREA}
              />
              {errors.need ? (
                <p id="contact-need-error" role="alert" className={ERROR}>
                  {errors.need}
                </p>
              ) : null}
            </div>

            {/* Consent to contact (owner answer, Q78). Required before the form can be sent. */}
            <div className="scroll-mt-4">
              <label className="type-caption flex min-h-11 cursor-pointer items-start gap-3 py-1 text-tone-fg">
                <input
                  type="checkbox"
                  name="consent"
                  aria-invalid={errors.consent ? true : undefined}
                  aria-describedby={errors.consent ? "contact-consent-error" : undefined}
                  onChange={() => setErrors((prev) => ({ ...prev, consent: undefined }))}
                  className="ds-check scroll-mt-4"
                />
                <span>
                  I agree that Admark Digitals may contact me about this enquiry. Read the{" "}
                  <Link to="/privacy" className="underline underline-offset-4">
                    Privacy notice
                  </Link>
                  .
                </span>
              </label>
              {errors.consent ? (
                <p id="contact-consent-error" role="alert" className={ERROR}>
                  {errors.consent}
                </p>
              ) : null}
            </div>

            {/* Submit button + Privacy note on ONE row at desktop, stacked on narrow screens */}
            <div className="flex flex-col gap-3 pt-1 lg:flex-row lg:items-center lg:gap-5">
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
                  "Send on WhatsApp"
                )}
              </Button>
              <p className="type-caption text-tone-muted">
                <span className="md:hidden">Opens WhatsApp with your message ready.</span>
                <span className="max-md:hidden">
                  This opens WhatsApp with your message ready. Nothing is sent until you press send
                  there.{" "}
                  <Link to="/privacy" className="text-tone-fg underline underline-offset-4">
                    Privacy
                  </Link>
                </span>
              </p>
            </div>
          </form>
        </div>
      </div>

      {status === "sent" ? (
        <dialog
          ref={thanksDialog}
          data-tone="light"
          aria-labelledby="contact-thanks-title"
          onClose={handleThanksClose}
          onClick={(event) => {
            // A click on the dimmed backdrop lands on the dialog element itself.
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="m-auto w-[min(92vw,28rem)] rounded-card bg-tone-bg p-[clamp(1.5rem,3vw,2rem)] text-tone-fg shadow-2xl backdrop:bg-black/60"
        >
          <span className="grid size-12 place-items-center rounded-full bg-[#0a0a0a] text-white">
            <Check className="size-6" aria-hidden />
          </span>
          <h3
            id="contact-thanks-title"
            className="mt-5 font-display text-2xl leading-tight font-medium tracking-tight"
          >
            {sentName ? `Thank you, ${sentName}.` : "Thank you."}
          </h3>
          <p className="type-body mt-2 text-tone-muted">
            WhatsApp is open with your message. Press send there and it reaches us. If nothing
            opened, use the button below.
          </p>
          <p className="type-body mt-3 font-medium text-tone-fg">{RESPONSE_TIME_TEXT}</p>
          <div className="ds-btn-row mt-6">
            <Button href={waUrl}>Open WhatsApp</Button>
            <Button variant="secondary" onClick={() => thanksDialog.current?.close()}>
              Close
            </Button>
          </div>
        </dialog>
      ) : null}
    </Section>
  );
}
