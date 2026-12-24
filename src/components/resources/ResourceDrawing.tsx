import type { ReactNode } from "react";
import type { ContentType } from "./resources-content";

// Small line drawings for the cards on /resources, /tools, /ar and home section 5.
// Keyed by the item id in resources-content.ts. A new item without its own
// drawing falls back to the one for its type. They take the text colour.

// Pointing at the card plays a short movement once (DRAW_CSS in built-cards.ts).
// Each d- class is one kind of movement; without DRAW_CSS the drawing is still.
// The still picture is always the finished drawing.

/** A line that draws itself. One stroke per path, or the timing goes wrong. */
const Line = ({ d, at = 0 }: { d: string; at?: number }) => <path className="d-line" pathLength={1} d={d} style={{ animationDelay: `${at}s` }} />;
/** A bar that grows from its foot. */
const Bar = ({ d, at = 0 }: { d: string; at?: number }) => <path className="d-grow" d={d} style={{ animationDelay: `${at}s` }} />;

const RADAR = (
  <>
    <circle cx="30" cy="30" r="24" />
    <circle cx="30" cy="30" r="14" />
    <path className="d-spin" d="M30 30L47 13" />
    <circle className="d-pop" cx="38" cy="37" r="3" fill="currentColor" />
  </>
);
const PLAY = <path className="d-pop" d="M20 12l26 18-26 18z" fill="currentColor" />;
const CHECKLIST = (
  <>
    <Line d="M8 14l4 4 7-8" />
    <Line d="M8 30l4 4 7-8" at={0.25} />
    <Line d="M8 46l4 4 7-8" at={0.5} />
    <path d="M28 14h26M28 30h26M28 46h16" />
  </>
);

const DRAWINGS: Record<string, ReactNode> = {
  "radar-ksa-tourism": (
    <>
      <path d="M4 44h52" />
      <Bar d="M10 44V26l10-8 10 8v18" />
      <Bar d="M34 44V14h14v30M39 20h4M39 27h4M39 34h4" at={0.15} />
    </>
  ),
  "radar-ksa-retail": (
    <g className="d-swing">
      <path d="M12 20h36l-3 26H15zM22 20v-4a8 8 0 0 1 16 0v4" />
    </g>
  ),
  "tool-earned-media-radar": RADAR,
  "tool-founder-movers": (
    <>
      <Bar d="M8 48V32h10v16" />
      <Bar d="M25 48V20h10v28" at={0.12} />
      <Bar d="M42 48V8h10v40" at={0.24} />
    </>
  ),
  "radar-ksa-culture": (
    <g className="d-roll">
      <circle cx="30" cy="30" r="23" />
      <path d="M30 20l10 7-4 12H24l-4-12zM30 20V7M40 27l12-4M36 39l8 10M24 39l-8 10M20 27L8 23" />
    </g>
  ),
  "tool-pressiq": (
    <>
      <path d="M6 44a24 24 0 0 1 48 0" />
      <path className="d-needle" d="M30 44l12-17" />
      <circle cx="30" cy="44" r="3.5" fill="currentColor" />
    </>
  ),
  "calc-authority": (
    <>
      <path d="M12 6h36v48H12zM19 13h22v9H19z" />
      <path className="d-key" d="M20 31h4M28 31h4M36 31h4" />
      <path className="d-key" d="M20 38h4M28 38h4M36 38h4" style={{ animationDelay: "0.15s" }} />
      <path className="d-key" d="M20 45h4M28 45h4M36 45h4" style={{ animationDelay: "0.3s" }} />
    </>
  ),
  "tool-signaliq": (
    <>
      <Line d="M4 40l12-6 10 4 10-18 8 6 11-16" />
      <circle className="d-pop" cx="54" cy="10" r="4" fill="currentColor" style={{ animationDelay: "0.5s" }} />
    </>
  ),
  "tool-journocollabiq": (
    <>
      <circle cx="18" cy="20" r="7" />
      <path d="M6 46c0-9 5-14 12-14s12 5 12 14" />
      <Line d="M36 16h20" />
      <Line d="M36 26h20" at={0.2} />
      <Line d="M36 36h12" at={0.4} />
    </>
  ),
  "tool-coverageiq": CHECKLIST,
  "tool-collabiq": (
    <>
      <circle className="d-from-left" cx="22" cy="30" r="16" />
      <circle className="d-from-right" cx="38" cy="30" r="16" />
    </>
  ),
  "tool-assetiq": (
    <>
      <path d="M12 6h24l12 12v36H12zM36 6v12h12" />
      <Bar d="M20 44v-8" />
      <Bar d="M29 44V28" at={0.12} />
      <Bar d="M38 44v-12" at={0.24} />
    </>
  ),
  "tool-factcheckiq": (
    <>
      <circle cx="26" cy="26" r="18" />
      <path d="M39 39l15 15" />
      <Line d="M18 26l6 6 11-12" />
    </>
  ),
  "own-seeniq": (
    <>
      <path d="M6 10h48v32H28L16 53V42H6z" />
      <Line d="M15 21h30" />
      <Line d="M15 30h12" at={0.2} />
      <Line d="M34 30l4 4 8-9" at={0.4} />
    </>
  ),
  "own-showiq": (
    <>
      <path d="M6 12h48v36H6zM6 21h48M15 12l5 9M29 12l5 9M43 12l5 9" />
      <path className="d-pop" d="M26 28l11 6.500-11 6.500z" fill="currentColor" />
    </>
  ),
  "own-botreadiq": (
    <>
      <path d="M8 6h20l10 10v18H8zM28 6v10h10M15 20h12M15 27h16" />
      <path className="d-drop" d="M46 26v26M38 44l8 8 8-8" />
    </>
  ),
  "own-read-receipts": (
    <>
      <path d="M5 14h40v30H5zM5 15l20 17 20-17" />
      <Line d="M32 50l6 6 16-18" />
    </>
  ),
  "guide-bing": <path d="M42 26a16 16 0 1 1-32 0 16 16 0 0 1 32 0zM38 38l16 16M18 22h16M18 30h10" />,
  "tool-ai-visibility-checker": (
    <g className="d-blink">
      <path d="M3 30s10-17 27-17 27 17 27 17-10 17-27 17S3 30 3 30z" />
      <circle cx="30" cy="30" r="8" />
    </g>
  ),
};

export function ResourceDrawing({ id, type, size = 56 }: { id: string; type: ContentType; size?: number }) {
  // The Arabic card shows the word "radar" in Arabic instead of a drawing.
  if (id === "radar-ksa-arabic") {
    return (
      <span className="d-pulse" aria-hidden="true" lang="ar" dir="rtl" style={{ display: "inline-block", fontFamily: "'Amiri', 'Geeza Pro', 'Times New Roman', serif", fontWeight: 700, fontSize: 34, lineHeight: 1 }}>
        {"\u0631\u0627\u062f\u0627\u0631"}
      </span>
    );
  }
  const fallback = type === "radar" ? RADAR : type === "video" ? PLAY : CHECKLIST;
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth={2.5} style={{ flexShrink: 0 }}>
      {DRAWINGS[id] ?? fallback}
    </svg>
  );
}
