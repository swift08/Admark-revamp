import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Heading, Section } from "@/components/system";
import { useMotionAllowed } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark" | "red";

type Face =
  | { kind: "list"; tone: Tone; kicker: string; title: string; rows: Array<[string, string]> }
  | {
      kind: "stat";
      tone: Tone;
      kicker: string;
      title: string;
      value: string;
      unit: string;
      note: string;
      fill: number;
    }
  | { kind: "bars"; tone: Tone; kicker: string; title: string; bars: number[] }
  | { kind: "chat"; tone: Tone; kicker: string; title: string; incoming: string; outgoing: string }
  | { kind: "steps"; tone: Tone; kicker: string; title: string; steps: string[]; current: number }
  | { kind: "toggles"; tone: Tone; kicker: string; title: string; items: Array<[string, boolean]> };

/** Screens Admark ships. The wall is ours; the roll matches the reference. */
const FACES: Face[] = [
  {
    kind: "list",
    tone: "light",
    kicker: "Radiology desk",
    title: "Report queue",
    rows: [
      ["Morning batch", "Ready"],
      ["Afternoon", "Review"],
      ["Night list", "Queued"],
    ],
  },
  {
    kind: "bars",
    tone: "dark",
    kicker: "Daily orders",
    title: "Dispatch",
    bars: [46, 62, 54, 78, 70, 96],
  },
  {
    kind: "steps",
    tone: "light",
    kicker: "Month end",
    title: "Close the books",
    steps: ["Collect", "Check", "File"],
    current: 1,
  },
  {
    kind: "list",
    tone: "red",
    kicker: "Sales desk",
    title: "This week",
    rows: [
      ["Quotes out", "12"],
      ["Site visits", "9"],
      ["Calls back", "7"],
    ],
  },
  {
    kind: "stat",
    tone: "light",
    kicker: "Billing book",
    title: "Collected",
    value: "9",
    unit: "/ 12",
    note: "3 still due",
    fill: 75,
  },
  {
    kind: "toggles",
    tone: "dark",
    kicker: "Connected",
    title: "Live sources",
    items: [
      ["Tally", true],
      ["WhatsApp", true],
      ["Sheets", false],
    ],
  },
  {
    kind: "chat",
    tone: "light",
    kicker: "Booking inbox",
    title: "WhatsApp",
    incoming: "Table for 4, Friday",
    outgoing: "Confirmed. 8 pm.",
  },
  {
    kind: "list",
    tone: "dark",
    kicker: "Fleet yard",
    title: "Today's runs",
    rows: [
      ["MG Road pickup", "On road"],
      ["Hebbal drop", "Assigned"],
      ["Paper file", "Closed"],
    ],
  },
  {
    kind: "bars",
    tone: "light",
    kicker: "Stock room",
    title: "Running low",
    bars: [22, 38, 30, 58, 44, 18],
  },
  {
    kind: "steps",
    tone: "red",
    kicker: "Invoice",
    title: "Approval",
    steps: ["Received", "Checked", "Paid"],
    current: 0,
  },
  {
    kind: "stat",
    tone: "dark",
    kicker: "Event desk",
    title: "Open enquiries",
    value: "14",
    unit: "waiting",
    note: "3 sent today",
    fill: 60,
  },
  {
    kind: "toggles",
    tone: "light",
    kicker: "Website",
    title: "New enquiries",
    items: [
      ["Contact form", true],
      ["Missed call", true],
      ["Walk-in", false],
    ],
  },
];

const PER_COLUMN = 3;

function columnsOf(faces: Face[]) {
  const columns: Face[][] = [];
  for (let index = 0; index < faces.length; index += PER_COLUMN) {
    columns.push(faces.slice(index, index + PER_COLUMN));
  }
  return columns;
}

const smooth = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

export function TeamWall() {
  const motionAllowed = useMotionAllowed();

  return (
    <Section id="systems" label="Systems for each team" tone="light" cta={false}>
      <div className="text-center">
        <Heading
          size="h1"
          as="h2"
          text="Software for every desk in your business"
          accent="your business"
          className="mx-auto max-w-3xl max-sm:text-[1.875rem]"
        />
      </div>

      {motionAllowed ? <Roll /> : <StaticGrid />}
    </Section>
  );
}

/** Reduced motion: every screen once, in a responsive grid. No transforms, no animation. */
function StaticGrid() {
  return (
    <ul className="-mx-[var(--ds-pad-x)] mt-5 flex gap-3 overflow-x-auto px-[var(--ds-pad-x)] pb-1 [scrollbar-width:none] sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden">
      {FACES.map((face) => (
        <li key={face.title} className="w-[75%] shrink-0 sm:w-auto">
          <FaceCard face={face} />
        </li>
      ))}
    </ul>
  );
}

