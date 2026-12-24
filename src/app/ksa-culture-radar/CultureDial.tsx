"use client";

/**
 * The sweeping dial at the top of /ksa-culture-radar.
 * Side = which language leads (English left, Arabic right). Distance from the
 * centre = how big the lead is. Dot size = articles in both languages.
 * Every position is calculated from content.ts. The sweep is decoration: it
 * can be paused, and it does not run for visitors who ask for reduced motion.
 */

import { useState } from "react";
import { SIGNALS, WINDOW, fmt, times, type CultureSignal } from "./content";

const R = 200;
const CX = 320;
const CY = 226;
const EDGE = 12; // a 12x lead sits on the rim
const SWEEP_S = 12;
const RINGS = [2, 5, 10];

/** Degrees from the horizontal, chosen so that no two labels collide. */
const TILT: Record<string, number> = {
  "saudi-national-day": -50,
  "saudi-cinema": -28,
  "riyadh-season": 0,
  "saudi-pro-league": 34,
  "saudi-football": 62,
  "saudi-grand-prix": -24,
  "esports-world-cup": 22,
};

const radius = (lead: number) => (Math.log(lead) / Math.log(EDGE)) * R;

interface Dot {
  s: CultureSignal;
  ar: number;
  arabic: boolean;
  lead: string;
  x: number;
  y: number;
  r: number;
  delay: number;
}

const round = (n: number) => Math.round(n * 10) / 10;

const TOPICS = SIGNALS.filter((s) => !s.thin);
const LEFT_OUT = SIGNALS.length - TOPICS.length;
const MOST = Math.max(...TOPICS.map((s) => s.press.en + (s.press.ar ?? 0)));
const DOTS: Dot[] = TOPICS.map((s) => {
  const en = s.press.en;
  const ar = s.press.ar ?? 0;
  const arabic = ar > en;
  const tilt = ((TILT[s.id] ?? 0) * Math.PI) / 180;
  const d = radius(Math.max(en, ar) / Math.min(en, ar));
  const dx = Math.cos(tilt) * d * (arabic ? 1 : -1);
  const dy = Math.sin(tilt) * d;
  // Clockwise from 12 o'clock, so each dot lights up as the sweep reaches it.
  const turn = ((Math.atan2(dx, -dy) * 180) / Math.PI + 360) % 360;
  return {
    s, ar, arabic,
    lead: times(en, ar),
    x: round(CX + dx),
    y: round(CY + dy),
    r: round(5 + 12 * Math.sqrt((en + ar) / MOST)),
    delay: round((turn / 360) * SWEEP_S),
  };
});

/** One thin slice of the fading tail, `i` steps behind the sweep line. */
const SLICES = 14;
const SLICE_DEG = 5;
function slice(i: number): string {
  const p = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${round(CX + R * Math.sin(a))},${round(CY - R * Math.cos(a))}`;
  };
  return `${CX},${CY} ${p(-(i + 1) * SLICE_DEG)} ${p(-i * SLICE_DEG)}`;
}

export function CultureDial() {
  const [id, setId] = useState("saudi-grand-prix");
  const [paused, setPaused] = useState(false);
  const sel = DOTS.find((d) => d.s.id === id) ?? DOTS[0];

  return (
    <div className={"dsg-dial" + (paused ? " paused" : "")}>
      <div className="dsg-dial-left">
        {/* The buttons below do the same job for keyboards and screen readers. */}
        <svg viewBox="0 0 640 452" aria-hidden="true">
          <circle cx={CX} cy={CY} r={R} className="dsg-dial-rim" />
          {RINGS.map((n) => (
            <circle key={n} cx={CX} cy={CY} r={round(radius(n))} className="dsg-dial-ring" />
          ))}
          <line x1={CX} x2={CX} y1={CY - R} y2={CY + R} className="dsg-dial-axis" />
          <g className="dsg-dial-sweep" style={{ transformOrigin: `${CX}px ${CY}px` }}>
            {Array.from({ length: SLICES }, (_, i) => (
              <polygon key={i} points={slice(i)} fill="var(--color-yellow)" opacity={round((0.34 * (SLICES - i)) / SLICES * 10) / 10} />
            ))}
            <line x1={CX} y1={CY} x2={CX} y2={CY - R} stroke="var(--color-yellow)" strokeWidth={2.5} />
          </g>
          {RINGS.map((n) => (
            <text key={n} x={CX - 7} y={round(CY + radius(n)) - 5} className="dsg-dial-ringlabel" textAnchor="end">
              {n}x
            </text>
          ))}
          <text x={CX - R + 8} y={20} className="dsg-dial-side" textAnchor="middle">English leads</text>
          <text x={CX + R - 8} y={20} className="dsg-dial-side" textAnchor="middle">Arabic leads</text>
          <circle cx={CX} cy={CY} r={3.5} fill="var(--color-ink)" />
          {DOTS.map((d) => (
            <g key={d.s.id} className="dsg-dial-dot" onClick={() => setId(d.s.id)}>
              <circle cx={d.x} cy={d.y} r={24} fill="transparent" />
              <circle cx={d.x} cy={d.y} r={d.r} className="dsg-dial-ping" style={{ transformOrigin: `${d.x}px ${d.y}px`, animationDelay: `${d.delay}s` }} />
              {d.s.id === sel.s.id ? <circle cx={d.x} cy={d.y} r={d.r + 5} className="dsg-dial-sel" /> : null}
              <circle cx={d.x} cy={d.y} r={d.r} fill={d.arabic ? "var(--color-ink)" : "var(--color-yellow)"} stroke="var(--color-ink)" strokeWidth={1.5} />
              <text x={d.x + d.r + 9} y={d.y + 4.5} className={"dsg-dial-name" + (d.s.id === sel.s.id ? " on" : "")}>{d.s.name}</text>
            </g>
          ))}
        </svg>
        <div className="dsg-dial-picks" role="group" aria-label="Pick a topic">
          {DOTS.map((d) => (
            <button key={d.s.id} type="button" aria-pressed={d.s.id === sel.s.id} onClick={() => setId(d.s.id)}>
              <i className={"dsg-sw " + (d.arabic ? "ar" : "en")} /> {d.s.name}
            </button>
          ))}
        </div>
        <p className="dsg-dial-how">
          Left: English has more articles. Right: Arabic has more. Further out means a bigger lead, and a bigger dot means
          more articles. {LEFT_OUT} of the {SIGNALS.length} topics have too few articles to place here.
          <button type="button" className="dsg-dial-pause" onClick={() => setPaused((p) => !p)}>
            {paused ? "Start the sweep" : "Pause the sweep"}
          </button>
        </p>
      </div>
      <div className="dsg-dial-file" aria-live="polite">
        <div className="dsg-scaps">Topic file · {WINDOW.label}</div>
        <div className="dsg-dial-title">{sel.s.name}</div>
        <div className="dsg-card-ar" lang="ar">{sel.s.ar}</div>
        <div className="dsg-dial-lead">
          {sel.lead}x <span>{sel.arabic ? "more in Arabic" : "more in English"}</span>
        </div>
        <div className="dsg-split-legend">
          <span><i className="dsg-sw en" /> {fmt(sel.s.press.en)} English</span>
          <span><i className="dsg-sw ar" /> {fmt(sel.ar)} Arabic</span>
        </div>
        <p className="dsg-dial-brands"><span className="dsg-scaps">For brands</span>{sel.s.forBrands}</p>
        {sel.s.note ? <p className="dsg-card-note"><b>Read with care.</b> {sel.s.note}</p> : null}
      </div>
    </div>
  );
}
