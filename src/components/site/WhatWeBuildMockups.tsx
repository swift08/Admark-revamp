import { ArrowUp, CheckCheck, Clock, Home, Lock, Phone, ShoppingBag, User } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Product mockups for the "What we build" section. HTML, CSS and SVG only.
 * Every figure is sample data (the frame says "Sample") and money is computed here,
 * so subtotals, GST and totals always add up.
 * These are illustrations: the section marks the stage role="img" with a description,
 * so the small UI text inside is not read out.
 */

/** Indian digit grouping: 124500 becomes ₹1,24,500. */
function inr(value: number) {
  const digits = Math.round(value).toString();
  if (digits.length <= 3) return `₹${digits}`;
  const head = digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `₹${head},${digits.slice(-3)}`;
}

/** Compact form for column totals: 145000 becomes ₹1.45L, 97000 becomes ₹97k. */
function inrShort(value: number) {
  return value >= 100000 ? `₹${+(value / 100000).toFixed(2)}L` : `₹${Math.round(value / 1000)}k`;
}

function MockFrame({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111113] text-white",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <i className="size-2.5 rounded-full bg-[#ff5f57]" />
          <i className="size-2.5 rounded-full bg-[#febc2e]" />
          <i className="size-2.5 rounded-full bg-[#28c840]" />
        </span>
        <span className="type-caption min-w-0 flex-1 truncate text-white/70">{title}</span>
        <span className="type-caption inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-white">
          <i className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
          Sample
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-3.5">{children}</div>
    </div>
  );
}

/* ----------------------------------------------------------------------------------------- */
/* ERP: KPI tiles, revenue bars with an orders line (both axes labelled), orders table.       */
/* ----------------------------------------------------------------------------------------- */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
/** Revenue per day in thousands of rupees, and orders per day. "Today" is the last bar (Sun). */
const REVENUE_K: readonly number[] = [38, 52, 45, 61, 74, 92, 58];
const ORDERS: readonly number[] = [11, 15, 13, 17, 21, 26, 16];

const WEEK_REVENUE = REVENUE_K.reduce((sum, k) => sum + k * 1000, 0);
const WEEK_ORDERS = ORDERS.reduce((sum, n) => sum + n, 0);

const KPI_TILES = [
  {
    label: "Orders today",
    value: String(ORDERS[ORDERS.length - 1]),
    note: "+12% vs last Sunday",
    tone: "up",
  },
  {
    label: "Revenue today",
    value: inr(REVENUE_K[REVENUE_K.length - 1] * 1000),
    note: "+8% vs last Sunday",
    tone: "up",
  },
  { label: "Open jobs", value: "6", note: "2 due today", tone: "flat" },
  { label: "Low stock", value: "3", note: "Reorder soon", tone: "warn" },
] as const;

const ORDER_ROWS = [
  { id: "#1048", customer: "Sri Ganesh Traders", amount: 12400, status: "Paid" },
  { id: "#1047", customer: "Kaveri Stores", amount: 8950, status: "Packed" },
  { id: "#1046", customer: "Mysuru Agro", amount: 21300, status: "Shipped" },
  { id: "#1045", customer: "Hebbal Pharma", amount: 5600, status: "Due" },
  { id: "#1044", customer: "Lakshmi Silks", amount: 14200, status: "Paid" },
  { id: "#1043", customer: "Royal Tours", amount: 7800, status: "Packed" },
] as const;

const STATUS_STYLE: Record<string, string> = {
  Paid: "bg-emerald-400/15 text-emerald-300",
  Packed: "bg-amber-400/15 text-amber-300",
  Shipped: "bg-sky-400/15 text-sky-300",
  Due: "bg-rose-400/20 text-rose-300",
};

