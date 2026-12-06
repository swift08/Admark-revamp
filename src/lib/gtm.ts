export const GTM_ID = (import.meta.env.VITE_GTM_ID as string | undefined)?.trim();

export function isGtmConfigured(): boolean {
  return Boolean(GTM_ID && /^GTM-[A-Z0-9]+$/i.test(GTM_ID));
}

/**
 * Tags load only on the real domain, so visits to vercel.app deployments and localhost stay out of
 * GA4 and Meta. Adding ?gtm_debug to any URL (GTM Tag Assistant does this) loads them anyway.
 */
const ANALYTICS_HOST = /(^|\.)admarkdigitals\.com$/;

/**
 * GTM bootstrap, guarded so it only loads once per page. The dataLayer and the gtm.start time are
 * set at once, so events pushed early are queued, but gtm.js itself (and the Meta Pixel and GA4 it
 * pulls in) is fetched only after the page has loaded and the browser is idle. Loading it during
 * page load cost about two seconds of blocked main thread on phones.
 */
export function getGtmBootstrapScript(id: string): string {
  return `window.dataLayer=window.dataLayer||[];if(!window.__GTM_LOADED__&&(${ANALYTICS_HOST}.test(location.hostname)||location.search.indexOf('gtm_debug')>-1)){window.__GTM_LOADED__=true;window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var l=function(){var j=document.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id=${id}';document.head.appendChild(j);};var q=function(){if('requestIdleCallback' in window){requestIdleCallback(l,{timeout:3000});}else{setTimeout(l,1500);}};if(document.readyState==='complete'){q();}else{window.addEventListener('load',q,{once:true});}}`;
}

function pushEvent(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export type GtmPageViewPayload = {
  event: "page_view";
  page_path: string;
  page_title: string;
  page_location: string;
};

export function pushGtmPageView(payload: GtmPageViewPayload): void {
  pushEvent(payload);
}

export type LeadMethod = "form" | "phone" | "whatsapp";

/** Fired from a user action (never on page load). For forms, call only after validation passes. */
export function pushGenerateLead(method: LeadMethod): void {
  pushEvent({ event: "generate_lead", method });
  if (method === "phone") pushEvent({ event: "click_phone" });
  if (method === "whatsapp") pushEvent({ event: "click_whatsapp" });
}

/** Fired once when a visitor begins interacting with the enquiry form. */
export function pushFormStart(formId: string): void {
  pushEvent({ event: "form_start", form_id: formId });
}

/** Fired when a form is submitted (a user action, never on page load). `fields` carries extra context. */
export function pushFormSubmit(
  formId: string,
  fields: Record<string, string | undefined> = {},
): void {
  pushEvent({ event: "form_submit", form_id: formId, ...fields });
}

/** Fired when a visitor clicks a mailto: email link. */
export function pushClickEmail(email?: string): void {
  pushEvent({ event: "click_email", ...(email ? { email } : {}) });
}

/** Fired when a visitor clicks a tel: phone link. */
export function pushClickPhone(phone?: string): void {
  pushEvent({ event: "click_phone", ...(phone ? { phone } : {}) });
}

/** Fired when a visitor clicks a WhatsApp CTA link. */
export function pushClickWhatsapp(location?: string): void {
  pushEvent({ event: "click_whatsapp", ...(location ? { location } : {}) });
}

/** Fired when a visitor clicks an important CTA button. */
export function pushCtaClick(label: string, destination?: string): void {
  pushEvent({
    event: "cta_click",
    cta_label: label,
    ...(destination ? { cta_destination: destination } : {}),
  });
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __GTM_LOADED__?: boolean;
  }
}
