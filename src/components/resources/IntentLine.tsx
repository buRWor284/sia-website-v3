"use client";

/**
 * "I want to ..." line at the top of /resources. The ending changes every few
 * seconds and each ending links to one resource.
 *
 * It must never get in the way of a click or a reader:
 *  - it stops while the pointer or keyboard focus is on it, and for good once
 *    it is tapped or paused;
 *  - it does not start for visitors who ask for reduced motion (Next still works);
 *  - every link is in the server HTML, so crawlers and AI tools can read them all.
 */

import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { GROT, INK, PAPER, SERIF, YEL } from "@/lib/tokens";

// 5 seconds: short text needs 5 to 7 seconds to be read and clicked (Baymard).
const CHANGE_EVERY_MS = 5000;

const INTENTS: { text: string; name: string; href: string }[] = [
  { text: "find a story before the press does", name: "SignalIQ", href: "/tools/signaliq" },
  { text: "score my pitch", name: "PressIQ", href: "/tools/pressiq" },
  { text: "see what the Saudi press covers", name: "KSA Culture Radar", href: "/ksa-culture-radar" },
  { text: "rank on Bing and show up in Copilot", name: "Bing guide", href: "/infographics/bing-seo" },
  { text: "build my personal brand", name: "Personal Branding 101", href: "/resources/personal-branding" },
  { text: "watch how it works", name: "EMOS tool videos", href: "https://www.youtube.com/playlist?list=PLG2yuHGf_ZNY" },
];

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const m = window.matchMedia(REDUCED);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

const BTN: React.CSSProperties = {
  minWidth: 44, minHeight: 44, padding: "0 12px", border: `1px solid ${PAPER}`, background: "transparent", color: PAPER,
  fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer",
};

/** `top` is the page title, shown in the same black band above the line. */
export function IntentLine({ top }: { top?: ReactNode }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED).matches, () => false);
  const running = !paused && !held && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % INTENTS.length), CHANGE_EVERY_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const next = useCallback(() => {
    setPaused(true);
    setActive((i) => (i + 1) % INTENTS.length);
  }, []);

  return (
    <section className="px-page il" style={{ background: INK, borderBottom: `4px solid ${YEL}`, padding: "30px 56px 34px" }}>
      <style>{`
        .il-row { display: flex; align-items: center; gap: 12px 24px; }
        .il-line { flex: 1; min-width: 0; display: grid; }
        .il-item { grid-area: 1 / 1; align-self: center; visibility: hidden; color: ${PAPER}; text-decoration: none; }
        .il-item.on { visibility: visible; animation: il-in .35s ease-out; }
        .il-want { color: ${YEL}; }
        .il-item:hover .il-want { background: ${YEL}; color: ${INK}; }
        .il-item:focus-visible, .il button:focus-visible { outline: 2px solid ${YEL}; outline-offset: 3px; }
        .il-go { display: block; margin-top: 10px; }
        .il-btns { display: flex; gap: 8px; flex-shrink: 0; }
        @keyframes il-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @media (prefers-reduced-motion: reduce) { .il-item.on { animation: none; } }
        .il-top { display: flex; align-items: baseline; flex-wrap: wrap; gap: 10px 16px; margin-bottom: 22px; padding-bottom: 16px; border-bottom: 1px solid rgba(241,235,222,.28); }
        .il-top h1 { margin: 0; font-size: 22px; }
        .il-count { align-self: center; margin-left: auto; }
        @media (max-width: 720px) {
          .il { padding-top: 20px !important; padding-bottom: 22px !important; }
          .il-top { gap: 8px 12px; margin-bottom: 16px; padding-bottom: 14px; }
          .il-top h1 { flex-basis: 100%; font-size: 20px; }
          .il-top p { display: none; }
          .il-count { order: -1; margin-left: 0; }
          .il-row { flex-direction: column; align-items: flex-start; }
          .il-item { align-self: start; }
        }
      `}</style>
      {top}
      <p style={{ margin: "0 0 12px", fontFamily: GROT, fontWeight: 800, fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: YEL }}>What do you need today?</p>
      <div className="il-row" role="group" aria-label="What do you need today?">
        <div
          className="il-line"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          onTouchStart={() => setPaused(true)}
        >
          {INTENTS.map((it, i) => {
            const ext = it.href.startsWith("http");
            return (
              <a
                key={it.href}
                href={it.href}
                target={ext ? "_blank" : undefined}
                rel={ext ? "noopener noreferrer" : undefined}
                className={"il-item" + (i === active ? " on" : "")}
                style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(28px, 3.9vw, 52px)", lineHeight: 1.15, letterSpacing: "-0.02em" }}
              >
                <span style={{ fontWeight: 400, fontStyle: "italic" }}>I want to </span>
                <span className="il-want">{it.text}</span>
                <span className="il-go" style={{ fontFamily: GROT, fontWeight: 800, fontSize: 12, lineHeight: 1.4, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                  {it.name} {ext ? "↗" : "→"}
                </span>
              </a>
            );
          })}
        </div>
        <div className="il-btns">
          {reduced ? null : (
            <button type="button" style={BTN} onClick={() => setPaused((p) => !p)}>
              {paused ? "Play" : "Pause"}
            </button>
          )}
          <button type="button" style={BTN} onClick={next} aria-label="Show the next suggestion">
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