function Roll() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const columns = columnsOf(FACES);
  // One copy is about 1000px. Three copies keep the loop full on a 2560px screen.
  const loop = Array.from({ length: 6 }, () => columns).flat();
  // Plays only when nothing asks it to stop: the pointer, the keyboard, or scrolling away.
  const running = !hovering && !focused && inView;

  // Off-screen: pause the animation and stop the per-frame work.
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Bend the columns into the concave roll. The frame loop runs only while the roll is moving.
  useEffect(() => {
    const viewport = viewportRef.current;
    const track = viewport?.querySelector<HTMLElement>(".roll-track");
    if (!viewport || !track) return;
    const cols = [...viewport.querySelectorAll<HTMLElement>(".roll-col")];
    if (cols.length === 0) return;

    let frame = 0;
    let width = viewport.clientWidth;
    let colWidth = cols[0].offsetWidth;
    let stride = cols[1] ? cols[1].offsetLeft - cols[0].offsetLeft : colWidth;

    const apply = () => {
      const shift = new DOMMatrix(getComputedStyle(track).transform).m41;
      const half = width / 2;
      viewport.style.perspective = `${Math.max(1100, width * 0.95)}px`;
      cols.forEach((col, index) => {
        const x = shift + index * stride + colWidth / 2;
        // Share of the card still inside the viewport. A card cut to a sliver shows only a few
        // letters ("esk", "aiting"), so its opacity follows that share and the sliver fades out.
        const visible = Math.max(
          0,
          Math.min(
            1,
            (Math.min(x + colWidth / 2, width) - Math.max(x - colWidth / 2, 0)) / colWidth,
          ),
        );
        // Cards fade in and out at the edges, so on a phone two or three are always on screen.
        const opacity = smooth(0.3, 0.85, visible);
        col.style.opacity = opacity.toFixed(3);
        if (opacity === 0) return;
        const turn = Math.max(-1.15, Math.min(1.15, (x - half) / half));
        // Concave: the middle sinks back, and each side card turns so its outer edge comes forward.
        const sink = (1 - Math.abs(turn)) * 72;
        col.style.transform = `rotateY(${-turn * 28}deg) translateZ(${-sink}px)`;
        col.style.zIndex = String(20 + Math.round(Math.abs(turn) * 40));
      });
    };

    const tick = () => {
      apply();
      frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      width = viewport.clientWidth;
      colWidth = cols[0].offsetWidth;
      stride = cols[1] ? cols[1].offsetLeft - cols[0].offsetLeft : colWidth;
      apply();
    });
    resize.observe(viewport);

    apply();
    if (running) frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [running]);

  return (
    <div
      ref={viewportRef}
      role="group"
      aria-label="Example screens from the systems we build"
      tabIndex={0}
      className={cn(
        "roll-viewport -mx-[var(--ds-pad-x)] focus-visible:outline-2 focus-visible:-outline-offset-2",
        !running && "is-paused",
      )}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovering(true);
      }}
      onPointerLeave={() => setHovering(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="roll-tilt">
        <div className="roll-track">
          {loop.map((column, index) => (
            <div key={index} className="roll-col" aria-hidden={index >= columns.length}>
              {column.map((face) => (
                <FaceCard key={face.title} face={face} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FaceCard({ face }: { face: Face }) {
  return (
    <article className={cn("roll-card", `is-${face.tone}`)}>
      <p className="roll-kicker">{face.kicker}</p>
      <p className="roll-title">{face.title}</p>
      {face.kind === "list" ? <ListRows rows={face.rows} /> : null}
      {face.kind === "stat" ? <StatFace face={face} /> : null}
      {face.kind === "bars" ? <Bars values={face.bars} /> : null}
      {face.kind === "chat" ? <ChatFace incoming={face.incoming} outgoing={face.outgoing} /> : null}
      {face.kind === "steps" ? <Steps steps={face.steps} current={face.current} /> : null}
      {face.kind === "toggles" ? <Toggles items={face.items} /> : null}
    </article>
  );
}

function ListRows({ rows }: { rows: Array<[string, string]> }) {
  return (
    <ul className="mt-2 space-y-1">
      {rows.map(([name, state]) => (
        <li key={name} className="flex items-center justify-between gap-2 text-sm leading-tight">
          <span className="min-w-0 truncate">{name}</span>
          <span className="roll-muted shrink-0">{state}</span>
        </li>
      ))}
    </ul>
  );
}

function StatFace({ face }: { face: Extract<Face, { kind: "stat" }> }) {
  return (
    <div className="mt-2">
      <p className="font-display text-[1.65rem] leading-none tracking-[-0.04em]">
        {face.value}
        <span className="ml-1 text-sm font-normal opacity-70">{face.unit}</span>
      </p>
      <div className="roll-trackbar mt-2" aria-hidden>
        <span style={{ width: `${face.fill}%` }} />
      </div>
      <p className="roll-muted mt-1.5 text-sm">{face.note}</p>
    </div>
  );
}

function Bars({ values }: { values: number[] }) {
  return (
    <div className="mt-auto flex h-12 items-end gap-1" aria-hidden>
      {values.map((value, index) => (
        <span
          key={index}
          className={cn(
            "roll-bar min-w-0 flex-1 rounded-sm",
            index === values.length - 1 && "is-hot",
          )}
          style={{ height: `${value}%` } as CSSProperties}
        />
      ))}
    </div>
  );
}

function ChatFace({ incoming, outgoing }: { incoming: string; outgoing: string }) {
  return (
    <div className="mt-2 space-y-1 text-sm leading-snug">
      <p className="roll-bubble w-fit max-w-[92%] rounded-2xl rounded-bl-sm px-2 py-1">
        {incoming}
      </p>
      <p className="roll-bubble is-out ml-auto w-fit max-w-[92%] rounded-2xl rounded-br-sm px-2 py-1">
        {outgoing}
      </p>
    </div>
  );
}

function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="mt-3 flex items-center gap-1">
      {steps.map((step, index) => (
        <li key={step} className="min-w-0 flex-1">
          <span
            className={cn("roll-step mb-1 block h-1 rounded-full", index <= current && "is-on")}
          />
          <span className="block truncate text-sm">{step}</span>
        </li>
      ))}
    </ol>
  );
}

function Toggles({ items }: { items: Array<[string, boolean]> }) {
  return (
    <ul className="mt-2 space-y-1">
      {items.map(([name, on]) => (
        <li key={name} className="flex items-center justify-between text-sm">
          <span>{name}</span>
          <span className={cn("roll-switch", on && "is-on")} aria-hidden />
        </li>
      ))}
    </ul>
  );
}
