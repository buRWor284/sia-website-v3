import type { ReactNode } from "react";

// Line drawings for the four offers on /work-with-me, keyed by the id in
// src/data/offers.ts. Same style and same d- movement classes as
// resources/ResourceDrawing.tsx: they move once when the card is pointed at
// (DRAW_CSS in resources/built-cards.ts) and stay still otherwise.

const Line = ({ d, at = 0 }: { d: string; at?: number }) => <path className="d-line" pathLength={1} d={d} style={{ animationDelay: `${at}s` }} />;
const Dot = ({ x, y, at = 0 }: { x: number; y: number; at?: number }) => <circle className="d-pop" cx={x} cy={y} r="5" fill="currentColor" style={{ animationDelay: `${at}s` }} />;

const DRAWINGS: Record<string, ReactNode> = {
  // Compass: someone to set the direction
  "fractional-cmo": (
    <>
      <circle cx="30" cy="30" r="24" />
      <path d="M30 6v5M30 49v5M6 30h5M49 30h5" />
      <path className="d-spin" d="M41 19l-7 15-15 7 7-15z" />
      <circle cx="30" cy="30" r="1.500" fill="currentColor" />
    </>
  ),
  // Microphone with sound coming out
  speaking: (
    <>
      <path d="M22 14a8 8 0 0 1 16 0v14a8 8 0 0 1-16 0zM15 27a15 15 0 0 0 30 0M30 42v11M21 53h18" />
      <Line d="M50 12c3 5 3 13 0 18" />
      <Line d="M10 12c-3 5-3 13 0 18" />
      <Line d="M55 7c5 8 5 20 0 28" at={0.25} />
      <Line d="M5 7c-5 8-5 20 0 28" at={0.25} />
    </>
  ),
  // Three people: the team
  "dmr-agency": (
    <>
      <g className="d-from-left"><circle cx="12" cy="24" r="5" /><path d="M3 46c0-8 4-12 9-12 2 0 4 .6 5.500 2" /></g>
      <g className="d-from-right"><circle cx="48" cy="24" r="5" /><path d="M57 46c0-8-4-12-9-12-2 0-4 .6-5.500 2" /></g>
      <g className="d-pulse" style={{ transformBox: "fill-box", transformOrigin: "center" }}><circle cx="30" cy="18" r="8" /><path d="M16 50c0-11 6-17 14-17s14 6 14 17z" /></g>
    </>
  ),
  // Four connected steps in a loop: the system
  "emos-hq": (
    <>
      <Line d="M17 12h26" />
      <Line d="M48 17v26" at={0.2} />
      <Line d="M43 48H17" at={0.4} />
      <Line d="M12 43V17" at={0.6} />
      <Dot x={12} y={12} />
      <Dot x={48} y={12} at={0.2} />
      <Dot x={48} y={48} at={0.4} />
      <Dot x={12} y={48} at={0.6} />
    </>
  ),
};

export function OfferDrawing({ id, size = 60 }: { id: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="2.500" aria-hidden="true" focusable="false" style={{ flexShrink: 0, overflow: "visible" }}>
      {DRAWINGS[id]}
    </svg>
  );
}
