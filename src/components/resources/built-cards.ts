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
