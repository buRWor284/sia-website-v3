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
