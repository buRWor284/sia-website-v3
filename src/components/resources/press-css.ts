import { GROT, INK, INK55, INK70, PAPER, PAPER2, SERIF, YEL } from "@/lib/tokens";

// Styles for the press front page. Keep this in a plain file, never in a
// "use client" one: a server component (PressArchive on /about) that imports a
// string from a client file gets a placeholder, and the section loses its design.

export const PRESS_CSS = `
.pf{ background:${PAPER}; color:${INK}; padding:70px 56px; border-top:1px solid ${INK}; }
.pf a{ color:inherit; text-decoration:none; }
.pf-caps{ font-family:${GROT}; font-weight:800; font-size:11px; letter-spacing:.14em; text-transform:uppercase; line-height:1.4; }
.pf-chip{ display:inline-block; background:${YEL}; color:${INK}; padding:5px 9px; }
.pf-head{ display:flex; justify-content:space-between; align-items:flex-end; gap:20px 32px; flex-wrap:wrap; border-bottom:4px solid ${INK}; padding-bottom:20px; margin-bottom:20px; }
.pf-h2{ font-family:${SERIF}; font-weight:700; font-size:clamp(38px,5.4vw,78px); line-height:1; letter-spacing:-.03em; margin:14px 0 0; }
.pf-h2 span{ background:${YEL}; padding:0 .1em; }
.pf .pf-all{ background:${INK}; color:${PAPER}; padding:13px 20px; }
.pf-grid{ display:grid; grid-template-columns:minmax(0,1.35fr) minmax(0,1fr); border:1px solid ${INK}; }
.pf-lead{ display:flex; flex-direction:column; justify-content:space-between; gap:34px; padding:40px 40px 32px; background:${PAPER2}; border-right:1px solid ${INK}; }
.pf-photo{ display:block; width:min(86%,640px); height:auto; margin:0 auto; background:${PAPER}; border:1px solid ${INK}; padding:10px; box-shadow:10px 10px 0 ${INK}; transform:rotate(-2deg); transition:transform .25s ease; }
.pf-lead:hover .pf-photo{ transform:rotate(0deg); }
.pf-lead h3{ font-family:${SERIF}; font-weight:700; font-size:clamp(26px,2.9vw,42px); line-height:1.04; letter-spacing:-.025em; margin:14px 0 12px; }
.pf-note{ font-family:${SERIF}; font-size:16px; line-height:1.5; color:${INK70}; margin:0 0 14px; max-width:58ch; }
.pf-side{ display:flex; flex-direction:column; }
.pf .pf-quote{ flex:1; display:flex; flex-direction:column; justify-content:space-between; align-items:flex-start; gap:24px; background:${INK}; color:${PAPER}; padding:32px; }
.pf-quote blockquote{ font-family:${SERIF}; font-style:italic; font-size:clamp(21px,2vw,29px); line-height:1.26; letter-spacing:-.01em; margin:0; }
.pf-story{ display:block; padding:20px 32px 21px; border-top:1px solid ${INK}; }
.pf-story h3{ font-family:${SERIF}; font-weight:700; font-size:21px; line-height:1.16; letter-spacing:-.015em; margin:5px 0 0; }
.pf-story .pf-caps{ display:flex; justify-content:space-between; align-items:center; min-height:32px; gap:16px; color:${INK70}; }
.pf-story .pf-caps b{ display:inline-flex; align-items:center; gap:7px; font-weight:800; color:${INK}; text-align:right; }
.pf-story .pf-caps img{ display:block; height:auto; }
.pf-story:hover{ background:${YEL}; }
.pf-lead:hover h3, .pf-quote:hover blockquote{ text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:4px; }
.pf-logos{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); border:1px solid ${INK}; border-top:0; }
.pf-logos li + li{ border-left:1px solid ${INK}; }
.pf-logos li:nth-child(6n+1){ border-left:0; }
.pf-logos li:nth-child(n+7){ border-top:1px solid ${INK}; }
.pf-logo{ height:100%; box-sizing:border-box; display:flex; flex-direction:column; align-items:center; justify-content:space-between; gap:14px; padding:22px 14px 16px; }
.pf-logo > span:first-child{ width:100%; height:56px; display:flex; align-items:center; justify-content:center; }
.pf-logo i{ font-style:normal; }
.pf-word{ font-family:${GROT}; font-weight:800; font-size:21px; line-height:1.08; letter-spacing:-.02em; text-align:center; max-width:160px; }
.pf-logo img{ display:block; width:100%; height:auto; }
.pf-logo .pf-caps{ font-size:10px; color:${INK55}; white-space:nowrap; }
.pf-mark{ position:relative; display:block; }
.pf-mark img + img{ position:absolute; inset:0; opacity:0; }
.pf-mark img{ transition:opacity .25s ease; }
.pf-logo:hover .pf-mark.two img:first-child, a.pf-logo:focus-visible .pf-mark.two img:first-child{ opacity:0; }
.pf-logo:hover .pf-mark img + img, a.pf-logo:focus-visible .pf-mark img + img{ opacity:1; }
.pf a.pf-logo:hover{ background:${PAPER2}; }
.pf-logo:hover .pf-caps{ color:${INK}; }
@media (prefers-reduced-motion:no-preference){
  .pf-run .pf-mark{ animation:pfLift 1.5s ease both; animation-delay:calc(var(--i) * .16s); }
  .pf-run .pf-mark.two img:first-child{ animation:pfInk 1.5s ease; animation-delay:calc(var(--i) * .16s); }
  .pf-run .pf-mark img + img{ animation:pfColor 1.5s ease; animation-delay:calc(var(--i) * .16s); }
}
@keyframes pfLift{ 0%,60%,100%{ transform:none; } 25%{ transform:translateY(-5px); } }
@keyframes pfInk{ 0%,100%{ opacity:1; } 20%,70%{ opacity:0; } }
@keyframes pfColor{ 0%,100%{ opacity:0; } 20%,70%{ opacity:1; } }
.pf a:focus-visible{ outline:3px solid ${YEL}; outline-offset:-3px; box-shadow:inset 0 0 0 5px ${INK}; }
@media (max-width:1000px){
  .pf-grid{ grid-template-columns:minmax(0,1fr); }
  .pf-lead{ border-right:0; border-bottom:1px solid ${INK}; }
  .pf-logo .pf-caps{ letter-spacing:.08em; }
  .pf-logo .pf-caps i{ display:none; }
  .pf-logos{ grid-template-columns:repeat(3,minmax(0,1fr)); }
  .pf-logos li:nth-child(n+4){ border-top:1px solid ${INK}; }
  .pf-logos li:nth-child(3n+1){ border-left:0; }
}
@media (max-width:640px){
  .pf{ padding:52px 20px; }
  .pf-lead{ padding:28px 20px 24px; gap:28px; }
  .pf-photo{ width:94%; padding:6px; box-shadow:6px 6px 0 ${INK}; }
  .pf .pf-quote{ padding:26px 20px; }
  .pf-story{ padding:18px 20px; }
  .pf-logos{ grid-template-columns:repeat(2,minmax(0,1fr)); }
  .pf-logos li:nth-child(n+3){ border-top:1px solid ${INK}; }
  .pf-logos li:nth-child(even){ border-left:1px solid ${INK}; }
  .pf-logos li:nth-child(odd){ border-left:0; }
  .pf-logo{ padding:18px 10px 14px; }
}
@media (prefers-reduced-motion:reduce){ .pf-photo, .pf-mark img{ transition:none; } }
`;
