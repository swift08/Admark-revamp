/** Official contact details for Admark Digitals. Every page, the footer and the schema read from here. */

/** General enquiries and the contact form. */
export const CONTACT_EMAIL = "info@admarkdigitals.com";
/** Partnerships, collaborations, project discussions and professional connections. */
export const CONTACT_CONNECT_EMAIL = "connect@admarkdigitals.com";

/** Primary number: general enquiries, sales conversations and website CTAs. */
export const CONTACT_PHONE_E164 = "919686658055";
export const CONTACT_PHONE_DISPLAY = "+91 96866 58055";
export const CONTACT_PHONE_URL = `tel:+${CONTACT_PHONE_E164}`;
/** Alternative number. Not labelled as support or sales. */
export const CONTACT_SECONDARY_PHONE_E164 = "919632092273";
export const CONTACT_SECONDARY_PHONE_DISPLAY = "+91 96320 92273";
export const CONTACT_SECONDARY_PHONE_URL = `tel:+${CONTACT_SECONDARY_PHONE_E164}`;

/** WhatsApp Business number (same as the primary number). */
export const CONTACT_WHATSAPP_E164 = "919686658055";
export const CONTACT_WHATSAPP_DISPLAY = "+91 96866 58055";
/** Plain wa.me link. The contact form adds its own message to this. */
export const CONTACT_WHATSAPP_BASE_URL = `https://wa.me/${CONTACT_WHATSAPP_E164}`;
/** Message every WhatsApp button opens with. */
export const CONTACT_WHATSAPP_MESSAGE = "Hey, I'm looking to elevate my business. Let's connect.";
/** wa.me link with the message ready to send. Used by every WhatsApp button except the form. */
export const CONTACT_WHATSAPP_URL = `${CONTACT_WHATSAPP_BASE_URL}?text=${encodeURIComponent(CONTACT_WHATSAPP_MESSAGE)}`;
/** Careers "Apply" link. Job and internship applicants get their own opening line, not the project one. */
export const CAREERS_WHATSAPP_MESSAGE =
  "Hi Admark Digitals, I'd like to apply for a job or internship. I'm sharing my CV and a short introduction here.";
export const CAREERS_WHATSAPP_URL = `${CONTACT_WHATSAPP_BASE_URL}?text=${encodeURIComponent(CAREERS_WHATSAPP_MESSAGE)}`;

/** Registered office, as supplied by the owner. The footer and the structured data both read from here. */
export const OFFICE_ADDRESS = {
  streetAddress: "Prashanth Plaza, 5th Cross, 4th Main, Saraswathipuram",
  locality: "Mysuru",
  postalCode: "570009",
  region: "Karnataka",
  country: "India",
  /** Display lines for the footer. */
  lines: [
    "Prashanth Plaza, 5th Cross, 4th Main,",
    "Saraswathipuram, Mysuru 570009",
    "Karnataka, India",
  ],
} as const;

/** Admark Digitals on Google Maps (the Google Business Profile). The only public office reference. */
export const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/Qu5BvjFNgxvP2iHA8";
/** Coordinates of the Google Maps listing, used in structured data and the contact map. */
export const GOOGLE_MAPS_GEO = { latitude: 12.3010738, longitude: 76.6325601 } as const;
/** Embedded map of the office pin. No API key; the coordinates are the Google listing. */
export const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${GOOGLE_MAPS_GEO.latitude},${GOOGLE_MAPS_GEO.longitude}&z=16&hl=en&output=embed`;
/** Turn-by-turn directions from the visitor's location to the office pin. */
export const GOOGLE_MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${GOOGLE_MAPS_GEO.latitude},${GOOGLE_MAPS_GEO.longitude}`;

/** Third-party listing that exists today. Add other directories only once they are verified. */
export const JUSTDIAL_URL =
  "https://www.justdial.com/Mysore/Admark-Digitals-Safe-Wheels-Saraswathipuram/0821PX821-X821-260908213855-K7A5_BZDET";

/** MSME registration (Government of India). This is not a CIN, LLPIN or GSTIN. */
export const UDYAM_NUMBER = "UDYAM-KR-22-0096859";
