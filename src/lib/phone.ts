/** Phone number checks shared by the contact form and the waitlist form. */

export const PHONE_ERROR =
  "Enter a 10-digit mobile number, like 98765 43210. For another country, start with +.";

/**
 * Accepts the ways people type Indian mobile numbers: 98765 43210, 098765 43210, 91 98765 43210,
 * +91-98765-43210, 0091... Mobile numbers start with 6 to 9. A number that starts with a + and a
 * country code other than 91 is accepted as international. Returns the number as it goes into the
 * WhatsApp message, or null when it is not valid.
 */

export function parsePhone(raw: string): string | null {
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