function SalesChart() {
  const W = 360;
  const H = 175;
  const left = 40;
  const right = 34;
  const top = 12;
  const bottom = 28;
  const plotW = W - left - right;
  const plotH = H - top - bottom;
  const slot = plotW / DAYS.length;
  const baseline = top + plotH;
  const revY = (k: number) => baseline - (k / 100) * plotH;
  const ordY = (n: number) => baseline - (n / 32) * plotH;
  const cx = (i: number) => left + slot * i + slot / 2;
  const line = ORDERS.map(
    (n, i) => `${i === 0 ? "M" : "L"}${cx(i).toFixed(1)} ${ordY(n).toFixed(1)}`,
  ).join(" ");
  const peak = REVENUE_K.indexOf(Math.max(...REVENUE_K));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="presentation" aria-hidden>
      <defs>
        <linearGradient id="erp-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fb4a6e" />
          <stop offset="1" stopColor="#9f1239" />
        </linearGradient>
      </defs>
      {[0, 1, 2, 3, 4].map((tick) => {
        const y = baseline - (tick / 4) * plotH;
        return (
          <g key={tick}>
            <line
              x1={left}
              x2={W - right}
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.1)"
              strokeDasharray={tick === 0 ? undefined : "3 4"}
            />
            <text
              x={left - 6}
              y={y + 3.5}
              textAnchor="end"
              fontSize="10.5"
              fill="rgba(255,255,255,0.62)"
            >
              {tick === 0 ? "₹0" : `₹${tick * 25}k`}
            </text>
            <text x={W - right + 6} y={y + 3.5} fontSize="10.5" fill="rgba(255,255,255,0.62)">
              {tick * 8}
            </text>
          </g>
        );
      })}
      {REVENUE_K.map((k, i) => (
        <rect
          key={DAYS[i]}
          x={cx(i) - 14}
          y={revY(k)}
          width="28"
          height={baseline - revY(k)}
          rx="4"
          fill="url(#erp-bar)"
          opacity={i === peak ? 1 : 0.82}
        />
      ))}
      <path
        d={line}
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {ORDERS.map((n, i) => (
        <circle
          key={DAYS[i]}
          cx={cx(i)}
          cy={ordY(n)}
          r="3.2"
          fill="#111113"
          stroke="#ffffff"
          strokeWidth="1.8"
        />
      ))}
      <g transform={`translate(${cx(peak)} ${revY(REVENUE_K[peak]) - 6})`}>
        <rect x="-21" y="-17" width="42" height="16" rx="8" fill="#ffffff" />
        <text x="0" y="-5.5" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0a0a0a">
          ₹{REVENUE_K[peak]}k
        </text>
      </g>
      {DAYS.map((day, i) => (
        <text
          key={day}
          x={cx(i)}
          y={H - 8}
          textAnchor="middle"
          fontSize="10.5"
          fill="rgba(255,255,255,0.62)"
        >
          {day}
        </text>
      ))}
    </svg>
  );
}

