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

// Reset optional fields on every event so GTM cannot reuse previous click details.
function interaction(event: string, fields: Record<string, string> = {}) {
  pushEvent({
    event,
    method: undefined,
    form_id: undefined,
    cta_label: undefined,
    cta_destination: undefined,
    contact_location: undefined,
    ...fields,
  });
}

// GA4 enhanced measurement owns form_start and form_submit. This event only
// indicates a validated WhatsApp handoff attempt, never message delivery.
export function pushContactHandoff() {
  interaction("contact_handoff", { method: "whatsapp", form_id: "contact" });
}

export function pushContactClick(method: "email" | "phone" | "whatsapp", location: string) {
  interaction("click_" + method, { method, contact_location: location });
}

export function pushCtaClick(label: string, destination: string): void {
  let target = "other";
  try {
    const url = new URL(destination, window.location.origin);
    if (url.origin === window.location.origin) target = url.pathname;
    else if (["http:", "https:"].includes(url.protocol)) target = url.hostname;
  } catch {
    // Ignore malformed destinations without interrupting the click.
  }
  interaction("cta_click", { cta_label: label.slice(0, 100), cta_destination: target });
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    __GTM_LOADED__?: boolean;
  }
}
