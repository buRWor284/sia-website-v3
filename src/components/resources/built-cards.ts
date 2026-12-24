import { GROT, INK, INK15, PAPER, PAPER2, YEL } from "@/lib/tokens";

// Card look shared by /resources, /tools and the Arabic home page (/ar), so the
// three stay the same. Strip colour = type: black radar, yellow free tool,
// dashed outline for paid or not open yet.
export const BUILT_CSS = `
  .bc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 290px), 1fr)); gap: 16px; padding: 20px 0 16px; }
  .bc { display: flex; flex-direction: column; min-width: 0; border: 1px solid ${INK}; background: ${PAPER2}; color: ${INK}; text-decoration: none; }
  .bc-strip { display: flex; align-items: center; justify-content: space-between; gap: 16px; height: 92px; padding: 0 20px; border-bottom: 1px solid ${INK}; font-family: ${GROT}; font-weight: 800; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
  .bc-body { display: flex; flex-direction: column; flex: 1; padding: 20px 20px 16px; }
  .bc-cta { margin-top: 14px; padding-top: 12px; border-top: 1px solid ${INK15}; font-family: ${GROT}; font-weight: 800; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; }
  .bc--radar .bc-strip { background: ${INK}; color: ${YEL}; }
  .bc--tool .bc-strip { background: ${YEL}; }
  .bc--soon { border-style: dashed; background: transparent; }
  .bc--soon .bc-strip { border-bottom-style: dashed; }
  .bc--video .bc-strip { background: ${INK}; color: ${PAPER}; }
  .bc:hover .bc-cta { text-decoration: underline; text-underline-offset: 4px; }
  .bc:focus-visible { outline: 3px solid ${INK}; outline-offset: 3px; }
  @media (min-width: 700px) {
    .bc--video { grid-column: 1 / -1; flex-direction: row; }
    .bc--video .bc-strip { height: auto; min-height: 92px; width: 220px; flex-shrink: 0; border-bottom: 0; }
    .bc--video .bc-body { flex-direction: row; align-items: center; justify-content: space-between; gap: 24px; padding: 16px 24px; }
    .bc--video .bc-cta { margin: 0; padding: 0; border: 0; flex-shrink: 0; }
  }
`;

// Phones, /resources only (add "bc-grid--compact" to the grid): the drawing
// moves to a narrow tile on the left and the button line goes, because the
// whole card is the link. The strip label stays for screen readers.
export const COMPACT_CSS = `
  @media (max-width: 699px) {
    .bc-grid--compact { gap: 10px; }
    .bc-grid--compact .bc { display: grid; grid-template-columns: 76px minmax(0, 1fr); }
    .bc-grid--compact .bc-strip { position: relative; height: auto; padding: 0; justify-content: center; border-bottom: 0; border-right: 1px solid ${INK}; }
    .bc-grid--compact .bc--soon .bc-strip { border-right-style: dashed; }
    .bc-grid--compact .bc-strip svg { width: 42px; height: 42px; }
    .bc-grid--compact .bc-strip [lang="ar"] { font-size: 24px !important; }
    .bc-grid--compact .bc-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .bc-grid--compact .bc-body { padding: 12px 14px; }
    .bc-grid--compact .bc-body h3 { font-size: 18px !important; }
    .bc-grid--compact .bc-body p { margin-top: 4px !important; font-size: 15px !important; line-height: 1.4 !important; }
    .bc-grid--compact .bc-cta { display: none; }
  }
`;

// The drawings on the cards move once when a card is pointed at or reached with
// the keyboard, then stop. Nothing moves by itself, and nothing moves for
// visitors who ask for reduced motion. Every movement is under 2 seconds.
export const DRAW_CSS = `
  .d-grow { transform-box: fill-box; transform-origin: 50% 100%; }
  .d-pop { transform-box: fill-box; transform-origin: center; }
  .d-spin, .d-roll, .d-blink { transform-box: view-box; transform-origin: 30px 30px; }
  .d-swing { transform-box: view-box; transform-origin: 30px 8px; }
  .d-needle { transform-box: view-box; transform-origin: 30px 44px; }
  @media (prefers-reduced-motion: no-preference) {
    .bc:is(:hover, :focus-visible) .d-line { animation: d-line .7s ease-out backwards; }
    .bc:is(:hover, :focus-visible) .d-grow { animation: d-grow .6s ease-out backwards; }
    .bc:is(:hover, :focus-visible) .d-pop { animation: d-pop .6s ease-out backwards; }
    .bc:is(:hover, :focus-visible) .d-pulse { animation: d-pulse .7s ease-in-out; }
    .bc:is(:hover, :focus-visible) .d-spin { animation: d-spin 1.6s ease-in-out; }
    .bc:is(:hover, :focus-visible) .d-roll { animation: d-spin 1.4s ease-in-out; }
    .bc:is(:hover, :focus-visible) .d-needle { animation: d-needle 1.1s ease-in-out; }
    .bc:is(:hover, :focus-visible) .d-swing { animation: d-swing .9s ease-in-out; }
    .bc:is(:hover, :focus-visible) .d-key { animation: d-key .5s ease-out backwards; }
    .bc:is(:hover, :focus-visible) .d-from-left { animation: d-from-left .8s ease-out; }
    .bc:is(:hover, :focus-visible) .d-from-right { animation: d-from-right .8s ease-out; }
    .bc:is(:hover, :focus-visible) .d-drop { animation: d-drop .8s ease-in-out; }
    .bc:is(:hover, :focus-visible) .d-blink { animation: d-blink .7s ease-in-out; }
  }
  @keyframes d-line { from { stroke-dasharray: 1; stroke-dashoffset: 1; } to { stroke-dasharray: 1; stroke-dashoffset: 0; } }
  @keyframes d-grow { from { transform: scaleY(0); } }
  @keyframes d-pop { 0% { transform: scale(0); } 65% { transform: scale(1.25); } }
  @keyframes d-pulse { 45% { transform: scale(1.14); } }
  @keyframes d-spin { to { transform: rotate(360deg); } }
  @keyframes d-needle { 0% { transform: rotate(-70deg); } 60% { transform: rotate(14deg); } 80% { transform: rotate(-5deg); } }
  @keyframes d-swing { 20% { transform: rotate(9deg); } 45% { transform: rotate(-7deg); } 70% { transform: rotate(4deg); } }
  @keyframes d-key { from { opacity: 0; } }
  @keyframes d-from-left { 0% { transform: translateX(-4px); } 60% { transform: translateX(3px); } }
  @keyframes d-from-right { 0% { transform: translateX(4px); } 60% { transform: translateX(-3px); } }
  @keyframes d-drop { 0% { transform: translateY(-10px); } 60% { transform: translateY(3px); } }
  @keyframes d-blink { 40% { transform: scaleY(.1); } }
`;