export function ErpMock() {
  return (
    <MockFrame title="Dashboard / This week">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {KPI_TILES.map((tile) => (
          <div key={tile.label} className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5">
            <p className="type-caption text-white/70">{tile.label}</p>
            <p className="mt-1 font-display text-xl font-semibold tracking-tight tabular-nums">
              {tile.value}
            </p>
            <p
              className={cn(
                "mt-0.5 text-xs",
                tile.tone === "up" && "text-emerald-300",
                tile.tone === "warn" && "text-rose-300",
                tile.tone === "flat" && "text-white/60",
              )}
            >
              {tile.note}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid flex-1 gap-3 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium">Revenue and orders</p>
            <p className="flex items-center gap-3 text-xs text-white/65">
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2 rounded-sm bg-[#e11d48]" aria-hidden />
                Revenue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <i className="size-2 rounded-full border-2 border-white" aria-hidden />
                Orders
              </span>
            </p>
          </div>
          <div className="mt-2">
            <SalesChart />
          </div>
          <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
            {[
              ["Week revenue", inrShort(WEEK_REVENUE)],
              ["Orders", String(WEEK_ORDERS)],
              ["Avg order", inr(WEEK_REVENUE / WEEK_ORDERS)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-white/65">{label}</dt>
                <dd className="font-display text-base font-semibold tracking-tight tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-3">
          <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
            <p className="border-b border-white/10 px-3 py-2.5 text-sm font-medium">
              Recent orders
            </p>
            <table className="w-full text-left text-xs">
              <thead className="text-white/60">
                <tr>
                  <th className="px-3 py-2 font-normal">Order</th>
                  <th className="hidden px-1 py-2 font-normal sm:table-cell lg:hidden xl:table-cell">
                    Customer
                  </th>
                  <th className="px-1 py-2 text-right font-normal">Amount</th>
                  <th className="px-3 py-2 text-right font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {ORDER_ROWS.map((row) => (
                  <tr key={row.id} className="border-t border-white/10">
                    <td className="px-3 py-1.5 tabular-nums">{row.id}</td>
                    <td className="hidden max-w-[7rem] truncate px-1 py-1.5 text-white/80 sm:table-cell lg:hidden xl:table-cell">
                      {row.customer}
                    </td>
                    <td className="px-1 py-1.5 text-right tabular-nums">{inr(row.amount)}</td>
                    <td className="px-3 py-1.5 text-right">
                      <span className={cn("rounded-full px-2 py-0.5", STATUS_STYLE[row.status])}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ----------------------------------------------------------------------------------------- */
/* CRM: pipeline columns with lead cards.                                                     */
/* ----------------------------------------------------------------------------------------- */

type Lead = { name: string; deal: string; source: string; value: number; next: string };
type Stage = { name: string; dot: string; leads: Lead[] };

const PIPELINE: Stage[] = [
  {
    name: "New",
    dot: "bg-sky-400",
    leads: [
      {
        name: "Anita Rao",
        deal: "Clinic website",
        source: "Website",
        value: 45000,
        next: "Call today",
      },
      {
        name: "Kumar Traders",
        deal: "Billing software",
        source: "Referral",
        value: 30000,
        next: "Tomorrow",
      },
    ],
  },
  {
    name: "Contacted",
    dot: "bg-amber-400",
    leads: [
      {
        name: "Hebbal Pharma",
        deal: "Stock ERP",
        source: "Phone",
        value: 85000,
        next: "Today 4 pm",
      },
      {
        name: "Mysuru Events",
        deal: "CRM setup",
        source: "Instagram",
        value: 60000,
        next: "Thu 10 am",
      },
    ],
  },
  {
    name: "Quote sent",
    dot: "bg-violet-400",
    leads: [
      {
        name: "Lakshmi Silks",
        deal: "Order automation",
        source: "Referral",
        value: 40000,
        next: "Quote viewed",
      },
      {
        name: "Royal Tours",
        deal: "Booking app",
        source: "Website",
        value: 100000,
        next: "Follow up Mon",
      },
    ],
  },
  {
    name: "Won",
    dot: "bg-emerald-400",
    leads: [
      {
        name: "Greenleaf Foods",
        deal: "ERP rollout",
        source: "Referral",
        value: 75000,
        next: "Kick-off Mon",
      },
      { name: "Sunrise Dental", deal: "Website", source: "Website", value: 35000, next: "Live" },
    ],
  },
];

const AVATAR = [
  "bg-rose-500",
  "bg-indigo-500",
  "bg-teal-500",
  "bg-amber-500",
  "bg-fuchsia-500",
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export function CrmMock() {
  const open = PIPELINE.slice(0, 3).reduce(
    (sum, stage) => sum + stage.leads.reduce((s, lead) => s + lead.value, 0),
    0,
  );
  return (
    <MockFrame title="Pipeline / December">
      <div className="flex items-baseline justify-between">
        <p className="font-display text-lg font-semibold tracking-tight">Sales pipeline</p>
        <p className="type-caption text-white/70">
          Open deals <span className="font-semibold text-white tabular-nums">{inrShort(open)}</span>
        </p>
      </div>
      <div className="mt-3 flex flex-1 gap-2.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden @3xl:grid @3xl:grid-cols-4 @3xl:overflow-visible">
        {PIPELINE.map((stage, stageIndex) => {
          const total = stage.leads.reduce((sum, lead) => sum + lead.value, 0);
          return (
            <div
              key={stage.name}
              className="flex w-44 shrink-0 flex-col rounded-xl bg-white/[0.04] p-2 @3xl:w-auto @3xl:min-w-0"
            >
              <div className="flex items-center justify-between px-1.5 pt-1 pb-2">
                <p className="flex items-center gap-1.5 text-xs font-medium">
                  <i className={cn("size-2 rounded-full", stage.dot)} aria-hidden />
                  {stage.name}
                  <span className="text-white/60">{stage.leads.length}</span>
                </p>
                <p className="text-xs text-white/65 tabular-nums">{inrShort(total)}</p>
              </div>
              <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
                {stage.leads.map((lead, leadIndex) => (
                  <div
                    key={lead.name}
                    className="rounded-lg border border-white/10 bg-[#1a1a1d] p-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "hidden size-6 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white @2xl:grid",
                          AVATAR[(stageIndex + leadIndex) % AVATAR.length],
                        )}
                        aria-hidden
                      >
                        {initials(lead.name)}
                      </span>
                      <p className="min-w-0 truncate text-[13px] leading-tight font-medium">
                        {lead.name}
                      </p>
                    </div>
                    <p className="mt-1.5 truncate text-xs text-white/70">{lead.deal}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1 gap-y-1">
                      <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] whitespace-nowrap text-white/80">
                        {lead.source}
                      </span>
                      <span className="text-xs font-medium whitespace-nowrap tabular-nums">
                        {inr(lead.value)}
                      </span>
                    </div>
                    <p className="mt-2 flex items-center gap-1 text-[11px] text-white/65">
                      <Clock className="size-3" aria-hidden />
                      {lead.next}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </MockFrame>
  );
}

/* ----------------------------------------------------------------------------------------- */
/* Billing: a GST invoice with line items, plus month tiles.                                  */
/* ----------------------------------------------------------------------------------------- */

const INVOICE_ITEMS = [
  { item: "LED panel light, 40 W", qty: 12, rate: 1450 },
  { item: "Ceiling fan, 1200 mm", qty: 5, rate: 2800 },
  { item: "Switchgear set", qty: 3, rate: 4200 },
] as const;

export function BillingMock() {
  const subtotal = INVOICE_ITEMS.reduce((sum, line) => sum + line.qty * line.rate, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  return (
    <MockFrame title="Invoices / INV-2041">
      <div className="grid flex-1 gap-3 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,0.8fr)]">
        <div className="relative flex flex-col justify-between rounded-xl bg-white p-3 text-[#0a0a0a] shadow-[0_18px_40px_rgba(0,0,0,0.35)] sm:p-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
            <div>
              <p className="font-display text-base font-semibold tracking-tight">
                Sri Ganesh Traders
              </p>
              <p className="text-xs text-black/65">Hebbal, Mysuru · GSTIN 29ABCDE1234F1Z5</p>
            </div>
            <div className="sm:text-right">
              <p className="text-xs font-semibold tracking-wide text-[#e11d48]">TAX INVOICE</p>
              <p className="text-xs text-black/65">INV-2041 · 03 Dec 2026</p>
            </div>
          </div>
          <p className="mt-3 text-xs text-black/65">
            Bill to <span className="font-medium text-black">Kaveri Electricals</span>
          </p>

          <table className="mt-4 w-full text-left text-[13px]">
            <thead className="border-y border-black/10 text-xs text-black/60">
              <tr>
                <th className="py-2 font-normal">Item</th>
                <th className="py-2 text-right font-normal">Qty</th>
                <th className="py-2 text-right font-normal">Rate</th>
                <th className="py-2 text-right font-normal">Amount</th>
              </tr>
            </thead>
            <tbody>
              {INVOICE_ITEMS.map((line) => (
                <tr key={line.item} className="border-b border-black/10">
                  <td className="py-2 pr-2 sm:py-2.5">{line.item}</td>
                  <td className="px-1.5 py-2 text-right tabular-nums sm:py-2.5">{line.qty}</td>
                  <td className="py-2 text-right tabular-nums sm:py-2.5">{inr(line.rate)}</td>
                  <td className="py-2 pl-2 text-right font-medium tabular-nums sm:py-2.5">
                    {inr(line.qty * line.rate)}
                  </td>
                </tr>
              ))}
              <tr>
                <td colSpan={3} className="pt-2.5 text-right text-black/65">
                  Subtotal
                </td>
                <td className="pt-2.5 text-right tabular-nums">{inr(subtotal)}</td>
              </tr>
              <tr>
                <td colSpan={3} className="pt-1.5 text-right text-black/65">
                  GST @ 18% (CGST 9% + SGST 9%)
                </td>
                <td className="pt-1.5 text-right tabular-nums">{inr(gst)}</td>
              </tr>
              <tr>
                <td colSpan={3} className="pt-2 pr-2 text-right text-sm font-semibold">
                  Total
                </td>
                <td className="pt-2 text-right font-display text-lg font-semibold tabular-nums">
                  {inr(total)}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-black/10 pt-4">
            <div className="text-xs text-black/65">
              <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 font-medium text-emerald-800">
                <CheckCheck className="size-3.5" aria-hidden />
                Paid by UPI on 03 Dec
              </p>
            </div>
            <p className="border-t border-black/30 pt-1 text-xs text-black/65">
              Authorised signatory
            </p>
          </div>
        </div>

        <div className="hidden gap-2.5 sm:grid sm:grid-cols-3 lg:grid-cols-1 lg:grid-rows-3">
          {[
            {
              label: "Collected this month",
              value: inr(482000),
              note: "31 invoices",
              tone: "text-emerald-300",
            },
            {
              label: "Due",
              value: inr(68250),
              note: "5 reminders sent on WhatsApp",
              tone: "text-rose-300",
            },
            {
              label: "GST payable",
              value: inr(54200),
              note: "Ready for filing",
              tone: "text-white/65",
            },
          ].map((tile) => (
            <div
              key={tile.label}
              className="flex flex-col justify-center rounded-xl border border-white/10 bg-white/[0.05] p-3"
            >
              <p className="type-caption text-white/70">{tile.label}</p>
              <p className="mt-1 font-display text-xl font-semibold tracking-tight tabular-nums">
                {tile.value}
              </p>
              <p className={cn("mt-0.5 text-xs", tile.tone)}>{tile.note}</p>
            </div>
          ))}
        </div>
      </div>
    </MockFrame>
  );
}

/* ----------------------------------------------------------------------------------------- */
/* WhatsApp: an order confirmation flow.                                                      */
/* ----------------------------------------------------------------------------------------- */

type ChatLine = {
  from: "customer" | "business";
  text: string;
  time: string;
  buttons?: string[];
  ticks?: boolean;
};

const CHAT_LINES: ChatLine[] = [
  { from: "customer", text: "Hi, I'd like 2 packs of basmati rice (5 kg).", time: "10:42" },
  {
    from: "business",
    text: "Hello Anita! 2 × Basmati rice 5 kg = ₹1,280 incl. GST. Delivery tomorrow, 10 to 12. Confirm?",
    time: "10:42",
    buttons: ["Confirm order", "Change"],
  },
  { from: "customer", text: "Confirm order", time: "10:43", ticks: true },
  {
    from: "business",
    text: "Order #1048 confirmed. Pay ₹1,280 by UPI to lock your slot.",
    time: "10:43",
    buttons: ["Pay ₹1,280"],
  },
];

const ORDER_STEPS = [
  { label: "Order received", state: "done" },
  { label: "Confirmed on WhatsApp", state: "done" },
  { label: "Payment received", state: "done" },
  { label: "Packing", state: "now" },
  { label: "Out for delivery", state: "next" },
] as const;

export function WhatsAppMock() {
  return (
    <MockFrame title="Business inbox / Order #1048">
      <div className="grid flex-1 gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,0.8fr)]">
        <div className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b141a]">
          <div className="flex items-center gap-2.5 bg-[#202c33] px-3 py-2.5">
            <span
              className="grid size-8 place-items-center rounded-full bg-emerald-500 text-xs font-semibold text-[#0b141a]"
              aria-hidden
            >
              SG
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm leading-tight font-medium">Sri Ganesh Stores</p>
              <p className="text-[11px] leading-tight text-emerald-300">
                Business account · online
              </p>
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-2 p-3">
            {CHAT_LINES.map((line, index) => (
              <div
                key={index}
                className={cn(
                  "flex max-w-[86%] flex-col gap-1",
                  line.from === "customer" ? "ml-auto items-end" : "mr-auto items-start",
                )}
              >
                <p
                  className={cn(
                    "rounded-2xl px-3 py-2 text-[13px] leading-snug",
                    line.from === "customer"
                      ? "rounded-br-sm bg-[#005c4b]"
                      : "rounded-bl-sm bg-[#202c33]",
                  )}
                >
                  {line.text}
                  <span className="ml-2 inline-flex translate-y-0.5 items-center gap-0.5 text-[10px] text-white/60">
                    {line.time}
                    {line.ticks ? <CheckCheck className="size-3 text-sky-300" aria-hidden /> : null}
                  </span>
                </p>
                {line.buttons ? (
                  <span className="flex flex-wrap gap-1.5">
                    {line.buttons.map((label) => (
                      <span
                        key={label}
                        className="rounded-full bg-[#202c33] px-3 py-1.5 text-xs font-medium text-emerald-300"
                      >
                        {label}
                      </span>
                    ))}
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 bg-[#202c33] px-3 py-2.5" aria-hidden>
            <span className="flex-1 rounded-full bg-[#2a3942] px-3 py-1.5 text-xs text-white/65">
              Type a message
            </span>
            <span className="grid size-7 place-items-center rounded-full bg-emerald-500 text-[#0b141a]">
              <ArrowUp className="size-4" />
            </span>
          </div>
        </div>

        <div className="hidden gap-3 lg:grid lg:grid-rows-[auto_1fr]">
          <ol className="grid content-start gap-0 rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <li className="type-caption pb-2 text-white/70">Order #1048 · ₹1,280</li>
            {ORDER_STEPS.map((step, index) => (
              <li key={step.label} className="relative flex items-start gap-2.5 pb-4 last:pb-0">
                {index < ORDER_STEPS.length - 1 ? (
                  <span
                    className={cn(
                      "absolute top-5 left-[0.55rem] h-[calc(100%-1rem)] w-px",
                      step.state === "done" ? "bg-emerald-400/60" : "bg-white/15",
                    )}
                    aria-hidden
                  />
                ) : null}
                <span
                  className={cn(
                    "mt-0.5 grid size-[1.15rem] shrink-0 place-items-center rounded-full border text-[10px]",
                    step.state === "done" && "border-emerald-400 bg-emerald-400 text-[#0b141a]",
                    step.state === "now" && "border-white bg-white/15",
                    step.state === "next" && "border-white/25",
                  )}
                  aria-hidden
                >
                  {step.state === "done" ? "✓" : null}
                </span>
                <span
                  className={cn(
                    "text-xs leading-snug",
                    step.state === "next" ? "text-white/60" : "text-white",
                  )}
                >
                  {step.label}
                </span>
              </li>
            ))}
          </ol>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
            <p className="type-caption text-white/70">Delivery slot</p>
            <p className="mt-1 text-sm font-medium">Tomorrow, 10 to 12</p>
            <p className="mt-2 type-caption text-white/70">Paid by UPI</p>
            <p className="mt-1 text-sm font-medium tabular-nums">{inr(1280)}</p>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ----------------------------------------------------------------------------------------- */
/* Websites and apps: a browser frame with a phone frame in front of it.                      */
/* ----------------------------------------------------------------------------------------- */

export function SitesMock() {
  return (
    <MockFrame title="Website and app / Sample project">
      <div className="relative flex flex-1 flex-col">
        {/* Browser */}
        <div className="flex flex-1 flex-col overflow-hidden rounded-xl border border-white/10 bg-white text-[#0a0a0a] lg:w-[calc(100%-10.5rem)]">
          <div className="flex items-center gap-2 border-b border-black/10 bg-[#f1f2f5] px-3 py-2">
            <span className="flex gap-1" aria-hidden>
              <i className="size-2 rounded-full bg-black/20" />
              <i className="size-2 rounded-full bg-black/20" />
              <i className="size-2 rounded-full bg-black/20" />
            </span>
            <span className="mx-auto flex min-w-0 max-w-[18rem] flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] text-black/65">
              <Lock className="size-3" aria-hidden />
              <span className="truncate">sriganeshstores.in</span>
            </span>
          </div>
          <div className="flex flex-1 flex-col px-4 pt-3 pb-24 sm:px-5 sm:pb-24 lg:pb-4">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-display text-sm font-semibold tracking-tight whitespace-nowrap">
                Sri Ganesh Stores
              </span>
              <span className="hidden gap-4 text-black/65 @2xl:flex">
                <span>Shop</span>
                <span>Offers</span>
                <span>Contact</span>
              </span>
              <span className="rounded-full bg-[#0a0a0a] px-2.5 py-1 whitespace-nowrap text-white">
                <span className="sm:hidden">WhatsApp</span>
                <span className="hidden sm:inline">Order on WhatsApp</span>
              </span>
            </div>
            <div className="mt-4 rounded-xl bg-gradient-to-br from-[#e11d48] via-[#be123c] to-[#4c0519] p-4 text-white sm:p-5">
              <p className="font-display text-xl leading-tight font-semibold tracking-tight sm:text-2xl">
                Fresh groceries,
                <br />
                delivered in Mysuru.
              </p>
              <p className="mt-1.5 max-w-[17rem] text-xs text-white/85">
                Order before 6 pm for next-morning delivery.
              </p>
              <span className="mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#0a0a0a]">
                Shop now
              </span>
            </div>
            <div className="mt-4 flex items-center justify-between text-xs">
              <span className="font-medium">Popular this week</span>
              <span className="text-black/60">View all</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {[
                ["Basmati rice, 5 kg", inr(640), "from-amber-200 to-amber-400"],
                ["Toor dal, 1 kg", inr(165), "from-yellow-200 to-orange-300"],
                ["Filter coffee, 500 g", inr(320), "from-stone-300 to-stone-500"],
              ].map(([name, price, swatch]) => (
                <div key={name} className="rounded-lg border border-black/10 p-1.5">
                  <div
                    className={cn("h-10 rounded-md bg-gradient-to-br sm:h-12", swatch)}
                    aria-hidden
                  />
                  <p className="mt-1.5 truncate text-[11px] font-medium">{name}</p>
                  <p className="text-[11px] text-black/60 tabular-nums">{price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Phone */}
        <div className="relative z-10 -mt-20 ml-auto mr-2 w-[10.5rem] rounded-[1.9rem] border-[5px] border-[#2a2a2e] bg-[#0a0a0a] p-1.5 shadow-[0_24px_50px_rgba(0,0,0,0.55)] sm:w-[11.5rem] lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:mr-0">
          <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-white/20" aria-hidden />
          <div className="overflow-hidden rounded-[1.3rem] bg-white text-[#0a0a0a]">
            <div className="bg-[#e11d48] px-3 pt-2.5 pb-3 text-white">
              <p className="text-[10px] text-white/85">Hello, Anita</p>
              <p className="font-display text-sm font-semibold tracking-tight">My orders</p>
            </div>
            <div className="grid gap-1.5 p-2">
              <div className="rounded-lg border border-black/10 p-2">
                <p className="text-[11px] font-medium">Order #1048</p>
                <p className="text-[10px] text-black/60">2 items · ₹1,280</p>
                <div className="mt-1.5 h-1 rounded-full bg-black/10">
                  <div className="h-full w-3/5 rounded-full bg-[#e11d48]" />
                </div>
                <p className="mt-1 text-[10px] font-medium text-[#be123c]">Packing</p>
              </div>
              <div className="rounded-lg border border-black/10 p-2">
                <p className="text-[11px] font-medium">Order #1041</p>
                <p className="text-[10px] text-black/60">5 items · ₹2,940</p>
                <p className="mt-1 text-[10px] font-medium text-emerald-700">Delivered</p>
              </div>
            </div>
            <div className="mt-1 flex items-center justify-around border-t border-black/10 py-2 text-[9px] text-black/60">
              <span className="flex flex-col items-center gap-0.5">
                <Home className="size-3.5" aria-hidden />
                Home
              </span>
              <span className="flex flex-col items-center gap-0.5 font-medium text-[#be123c]">
                <ShoppingBag className="size-3.5" aria-hidden />
                Orders
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <Phone className="size-3.5" aria-hidden />
                Help
              </span>
              <span className="flex flex-col items-center gap-0.5">
                <User className="size-3.5" aria-hidden />
                Me
              </span>
            </div>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}
