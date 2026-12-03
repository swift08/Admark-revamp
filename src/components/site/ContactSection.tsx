import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Mail, Phone } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import { Button, Eyebrow, Section } from "@/components/system";
import { WhatsAppIcon } from "@/components/system/WhatsAppIcon";
import { PREVIEW_NEEDS } from "@/data/preview-landing";
import { attributionFooter, captureAttribution } from "@/lib/attribution";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_URL,
  CONTACT_WHATSAPP_DISPLAY,
  CONTACT_WHATSAPP_URL,
} from "@/lib/contact";
import { pushFormSubmit, pushGenerateLead } from "@/lib/gtm";
import { cn } from "@/lib/utils";

/**
 * TODO: reply-time promise — confirm the real response time (e.g. "within 2 hours") and set it here.
 * Left empty on purpose so no promise is invented. When set, it renders under the subtext.
 */
const RESPONSE_TIME = undefined as string | undefined;

/** How long the "Opening WhatsApp" state shows before the success state replaces the form. */
const HANDOFF_MS = 700;

/* ----------------------------------------------------------------------------------------- */
/* Phone numbers                                                                              */
/* ----------------------------------------------------------------------------------------- */

const PHONE_ERROR = "Enter a 10-digit mobile number, like 98765 43210. For another country, start with +.";

/**
 * Accepts the ways people type Indian mobile numbers: 98765 43210, 098765 43210, 91 98765 43210,
 * +91-98765-43210, 0091... Mobile numbers start with 6 to 9. A number that starts with a + and a
 * country code other than 91 is accepted as international. Returns the number as it goes into the
 * WhatsApp message, or null when it is not valid.
 */
function parsePhone(raw: string): string | null {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (!digits) return null;

  if (trimmed.startsWith("+") && !trimmed.startsWith("+91")) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }

  if (digits.length === 14 && digits.startsWith("0091")) digits = digits.slice(4);
  else if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);

  return /^[6-9]\d{9}$/.test(digits) ? `+91 ${digits.slice(0, 5)} ${digits.slice(5)}` : null;
}

/* ----------------------------------------------------------------------------------------- */
/* Form                                                                                       */
/* ----------------------------------------------------------------------------------------- */

type Errors = { name?: string; phone?: string; need?: string };
type Status = "idle" | "sending" | "sent";

const INPUT =
  "h-12 w-full rounded-xl border border-black/45 bg-white px-3.5 text-base text-tone-fg placeholder:text-black/55 focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#be123c]";
const TEXTAREA =
  "min-h-[5.25rem] w-full rounded-xl border border-black/45 bg-white px-3.5 py-2.5 text-base text-tone-fg placeholder:text-black/55 focus-visible:border-black focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-[#be123c] resize-y";
const LABEL = "type-caption mb-1.5 block font-medium text-tone-fg";
const ERROR = "type-caption mt-1 text-[#be123c]";

