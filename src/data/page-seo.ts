import { PREVIEW_DESCRIPTION, PREVIEW_TITLE } from "@/data/preview-landing";

/** Main pages whose search title and description are editable in the CMS (Site settings). */
export const PAGE_SEO_PAGES = [
  { id: "home", label: "Homepage", path: "/" },
  { id: "services", label: "Services", path: "/services" },
  { id: "work", label: "Work", path: "/work" },
  { id: "products", label: "Products", path: "/products" },
  { id: "tools", label: "Free tools", path: "/tools" },
  { id: "research", label: "Research", path: "/research" },
  { id: "contact", label: "Contact", path: "/contact" },
  { id: "scan", label: "Founders", path: "/scan" },
] as const;

export type PageSeoId = (typeof PAGE_SEO_PAGES)[number]["id"];
export type PageSeo = { title: string; description: string };

/** Built-in titles and descriptions. A blank CMS field falls back to these. */
export const PAGE_SEO_DEFAULTS: Record<PageSeoId, PageSeo> = {
  home: { title: PREVIEW_TITLE, description: PREVIEW_DESCRIPTION },
  services: {
    title: "Business Technology in Mysuru | ERP, CRM, WhatsApp | Admark",
    description:
      "Business technology, automation, and intelligent systems — websites, mobile apps, ERP, CRM, WhatsApp automation, AI, and system integrations built around your business.",
  },
  work: {
    title: "Our Work · Case Studies | Admark Digitals",
    description:
      "Case studies, shipped software products and client websites by Admark Digitals, including Trust & Hope Radiology, REXU, Dronark Aerospace and Vivid Infrastructures.",
  },
  products: {
    title: "Products by Admark | REXU Fleet Management | Admark Digitals",
    description:
      "REXU, a fleet management software for logistics companies, cab operators and fleet owners, built and run by Admark Digitals.",
  },
  tools: {
    title: "Free Business Tools | Sticker Sheet Maker | Admark Digitals",
    description:
      "Free, browser-based tools for small businesses from Admark Digitals. Print address labels from Excel with the Sticker Sheet Maker — no login, no data stored.",
  },
  research: {
    title: "Research and Innovation | Admark Digitals",
    description:
      "Published IEEE Xplore and IJERT research papers by the Admark Digitals founders, plus R&D notes on transformer monitoring and source-grounded AI.",
  },
  contact: {
    title: "Contact Admark Digitals | Start a Project, Partnerships, Careers",
    description:
      "Contact Admark Digitals in Mysuru. Start a software or automation project, ask a general question, discuss a partnership, or enquire about careers.",
  },
  scan: {
    title: "Admark Digitals Founders | Meet the Founders",
    description:
      "Meet the four founders of Admark Digitals in Mysuru: Tejasvi Jois S, Harshith V. Mali Patil, Revanth Kumar S and Prajwal B. P.",
  },
};