export function ContactSection() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [waUrl, setWaUrl] = useState<string>(CONTACT_WHATSAPP_URL);
  const timer = useRef<number | undefined>(undefined);
  const doneHeading = useRef<HTMLHeadingElement>(null);

  // Save the campaign parameters (utm_*, gclid, fbclid) from the first page load for this session.
  useEffect(() => {
    captureAttribution();
    return () => window.clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (status === "sent") doneHeading.current?.focus();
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

    const next: Errors = {
      name: name ? undefined : "Enter your name.",
      phone: phoneRaw ? (phone ? undefined : PHONE_ERROR) : "Enter a phone number.",
      need: need ? undefined : "Choose what you need.",
    };
    setErrors(next);
    const first = next.name ? "name" : next.phone ? "phone" : next.need ? "need" : "";
    if (first || !phone) {
      form.querySelector<HTMLElement>(`[name="${first || "phone"}"]`)?.focus();
      return;
    }

    // Same message as before (Name, Phone, Need), then the optional note, then the campaign footer.
    const attribution = captureAttribution();
    const text =
      [`Name: ${name}`, `Phone: ${phone}`, `Need: ${need}`, ...(message ? [`Message: ${message}`] : [])].join("\n") +
      attributionFooter(attribution);
    const url = `${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(text)}`;

    setWaUrl(url);
    setStatus("sending");
    pushGenerateLead("whatsapp");
    // Analytics: GTM is set up in this repo, so this is a real event. No name or phone is sent.
    pushFormSubmit("contact", { need, ...attribution });
    // Opened straight from the click, exactly as before, so pop-up blockers allow it.
    window.open(url, "_blank", "noopener,noreferrer");
    timer.current = window.setTimeout(() => setStatus("sent"), HANDOFF_MS);
  }

  function reset() {
    setErrors({});
    setStatus("idle");
  }

  return (
    <Section
      id="contact"
      label="Contact"
      tone="red"
      pad="compact"
      className="!py-[clamp(2rem,5svh,4rem)]"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10 xl:gap-12">
        {/* Left (5/12): heading, promise, and two direct contact rows */}
        <div className="min-w-0 lg:col-span-5">
          <Eyebrow>Contact</Eyebrow>
          <h2 className="mt-3 max-w-lg font-display text-[clamp(2.75rem,4.2vw,4.5rem)] leading-[1.02] font-bold tracking-[-0.04em] text-tone-fg">
            Tell us what you <span className="text-tone-accent">need.</span>
          </h2>
          <p className="type-body-lg mt-4 max-w-md text-tone-fg">
            Share a few details and we will pick it up from there on WhatsApp.
          </p>
          {/* TODO: reply-time promise — set RESPONSE_TIME at top of file when confirmed */}
          {RESPONSE_TIME ? (
            <p className="type-caption mt-2 text-tone-fg">We usually reply {RESPONSE_TIME}.</p>
          ) : null}

          <ul className="mt-7 border-b border-tone-line">
            {/* Row 1: Merged WhatsApp or call */}
            <li className="flex min-h-[4.5rem] items-center gap-3 border-t border-tone-line py-3">
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushGenerateLead("whatsapp")}
                className="group flex min-h-11 min-w-0 flex-1 items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0a0a0a]">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="type-caption block text-tone-fg">WhatsApp or call</span>
                  <span className="block font-display text-lg leading-tight font-medium tracking-tight text-tone-fg group-hover:underline group-hover:underline-offset-4 sm:text-xl">
                    {CONTACT_WHATSAPP_DISPLAY}
                  </span>
                </span>
              </a>
              <a
                href={CONTACT_PHONE_URL}
                onClick={() => pushGenerateLead("phone")}
                aria-label={`Call ${CONTACT_PHONE_DISPLAY}`}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-tone-fg transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <Phone className="size-4" aria-hidden />
              </a>
            </li>

            {/* Row 2: Email */}
            <li className="border-t border-tone-line">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="group flex min-h-[4.5rem] items-center gap-3.5 py-3 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-[#0a0a0a]">
                  <Mail className="size-5" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="type-caption block text-tone-fg">Email</span>
                  <span className="block font-display text-lg leading-tight font-medium tracking-tight text-tone-fg group-hover:underline group-hover:underline-offset-4 sm:text-xl">
                    {CONTACT_EMAIL.split("@").map((part, index) =>
                      index === 0 ? part : (
                        <span key={part}>
                          @<wbr />
                          {part}
                        </span>
                      ),
                    )}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-5 shrink-0 text-tone-fg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                  aria-hidden
                />
              </a>
            </li>
          </ul>
        </div>

        {/* Right (7/12): compact white form card */}
        <div
          data-tone="light"
          className="min-w-0 rounded-card bg-tone-bg p-[clamp(1.25rem,2vw,2rem)] text-tone-fg lg:col-span-7"
        >
          {status === "sent" ? (
            <div role="status" className="py-4">
              <span className="grid size-12 place-items-center rounded-full bg-[#0a0a0a] text-white">
                <Check className="size-6" aria-hidden />
              </span>
              <h3
                ref={doneHeading}
                tabIndex={-1}
                className="mt-5 font-display text-2xl leading-tight font-medium tracking-tight outline-none"
              >
                WhatsApp is open with your message.
              </h3>
              <p className="type-body mt-2 text-tone-muted">
                Send it there to reach us. If nothing opened, use the button below.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={waUrl}>Open WhatsApp</Button>
                <Button variant="secondary" onClick={reset}>
                  Start over
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-4">
              {/* Honeypot: hidden from people, from Tab and from screen readers. Bots tend to fill every field. */}
              <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
                <label htmlFor="contact-hp-field">Leave this field empty</label>
                <input id="contact-hp-field" name="hp_field" type="text" tabIndex={-1} autoComplete="off" />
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

              {/* Uniform 3x2 selectable service grid */}
              <fieldset aria-describedby={errors.need ? "contact-need-error" : undefined}>
                <legend className={cn(LABEL, "mb-2")}>What do you need?</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {PREVIEW_NEEDS.map((need) => (
                    <label key={need} className="cursor-pointer">
                      <input
                        type="radio"
                        name="need"
                        value={need}
                        aria-invalid={errors.need ? true : undefined}
                        onChange={() => setErrors((prev) => ({ ...prev, need: undefined }))}
                        className="peer sr-only"
                      />
                      <span className="type-caption flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-black/20 bg-black/[0.02] px-3 py-2 font-medium text-tone-fg transition-colors hover:border-black/50 hover:bg-black/[0.04] peer-checked:border-[#0a0a0a] peer-checked:bg-[#0a0a0a] peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--ds-focus)] motion-reduce:transition-none [&_.need-check]:opacity-0 peer-checked:[&_.need-check]:opacity-100">
                        <span className="truncate">{need}</span>
                        <Check className="need-check size-3.5 shrink-0 transition-opacity" aria-hidden />
                      </span>
                    </label>
                  ))}
                </div>
                {errors.need ? (
                  <p id="contact-need-error" role="alert" className={ERROR}>
                    {errors.need}
                  </p>
                ) : null}
              </fieldset>

              {/* Optional 3-row textarea */}
              <div>
                <label htmlFor="contact-message" className={LABEL}>
                  Anything we should know? <span className="font-normal text-tone-muted">(optional)</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  maxLength={500}
                  onFocus={onFieldFocus}
                  className={TEXTAREA}
                />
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
                  This opens WhatsApp with your message ready. Nothing is sent until you press send there.{" "}
                  <Link to="/privacy" className="text-tone-fg underline underline-offset-4">
                    Privacy
                  </Link>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
