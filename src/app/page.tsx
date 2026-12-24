'use client';
import { ResourceDrawing } from "@/components/resources/ResourceDrawing";
import { useEffect } from 'react';
import { Subscriptions, CTATicker, Colophon } from '@/components/bureau';
import { Reveal } from '@/components/motion/Reveal';
import { ScrollButtons } from '@/components/ScrollButtons';
import { RESOURCE_COUNT } from '@/components/resources/resources-content';

/**
 * Homepage v4 Cream edition (SIA-homepage-v3 design)
 * Embedded directly from design_handoff_homepage/Homepage v4 Cream.html
 *
 * To roll back: copy page.tsx.bak → page.tsx
 */

const css = `
  /* ── TOKENS ─────────────────────────────────────────────── */
  :root {
    --Y:    #f5c518;
    --Y2:   #ffd83a;
    --INK:  #0e0d0a;
    --I70:  rgba(14,13,10,.72);
    --I45:  rgba(14,13,10,.45);
    --I15:  rgba(14,13,10,.15);
    --RED:  #2e90c3;
    --RED-AA: #1f6f99; /* same blue, darkened for 11px text on cream: 5.3:1 (was 3.4:1) */
    --sans: 'Archivo', 'Helvetica Neue', Arial, sans-serif;
    --BG:  #FAFAFA;
    --BG2: #F0F0EE;
    --mono: 'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace;
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { font-size: 16px; scroll-behavior: smooth; }
  body { background: var(--BG); font-family: var(--sans); color: var(--INK); line-height: 1; }
  a { text-decoration: none; color: inherit; }

  /* ── SECTION INDEX ──────────────────────────────────────── */
  .sec-idx {
    display: flex; align-items: center; gap: 14px; margin-bottom: 36px;
  }
  .sec-idx__n {
    font-family: var(--mono); font-size: 11px; font-weight: 600;
    letter-spacing: .12em; color: var(--RED-AA); flex-shrink: 0;
  }
  .sec-idx__rule { flex: 1; height: 2px; background: var(--INK); }
  .sec-idx__label {
    font-family: var(--mono); font-size: 11px; font-weight: 600;
    letter-spacing: .18em; text-transform: uppercase; color: var(--I70); flex-shrink: 0;
  }
  .sec-idx--dark .sec-idx__rule { background: rgba(245,197,24,.25); }
  .sec-idx--dark .sec-idx__n { color: var(--RED); }
  .sec-idx--dark .sec-idx__label { color: rgba(245,197,24,.7); }


  /* ── HERO ───────────────────────────────────────────────── */
  .hero { background: var(--BG); padding: 20px 56px 0; }

  @keyframes ticker-scroll {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  .ticker {
    border-top: 2px solid var(--INK); border-bottom: 2px solid var(--INK);
    padding: 11px 0; margin-bottom: 28px;
    font-family: var(--mono); font-size: 11.5px; color: var(--INK);
    font-weight: 500; letter-spacing: .04em;
    overflow: hidden; white-space: nowrap; position: relative;
  }
  .ticker-track {
    display: inline-flex; align-items: center; gap: 28px;
    animation: ticker-scroll 28s linear infinite;
    will-change: transform;
  }
  .ticker:hover .ticker-track { animation-play-state: paused; }
  .ticker__dot { color: var(--RED); }
  .ticker__sep { color: var(--I15); }
  .ticker__bold { font-weight: 700; }

  /* ── CTA TICKER (secondary, below testimonials) ─────────── */
  .ticker--cta {
    background: var(--INK); color: var(--BG);
    border-top: 3px solid var(--INK); border-bottom: 3px solid var(--INK);
    margin-top: 64px; margin-bottom: 64px;
    font-size: 14px; padding: 16px 0; letter-spacing: .05em;
  }
  .ticker--cta .ticker__sep { color: rgba(255,255,255,0.25); }
  .ticker--cta .ticker__dot { color: var(--RED); }
  .ticker--cta .ticker__bold { font-weight: 800; }
  .ticker--cta a {
    color: var(--BG); text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.35);
    transition: border-color .2s, color .2s;
  }
  .ticker--cta a:hover { border-color: var(--RED); color: var(--RED); }

  .hero-grid {
    display: grid; grid-template-columns: 1.3fr 1fr;
    gap: 64px; align-items: center;
  }
  .hero-kicker {
    font-family: var(--mono); font-size: 12px; letter-spacing: .18em;
    color: var(--INK); margin-bottom: 22px; font-weight: 600;
  }
  .hero-h1 {
    font-family: var(--sans); font-weight: 900; font-size: 58px;
    line-height: .92; letter-spacing: -.04em; color: var(--INK);
    text-transform: uppercase;
  }
  .hero-h1 .strike {
    text-decoration: line-through;
    text-decoration-color: var(--Y);
    text-decoration-thickness: 4px;
  }
  .hero-h1 .earn {
    background: var(--Y);
    color: var(--INK);
    padding: 0 6px 4px;
    display: inline-block;
  }
  .hero-right {
    display: flex; flex-direction: column; justify-content: center;
  }
  .hero-sub {
    font-family: var(--sans); font-size: 18px; font-weight: 500;
    color: var(--INK); line-height: 1.45;
  }
  .hero-sub strong { font-weight: 900; font-style: italic; }
  .hero-ctas { display: flex; flex-direction: column; gap: 10px; margin-top: 24px; }

  .btn-primary {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 20px 28px; background: var(--INK); color: var(--Y);
    font-family: var(--sans); font-weight: 800; font-size: 14px;
    letter-spacing: .08em; text-transform: uppercase;
    border: 2px solid var(--INK); transition: background .15s;
  }
  .btn-primary:hover { background: var(--RED); border-color: var(--RED); }
  .btn-outline {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 20px 28px; background: transparent; color: var(--INK);
    font-family: var(--sans); font-weight: 800; font-size: 14px;
    letter-spacing: .08em; text-transform: uppercase;
    border: 2px solid var(--INK); transition: background .15s;
  }
  .btn-outline:hover { background: rgba(14,13,10,.07); }
  .mono-arrow { font-family: var(--mono); }


  /* speaking photo */
  .speaking-photo {
    margin-top: 24px; margin-bottom: 24px; border: 2px solid rgba(245,197,24,.35);
    overflow: hidden;
  }
  .speaking-photo img {
    width: 100%; height: 180px; object-fit: cover; object-position: left center; display: block;
  }
  .speaking-photo__caption {
    font-family: var(--mono); font-size: 10px; letter-spacing: .1em;
    color: rgba(245,197,24,.8); text-transform: uppercase;
    padding: 8px 10px; border-top: 1px solid rgba(245,197,24,.2);
  }

  /* ── STATS STRIP ────────────────────────────────────────── */
  .stats-strip {
    margin-top: 32px;
    display: grid; grid-template-columns: repeat(4, 1fr);
    border-top: 2px solid var(--INK); border-bottom: 2px solid var(--INK);
  }
  .stat {
    padding: 24px 28px;
    border-right: 2px solid var(--INK);
  }
  .stat:last-child { border-right: none; }
  .stat__num {
    font-family: var(--sans); font-weight: 900; font-size: 56px; color: var(--INK);
    line-height: 1; letter-spacing: -.04em;
    display: flex; align-items: baseline; gap: 4px;
  }
  .stat__mo {
    font-size: 26px; font-weight: 700; letter-spacing: -.01em; color: var(--I70);
  }
  .stat__label {
    font-family: var(--sans); font-weight: 800; font-size: 15px;
    color: var(--INK); margin-top: 10px; letter-spacing: -.01em;
    text-transform: uppercase;
  }
  .stat__sub {
    font-family: var(--mono); font-size: 11px; color: var(--I70);
    margin-top: 8px; line-height: 1.5; letter-spacing: .04em;
  }

  /* ── PRESS ──────────────────────────────────────────────── */
  .press { background: var(--INK); padding: 44px 56px; }
  .press__inner { display: flex; align-items: center; gap: 56px; }
  .press__tag {
    font-family: var(--mono); font-size: 11px; color: var(--Y);
    letter-spacing: .18em; flex-shrink: 0; font-weight: 600; white-space: nowrap;
  }
  .press__logos {
    flex: 1; display: flex; justify-content: space-between;
    align-items: center; gap: 32px; flex-wrap: wrap;
  }

  /* ── SERVICES ───────────────────────────────────────────── */
  .services { background: var(--BG); padding: 100px 56px 0; }
  .section-h2 {
    font-family: 'Newsreader', Georgia, serif; font-weight: 700; font-size: 88px;
    color: var(--INK); line-height: .92; letter-spacing: -.03em; margin: 0 0 60px;
  }
  .services-grid {
    display: grid; grid-template-columns: repeat(3, 1fr);
    border: 2px solid var(--INK);
  }
  .service-card {
    border-right: 2px solid var(--INK);
    display: flex; flex-direction: column; min-height: 380px; background: var(--BG);
  }
  .service-card:last-child { border-right: none; }
  .service-card__head {
    display: flex; align-items: center; justify-content: space-between; gap: 16px;
    padding: 18px 32px; background: var(--INK);
  }
  .service-card__num {
    font-family: var(--sans); font-weight: 900; font-size: 52px;
    color: var(--Y); line-height: 1; letter-spacing: -.04em;
  }
  .service-card__way {
    font-family: var(--mono); font-size: 11px; font-weight: 700;
    letter-spacing: .14em; text-transform: uppercase;
    background: var(--Y); color: var(--INK); padding: 6px 12px;
    display: inline-block; margin-bottom: 20px;
  }
  /* Brand tiles. min-height beats the phone-wide img height:auto rule. */
  .service-card__mark {
    display: flex; align-items: center; justify-content: center;
    width: 56px; height: 56px; min-height: 56px; flex-shrink: 0;
    background: var(--Y); color: var(--INK);
    font-family: var(--sans); font-weight: 900; font-size: 20px; letter-spacing: -.02em;
  }
  .service-card__main { padding: 30px 32px 32px; flex: 1; }
  .service-card__title {
    font-family: var(--sans); font-weight: 900; font-size: 32px;
    color: var(--INK); line-height: 1.02; letter-spacing: -.02em; margin: 0;
  }
  .service-card__body {
    font-family: var(--sans); font-size: 16px; color: var(--I70);
    line-height: 1.55; margin-top: 18px;
  }
  .service-card__cta {
    display: flex; justify-content: space-between; align-items: center;
    padding: 20px 32px; background: var(--Y); color: var(--INK);
    border-top: 2px solid var(--INK);
    font-family: var(--sans); font-weight: 800; font-size: 14px;
    letter-spacing: .08em; text-transform: uppercase;
    transition: background .15s, color .15s;
  }
  .service-card__cta:hover { background: var(--INK); color: var(--Y); }

  /* ── CASE STUDIES ───────────────────────────────────────── */
  .casework { background: var(--INK); padding: 100px 56px; }
  .casework .section-h2 { color: var(--Y); margin-bottom: 56px; }
  .casework .section-h2 em { font-style: italic; }
  .cases-grid {
    display: grid; grid-template-columns: repeat(2, 1fr);
    border: 2px solid rgba(245,197,24,.25);
  }
  .case-card {
    padding: 40px 32px;
    border-right: 2px solid rgba(245,197,24,.25);
    display: flex; flex-direction: column;
  }
  .case-card:last-child { border-right: none; }
  .case-card__tag {
    display: inline-block; padding: 5px 10px;
    background: var(--RED); color: #fff;
    font-family: var(--mono); font-size: 10px; font-weight: 700;
    letter-spacing: .14em; text-transform: uppercase;
    align-self: flex-start;
  }
  .case-card__top {
    display: flex; align-items: flex-start; justify-content: space-between;
    gap: 16px; margin-bottom: 28px; min-height: 60px;
  }
  .case-card__logo {
    display: block; height: 60px; width: 60px; flex-shrink: 0;
    object-fit: contain;
  }
  .case-card__logo--wide { width: 175px; }
  .case-card__metric {
    font-family: var(--sans); font-weight: 900; font-size: 80px;
    color: var(--Y); line-height: 1; letter-spacing: -.04em;
    display: flex; align-items: baseline; gap: 4px;
  }
  .case-card__metric-mo {
    font-size: 28px; font-weight: 700; color: rgba(245,197,24,.55);
  }
  .case-card__client {
    font-family: var(--mono); font-size: 11px; color: rgba(250,250,250,.5);
    letter-spacing: .12em; margin-top: 12px; text-transform: uppercase;
  }
  .case-card__result {
    font-family: var(--sans); font-weight: 800; font-size: 21px;
    color: #FAFAFA; line-height: 1.12; letter-spacing: -.01em;
    margin-top: 18px;
  }
  .case-card__body {
    font-family: var(--sans); font-size: 15px; color: rgba(250,250,250,.62);
    line-height: 1.55; margin-top: 14px; flex: 1;
  }
  .case-card__link {
    display: inline-flex; align-items: center; gap: 6px;
    margin-top: 28px; font-family: var(--mono); font-size: 11px;
    font-weight: 700; color: var(--RED); letter-spacing: .12em;
    text-transform: uppercase; border-bottom: 1px solid var(--RED);
    padding-bottom: 3px; align-self: flex-start;
  }
  .case-card__link:hover { color: #FAFAFA; border-color: #FAFAFA; }

  /* ── TESTIMONIALS ───────────────────────────────────────── */
  .testimonials { background: var(--BG2); padding: 100px 56px; }
  .testi-header {
    display: flex; align-items: baseline; justify-content: space-between;
    margin-bottom: 48px;
  }
  .testi-all {
    font-family: var(--mono); font-size: 12px; font-weight: 700;
    color: var(--INK); letter-spacing: .12em;
  }
  .testi-row {
    display: grid; grid-template-columns: 1.1fr 2.4fr 1fr;
    gap: 40px; padding: 44px 0;
    border-bottom: 2px solid var(--INK);
    align-items: baseline;
  }
  .testi-row:first-of-type { border-top: 2px solid var(--INK); }
  .testi__num {
    font-family: var(--mono); font-size: 12px; color: var(--I70); letter-spacing: .08em;
  }
  .testi__badge {
    display: inline-block; padding: 6px 10px; margin-top: 12px;
    background: var(--INK); color: var(--Y);
    font-family: var(--mono); font-size: 10.5px; font-weight: 700; letter-spacing: .10em;
  }
  .testi__quote {
    font-family: var(--sans); font-weight: 600; font-size: 28px;
    line-height: 1.25; color: var(--INK); letter-spacing: -.01em;
  }
  .testi__quote .q { color: var(--RED); }
  .testi__name {
    font-family: var(--sans); font-weight: 800; font-size: 17px; color: var(--INK);
  }
  .testi__role {
    font-family: var(--mono); font-size: 12px; color: var(--I70);
    margin-top: 6px; letter-spacing: .04em;
  }

  /* ── SPEAKING ───────────────────────────────────────────── */
  .speaking { background: var(--INK); padding: 100px 56px; color: var(--BG); }
  .speaking-grid { display: grid; grid-template-columns: 1fr 1.45fr; gap: 80px; }
  .speaking__sub {
    margin-top: 26px; font-family: var(--sans); font-size: 18px;
    color: rgba(255,255,255,.65); line-height: 1.55; max-width: 440px;
  }
  .speaking__cta {
    margin-top: 36px; display: inline-flex; align-items: center; gap: 12px;
    padding: 20px 28px; background: var(--Y); color: var(--INK);
    font-family: var(--sans); font-weight: 800; font-size: 14px;
    letter-spacing: .08em; text-transform: uppercase;
    border: 2px solid var(--Y); transition: background .15s;
  }
  .speaking__cta:hover { background: var(--RED); color: #fff; border-color: var(--RED); }
  .stage-row {
    display: grid; grid-template-columns: 40px 1.6fr 1fr 1.4fr;
    gap: 24px; padding: 26px 0;
    border-bottom: 1px solid rgba(245,197,24,.18);
    align-items: baseline;
  }
  .stage__n    { font-family: var(--mono); font-size: 13px; color: rgba(245,197,24,.4); }
  .stage__city { font-family: var(--sans); font-weight: 900; font-size: 28px; color: var(--Y); letter-spacing: -.015em; }
  .stage__ctry { font-family: var(--sans); font-size: 15px; color: rgba(245,197,24,.7); }
  .stage__date { font-family: var(--mono); font-size: 12px; color: rgba(245,197,24,.5); letter-spacing: .04em; }
  .stage__tag  { font-family: var(--mono); font-size: 11px; color: var(--RED); letter-spacing: .08em; font-weight: 700; }

  .main-talk {
    display: flex; flex-direction: column; align-items: flex-start; gap: 10px;
    margin-top: 28px; padding: 22px 24px; border: 2px solid var(--Y); color: var(--BG);
    transition: background .15s;
  }
  .main-talk:hover { background: rgba(245,197,24,.12); }
  .main-talk__kicker {
    font-family: var(--mono); font-size: 11px; font-weight: 700; letter-spacing: .12em;
    text-transform: uppercase; background: var(--Y); color: var(--INK); padding: 5px 9px;
  }
  .main-talk__title { font-family: 'Newsreader', Georgia, serif; font-weight: 700; font-size: 28px; line-height: 1.12; }
  .main-talk__body { font-family: var(--sans); font-size: 16px; line-height: 1.5; color: rgba(255,255,255,.75); }
  .main-talk__cta { font-family: var(--sans); font-weight: 800; font-size: 14px; color: var(--Y); }
  .offer-list { list-style: none; margin: 18px 0 0; padding: 0; border-top: 1px solid var(--I15); }
  .offer-list li { border-bottom: 1px solid var(--I15); }
  .offer-list a, .offer-list span { display: block; padding: 11px 0; font-family: var(--sans); font-size: 15px; line-height: 1.4; color: var(--I70); }
  .offer-list strong { color: var(--INK); font-weight: 800; }
  .offer-list a:hover, .offer-list a:hover strong { color: var(--RED-AA); }

  /* ── KITS (newspaper cards) ─────────────────────────────── */
  .kits { background: var(--BG2); padding: 100px 56px; }
  .kits-header {
    display: flex; align-items: baseline; justify-content: space-between;
    margin-bottom: 48px;
  }
  .kits-all {
    font-family: var(--mono); font-size: 12px; font-weight: 700;
    color: var(--INK); letter-spacing: .12em;
  }
  .kits-grid {
    display: grid; grid-template-columns: repeat(6, 1fr);
    border-top: 2px solid var(--INK); border-left: 2px solid var(--INK);
  }
  .kits .section-h2 { font-size: 64px; line-height: 1; }
  /* One full-width lead card, then three across, then two across. */
  .kit-card { grid-column: span 2; min-width: 0; }
  .kit-card--lead { grid-column: 1 / -1; }
  .kit-card:nth-child(n+5) { grid-column: span 3; }
  .kit-card--lead .kit-card__title { font-size: 40px; }
  .kit-card--lead .kit-card__body { font-size: 18px; max-width: 65ch; }
  .kit-card {
    padding: 36px 32px 32px; border-right: 2px solid var(--INK); border-bottom: 2px solid var(--INK);
    display: flex; flex-direction: column; background: var(--BG);
  }
  .kit-card--lead { background: var(--INK); }
  .kit-card--lead .kit-card__title { color: var(--Y); }
  .kit-card--lead .kit-card__body { color: rgba(250,250,250,.75); }
  .kit-card--lead .kit-card__footer { border-top-color: rgba(245,197,24,.25); }
  .kit-card--lead .kit-card__cta { color: var(--BG); }
  .kit-card--lead .kit-card__cta:hover { color: var(--Y); }
  .kit-card__badge {
    display: inline-block; padding: 6px 12px;
    background: var(--Y); border: 2px solid var(--Y);
    font-family: var(--mono); font-size: 10px; font-weight: 700;
    letter-spacing: .14em; text-transform: uppercase; color: var(--INK);
    align-self: flex-start;
  }
  .kit-card__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 20px; }
  .kit-card__art { display: flex; gap: 18px; flex-shrink: 0; color: var(--INK); }
  .kit-card--lead .kit-card__art { color: var(--Y); }
  .kit-card__paper {
    border: 1px solid var(--INK); padding: 16px;
    background: rgba(14,13,10,.05); margin-bottom: 24px;
  }
  .kit-card__paper-header {
    display: flex; justify-content: space-between; align-items: baseline;
    border-bottom: 1px solid var(--INK); padding-bottom: 8px; margin-bottom: 12px;
  }
  .kit-card__gazette {
    font-family: var(--mono); font-size: 10px; font-weight: 700;
    letter-spacing: .18em; text-transform: uppercase; color: var(--INK);
  }
  .kit-card__date {
    font-family: var(--mono); font-size: 10px; color: var(--I45); letter-spacing: .06em;
  }
  .kit-card__paper-title {
    font-family: var(--sans); font-weight: 900; font-size: 18px;
    letter-spacing: -.01em; color: var(--INK); margin-bottom: 10px;
  }
  .kit-card__paper-cols {
    display: grid; grid-template-columns: 1fr 1fr; gap: 12px;
    border-top: 1px solid var(--I15); padding-top: 10px;
  }
  .kit-card__paper-col {
    font-family: var(--sans); font-size: 11px; color: var(--I70); line-height: 1.5;
  }
  .kit-card__title {
    font-family: var(--sans); font-weight: 900; font-size: 28px;
    color: var(--INK); line-height: 1.1; letter-spacing: -.015em;
  }
  .kit-card__title em { font-style: italic; }
  .kit-card__body {
    font-family: var(--sans); font-size: 15px; color: var(--I70);
    font-style: italic; line-height: 1.5; margin-top: 10px; flex: 1;
  }
  .kit-card__footer {
    display: flex; flex-wrap: wrap; gap: 12px 28px; align-items: center;
    border-top: 1px solid var(--I15); padding-top: 18px; margin-top: 24px;
  }
  .kit-card__year {
    font-family: var(--mono); font-size: 11px; color: var(--I45); letter-spacing: .06em;
  }
  .kit-card__cta {
    font-family: var(--mono); font-size: 11px; font-weight: 700;
    letter-spacing: .12em; text-transform: uppercase;
    display: flex; align-items: center; gap: 6px;
    color: var(--INK);
  }
  .kit-card__cta:hover { color: var(--RED); }

  /* ── NEWSLETTER ─────────────────────────────────────────── */
  .newsletter { background: var(--INK); position: relative; }
  .stripe {
    height: 10px;
    background: repeating-linear-gradient(
      90deg,
      #e6002a 0 18px, #fff 18px 26px,
      #1a4fbd 26px 44px, #fff 44px 52px
    );
  }
  .newsletter__inner {
    padding: 76px 56px;
    display: grid; grid-template-columns: 1.2fr 1fr;
    gap: 56px; align-items: center;
  }
  .newsletter__h2 {
    font-family: 'Newsreader', Georgia, serif; font-weight: 700; font-size: 76px;
    color: var(--Y); line-height: .92; letter-spacing: -.03em;
  }
  .newsletter__sub {
    margin-top: 26px; font-family: var(--sans); font-size: 17px;
    color: rgba(255,255,255,.72); line-height: 1.5; max-width: 460px;
  }
  .newsletter__form { align-self: end; }
  .newsletter__row { display: flex; margin-bottom: 14px; }
  .newsletter__input {
    flex: 1; padding: 22px;
    border: 2px solid var(--Y); border-right: none;
    background: transparent; color: var(--Y);
    font-family: var(--sans); font-size: 16px; outline: none;
  }
  .newsletter__input::placeholder { color: rgba(245,197,24,.5); }
  .newsletter__btn {
    padding: 22px 28px; border: 2px solid var(--Y);
    background: var(--Y); color: var(--INK); cursor: pointer;
    font-family: var(--sans); font-weight: 900; font-size: 14px;
    letter-spacing: .08em; text-transform: uppercase;
    transition: background .15s;
  }
  .newsletter__btn:hover { background: var(--RED); color: #fff; border-color: var(--RED); }
  .newsletter__note {
    font-family: var(--mono); font-size: 11px;
    color: rgba(255,255,255,.4); letter-spacing: .06em;
  }
  .newsletter__note span { color: var(--RED); font-weight: 700; }

  /* ── SPACER ─────────────────────────────────────────────── */
  .spacer-100 { height: 100px; }

  /* ── SCROLL REVEAL ──────────────────────────────────────── */
  .reveal {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1);
    will-change: opacity, transform;
  }
  .reveal--visible { opacity: 1; transform: none; }

  /* ── HERO HEADLINE ──────────────────────────────────────────
     Do not fade this in. Text that starts at opacity 0 is skipped by
     Chrome when it times Largest Contentful Paint. */
  .hero-h1 .line { display: inline-block; }
  @media (prefers-reduced-motion: reduce) {
    .reveal { opacity: 1; transform: none; transition: none; }
  }

  /* ── HOVER MICRO-INTERACTIONS ───────────────────────────── */
  .kit-card, .case-card, .service-card {
    transition: transform .28s cubic-bezier(.16,1,.3,1), box-shadow .28s ease;
  }
  .kit-card:hover, .case-card:hover, .service-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 32px rgba(14,13,10,.14);
    position: relative;
    z-index: 1;
  }
  .casework .case-card:hover { box-shadow: 0 16px 32px rgba(0,0,0,.35); }
  .btn-primary, .btn-outline, .speaking__cta, .newsletter__btn {
    transition: transform .2s cubic-bezier(.16,1,.3,1), background .15s, box-shadow .2s ease;
  }
  .btn-primary:hover, .btn-outline:hover, .speaking__cta:hover, .newsletter__btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(14,13,10,.18);
  }
  .btn-primary:active, .btn-outline:active { transform: translateY(-1px); }
  .stage-row { transition: padding-left .25s ease, background .25s ease; }
  .stage-row:hover { padding-left: 8px; background: rgba(245,197,24,.05); }
  .testi-row { transition: background .25s ease; }
  .testi-row:hover { background: rgba(14,13,10,.03); }

  /* Auto scroll-reveal targets (handled by useScrollReveal hook below) */
  .testi-row, .case-card, .service-card, .stage-row {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity .6s cubic-bezier(.16,1,.3,1), transform .6s cubic-bezier(.16,1,.3,1), background .25s ease, padding-left .25s ease;
  }
  .testi-row.is-revealed, .case-card.is-revealed, .service-card.is-revealed, .stage-row.is-revealed {
    opacity: 1;
    transform: none;
  }
  @media (prefers-reduced-motion: reduce) {
    .testi-row, .case-card, .service-card, .stage-row { opacity: 1; transform: none; }
  }

  /* ══════════════════════════════════════════════════════════
     RESPONSIVE BREAKPOINTS
  ══════════════════════════════════════════════════════════ */

  /* ── Tablet 1024px ──────────────────────────────────────── */
  @media (max-width: 1024px) {
    .hero { padding: 28px 32px 0; }
    .services { padding: 72px 32px 0; }
    .casework, .testimonials, .speaking, .kits { padding: 72px 32px; }
    .newsletter__inner { padding: 56px 32px; }
    .press { padding: 36px 32px; }
    .hero-h1 { font-size: 64px; }
    .section-h2 { font-size: 64px; }
    .stat__num { font-size: 56px; }
    .case-card__metric { font-size: 60px; }
    .newsletter__h2 { font-size: 58px; }
  }

  /* ── Mobile 768px ──────────────────────────────────────── */
  @media (max-width: 820px) {
    /* Hero */
    .hero { padding: 24px 20px 0; }
    .ticker { font-size: 10px; }
    .hero-grid { grid-template-columns: 1fr; gap: 28px; }
    .hero-h1 { font-size: 52px; line-height: .92; }
    .hero-sub { font-size: 18px; }
    .hero-ctas { flex-direction: column; gap: 10px; }
    .btn-primary, .btn-outline { justify-content: center; padding: 16px 24px; }
    .hero-portrait { aspect-ratio: 3/2; max-height: 320px; }
    .stats-strip { grid-template-columns: repeat(2, 1fr); margin-top: 40px; }
    .stat { padding: 24px 20px; }
    .stat__num { font-size: 48px; }
    .stat:nth-child(2) { border-right: none; }
    .stat:nth-child(3) { border-right: 2px solid var(--INK); border-top: 2px solid var(--INK); }
    .stat:nth-child(4) { border-right: none; border-top: 2px solid var(--INK); }

    /* Press */
    .press { padding: 32px 20px; }
    .press__inner { flex-direction: column; gap: 20px; }
    .press__logos { gap: 16px 24px; flex-wrap: wrap; }

    /* Services */
    .services { padding: 56px 20px 0; }
    .section-h2 { font-size: 44px; }
    .services-grid { grid-template-columns: 1fr; }
    .service-card { border-right: none; border-bottom: 2px solid var(--INK); min-height: auto; }
    .service-card:last-child { border-bottom: none; }

    /* Case studies */
    .casework { padding: 56px 20px; }
    .cases-grid { grid-template-columns: 1fr; }
    .case-card { border-right: none; border-bottom: 2px solid rgba(245,197,24,.25); }
    .case-card:last-child { border-bottom: none; }
    .case-card__metric { font-size: 56px; }

    /* Testimonials */
    .testimonials { padding: 56px 20px; }
    .testi-header { flex-direction: column; gap: 14px; }
    .testi-row { grid-template-columns: 1fr; gap: 20px; padding: 32px 0; }
    .testi__quote { font-size: 21px; }

    /* Speaking */
    .speaking { padding: 56px 20px; }
    .speaking-grid { grid-template-columns: 1fr; gap: 40px; }
    .stage-row { grid-template-columns: 32px 1fr 1fr; gap: 10px; }
    .stage__city { font-size: 20px; }
    .stage__date, .stage__tag { font-size: 10px; }

    /* Kits */
    .kits { padding: 56px 20px; }
    .kits-header { flex-direction: column; gap: 14px; }
    .kits-grid { grid-template-columns: minmax(0, 1fr); }
    .kit-card, .kit-card:nth-child(n+5) { grid-column: 1 / -1; }
    .kits .section-h2 { font-size: 40px; }
    .kit-card--lead .kit-card__title { font-size: 30px; }
    .kit-card--lead .kit-card__head { flex-direction: column; }
    .kit-card--lead .kit-card__body { font-size: 16px; }
    .kit-card__paper-cols { grid-template-columns: 1fr; }

    /* Newsletter */
    .newsletter__inner { grid-template-columns: 1fr; padding: 48px 20px; gap: 36px; }
    .newsletter__h2 { font-size: 48px; }
    .newsletter__row { flex-direction: column; }
    .newsletter__input { border-right: 2px solid var(--Y); border-bottom: none; }
    .newsletter__btn { width: 100%; }

  }

  /* ── Small phones 480px ────────────────────────────────── */
  @media (max-width: 480px) {
    .hero-h1 { font-size: 38px; letter-spacing: -.03em; }
    .section-h2 { font-size: 36px; }
    .stats-strip { grid-template-columns: 1fr 1fr; }
    .stat__num { font-size: 36px; }
    .stat__mo { font-size: 18px; }
    .testi__quote { font-size: 18px; }
    .newsletter__h2 { font-size: 38px; }
    .newsletter__sub { font-size: 15px; }
    .casework .section-h2 { font-size: 36px; }
    .case-card__metric { font-size: 44px; }
    .case-card__logo { height: 48px; width: 48px; }
    .case-card__logo--wide { width: 104px; height: auto; }
    .case-card__top { min-height: 48px; gap: 12px; }
    .case-card__tag { white-space: nowrap; }
    .hero { padding: 20px 16px 0; }
    .services { padding: 44px 16px 0; }
    .casework, .testimonials, .speaking, .kits { padding: 44px 16px; }
    .press { padding: 28px 16px; }
    .speaking-grid .section-h2 { font-size: 40px; }
    .stage-row { grid-template-columns: 1fr; gap: 4px; }
    .stage__n { display: none; }
    .stage__city { font-size: 18px; }
  }
`;

/**
 * useScrollReveal
 * Dependency-free scroll-reveal: watches all elements matching `selector`
 * and adds `.is-revealed` (with a small stagger) as they enter the viewport.
 * Pairs with the CSS block above targeting .testi-row/.case-card/etc.
 */
function useScrollReveal(selector: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (!els.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const siblings = Array.from(el.parentElement?.children || []);
            const i = siblings.indexOf(el);
            el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
            el.classList.add('is-revealed');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [selector]);
}


export default function HomePage() {
  useScrollReveal('.testi-row, .case-card, .service-card, .stage-row');

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <style dangerouslySetInnerHTML={{ __html: css }} />



      <main>
      {/* ══ HERO ══ */}
      <header className="hero">
        {/* Credibility ticker is rendered globally via layout.tsx */}

        <div className="hero-grid">
          <div>
            <h1 className="hero-h1">
              <span className="line">WHY <span className="strike">PAY</span></span><br />
              <span className="line">FOR ATTENTION</span><br />
              <span className="line">WHEN YOU CAN</span><br />
              <span className="line"><span className="earn">EARN</span> IT?</span>
            </h1>
          </div>

          <div className="hero-right">
            <p className="hero-sub">
              I help founders and brands get covered, get found, get customers.
              Without <strong>paying for attention.</strong>
            </p>
            <div className="hero-ctas">
              <a href="/strategy-call" className="btn-primary">Book a discovery call <span className="mono-arrow">→</span></a>
              <a href="/speaking" className="btn-outline">Book me to speak</a>
            </div>
          </div>
        </div>

        <div className="stats-strip">
          <div className="stat">
            <div className="stat__num">$1.2M</div>
            <div className="stat__label">Organic Revenue</div>
            <div className="stat__sub">NTA · $160K → $1.2M · 12 months</div>
          </div>
          <div className="stat">
            <div className="stat__num">1.5M<span className="stat__mo">&thinsp;/mo</span></div>
            <div className="stat__label">Monthly Visitors</div>
            <div className="stat__sub">Ridester · 0 → 1.5M · 12 months</div>
          </div>
          <div className="stat">
            <div className="stat__num">300+</div>
            <div className="stat__label">Clients Served</div>
            <div className="stat__sub">B2B SaaS · eComm · Tech · Media</div>
          </div>
          <div className="stat">
            <div className="stat__num">22+</div>
            <div className="stat__label">Years in the Field</div>
            <div className="stat__sub">Consulting · Agency · Speaking · Writing</div>
          </div>
        </div>
      </header>

      {/* ══ § 01 SPEAKING ══ */}
      <section className="speaking">
        <div className="sec-idx sec-idx--dark">
          <span className="sec-idx__n">§ 01</span>
          <div className="sec-idx__rule"></div>
          <span className="sec-idx__label">SPEAKING &amp; TRAINING</span>
        </div>
        <div className="speaking-grid">
          <div>
            <h2 className="section-h2" style={{color:'var(--BG)',fontSize:'72px',marginBottom:0}}>
              Stages across<br/>various countries.
            </h2>
            <div className="speaking-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/speaking/mps2016.jpg" alt="Syed Irfan Ajmal speaking at MPS2016 Dubai" width={1200} height={390} loading="lazy" decoding="async" />
              <div className="speaking-photo__caption">MPS2016 · DUBAI, UAE</div>
            </div>
            <p className="speaking__sub">Keynotes for diverse audiences in Malaysia, Indonesia, the UAE, and Pakistan. Webinars for American and British listeners. Guest spots on US podcasts.</p>
            <a href="/speaking/ai-visibility" className="main-talk">
              <span className="main-talk__kicker">My main talk</span>
              <span className="main-talk__title">AI Visibility Through Earned Media</span>
              <span className="main-talk__body">How organisations get cited and recommended by ChatGPT, Claude and Gemini. Keynote or workshop.</span>
              <span className="main-talk__cta">See the session →</span>
            </a>
            <a href="/speaking" className="speaking__cta">Speaker sheet &amp; topics <span className="mono-arrow">→</span></a>
          </div>
          <div>
            <div className="stage-row">
              <div className="stage__n">01</div><div className="stage__city">LEAP 2027</div>
              <div className="stage__ctry">Saudi Arabia</div>
              <div className="stage__tag">NEXT · APR 2027 · CONFIRMED SPEAKER</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">02</div><div className="stage__city">SEAMLESS SAUDI</div>
              <div className="stage__ctry">Saudi Arabia</div>
              <div className="stage__tag">NEXT · NOV 2027 · CONFIRMED SPEAKER</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">03</div><div className="stage__city">DUBAI ATM</div>
              <div className="stage__ctry">UAE</div>
              <div className="stage__tag">ARABIAN TRAVEL MARKET · PANEL · ~500 AUDIENCE</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">04</div><div className="stage__city">KUALA LUMPUR</div>
              <div className="stage__ctry">Malaysia</div>
              <div className="stage__tag">WEBINARS · WORKSHOPS</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">05</div><div className="stage__city">BALI</div>
              <div className="stage__ctry">Indonesia</div>
              <div className="stage__tag">DMSS · ~200 AUDIENCE</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">06</div><div className="stage__city">PESHAWAR</div>
              <div className="stage__ctry">Pakistan</div>
              <div className="stage__tag">G-DAY X · DURSHAL</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">07</div><div className="stage__city">DUBAI</div>
              <div className="stage__ctry">UAE</div>
              <div className="stage__tag">Astrolabs · IN5 · MPS2016</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">08</div><div className="stage__city">WEBINARS</div>
              <div className="stage__ctry">US / UK</div>
              <div className="stage__tag">12+ SESSIONS</div>
            </div>
            <div className="stage-row">
              <div className="stage__n">09</div><div className="stage__city">US PODCASTS</div>
              <div className="stage__ctry">Remote</div>
              <div className="stage__tag">GUEST SPOTS</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ § 02 TESTIMONIALS ══ */}
      <section className="testimonials">
        <div className="sec-idx">
          <span className="sec-idx__n">§ 02</span>
          <div className="sec-idx__rule"></div>
          <span className="sec-idx__label">CLIENT WORDS</span>
        </div>
        <div className="testi-header">
          <h2 className="section-h2" style={{margin:0}}>What clients say.</h2>
          <a href="/clients" className="testi-all">06 / 24 SHOWN &nbsp;·&nbsp; ALL TESTIMONIALS →</a>
        </div>

        {/* № 01 — Brie Moreau */}
        <div className="testi-row">
          <div>
            <div className="testi__num">№ 01</div>
            <div className="testi__badge">DMSS.IO BALI · WORKSHOP</div>
          </div>
          <blockquote className="testi__quote">
            <span className="q">"</span>Syed spoke at our conference and gave me a private consultation on media exposure. An excellent public speaker with highly actionable advice. Comes highly recommended.<span className="q">"</span>
          </blockquote>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/testimonials/brie-moreau.jpg" alt="Brie Moreau" width={44} height={44} loading="lazy" decoding="async" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',marginBottom:12,flexShrink:0}} />
            <div className="testi__name">Brie Moreau</div>
            <div className="testi__role">Co-founder, DMSS.io Conference · Bali</div>
          </div>
        </div>

        {/* № 02 — Brett Helling */}
        <div className="testi-row">
          <div>
            <div className="testi__num">№ 02</div>
            <div className="testi__badge">OUTREACH · LINK EARNING</div>
          </div>
          <blockquote className="testi__quote">
            <span className="q">"</span>Their expertise at doing customized outreach and earning quality whitehat backlinks day in and day out was critical to our phenomenal success and growth.<span className="q">"</span>
          </blockquote>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/testimonials/brett-helling.jpeg" alt="Brett Helling" width={44} height={44} loading="lazy" decoding="async" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',marginBottom:12,flexShrink:0}} />
            <div className="testi__name">Brett Helling</div>
            <div className="testi__role">CEO, Ridester.com / TrendlineSEO · USA</div>
          </div>
        </div>

        {/* № 03 — Azzam Sheikh */}
        <div className="testi-row">
          <div>
            <div className="testi__num">№ 03</div>
            <div className="testi__badge">160K/mo · #4 GOOGLE</div>
          </div>
          <blockquote className="testi__quote">
            <span className="q">"</span>Ranked a keyword to #4 on Google that gets over 160,000 searches a month. Commercial intent. Can&apos;t thank Irfan and the team enough.<span className="q">"</span>
          </blockquote>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/testimonials/azzam-sheikh.jpeg" alt="Azzam Sheikh" width={44} height={44} loading="lazy" decoding="async" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',marginBottom:12,flexShrink:0}} />
            <div className="testi__name">Azzam Sheikh</div>
            <div className="testi__role">National Tyres &amp; Autocare · UK</div>
          </div>
        </div>

        {/* № 04 — Imani Lea Brown */}
        <div className="testi-row">
          <div>
            <div className="testi__num">№ 04</div>
            <div className="testi__badge">+120% ORGANIC TRAFFIC</div>
          </div>
          <blockquote className="testi__quote">
            <span className="q">"</span>120% increase in organic traffic. Our Public Database clicks jumped 515% and impressions from 30K to 198K — resulting in six times more average daily signups.<span className="q">"</span>
          </blockquote>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/testimonials/imani-lea-brown.jpg" alt="Imani Lea Brown" width={44} height={44} loading="lazy" decoding="async" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',marginBottom:12,flexShrink:0}} />
            <div className="testi__name">Imani Lea Brown</div>
            <div className="testi__role">Centriq (raised $11M) · USA</div>
          </div>
        </div>

        {/* № 05 — Reem El Shafaki */}
        <div className="testi-row">
          <div>
            <div className="testi__num">№ 05</div>
            <div className="testi__badge">140% TRAFFIC · 3 MONTHS</div>
          </div>
          <blockquote className="testi__quote">
            <span className="q">"</span>Traffic increased 140% in 3 months — against a goal of 25% in 9 months. Page views up 102%. Impressions up 65%. They simply overdelivered.<span className="q">"</span>
          </blockquote>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/testimonials/reem-el-shafaki.jpg" alt="Reem El Shafaki" width={44} height={44} loading="lazy" decoding="async" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',marginBottom:12,flexShrink:0}} />
            <div className="testi__name">Reem El Shafaki</div>
            <div className="testi__role">DinarStandard · UAE</div>
          </div>
        </div>

        {/* № 06 — Chuck Wang */}
        <div className="testi-row">
          <div>
            <div className="testi__num">№ 06</div>
            <div className="testi__badge">PODCAST GUEST</div>
          </div>
          <blockquote className="testi__quote">
            <span className="q">"</span>Being a great speaker takes art and science, experience, and personal clarity. Irfan delivers on all of it and it is hard not to like the guy.<span className="q">"</span>
          </blockquote>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/testimonials/chuck-wang.jpg" alt="Chuck Wang" width={44} height={44} loading="lazy" decoding="async" style={{width:44,height:44,borderRadius:'50%',objectFit:'cover',marginBottom:12,flexShrink:0}} />
            <div className="testi__name">Chuck Wang</div>
            <div className="testi__role">The MVP Marketing Podcast · USA</div>
          </div>
        </div>
      </section>

      {/* ══ § 03 CASE STUDIES ══ */}
      <section className="casework">
        <div className="sec-idx sec-idx--dark">
          <span className="sec-idx__n">§ 03</span>
          <div className="sec-idx__rule"></div>
          <span className="sec-idx__label">SELECTED CASEWORK</span>
        </div>
        <h2 className="section-h2">Selected casework.<br/><em>Proof you can check.</em></h2>
        <div className="cases-grid">
          <div className="case-card">
            <div className="case-card__top">
              <div className="case-card__tag">DIGITAL PR · LINKS</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/clients/physicians_thrive_wide.png" alt="Physicians Thrive logo" width={175} height={60} loading="lazy" decoding="async" className="case-card__logo case-card__logo--wide" />
            </div>
            <div className="case-card__metric">29K<span className="case-card__metric-mo">&thinsp;/mo</span></div>
            <div className="case-card__client">PHYSICIANS THRIVE · USA</div>
            <div className="case-card__result">734 to 29,000+ monthly organic visitors, 2020 to 2024</div>
            <p className="case-card__body">Earned 500+ editorial links for a financial advisory firm for doctors, through journalist requests and targeted outreach. Coverage included MSN, AOL and Business Insider.</p>
            <a href="https://dmr.agency/case-studies/physicians-thrive" target="_blank" rel="noopener noreferrer" className="case-card__link">Full case study ↗</a>
          </div>
          <div className="case-card">
            <div className="case-card__top">
              <div className="case-card__tag">SEO · DIGITAL PR</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/clients/centriq.png" alt="Centriq logo" width={60} height={60} loading="lazy" decoding="async" className="case-card__logo" />
            </div>
            <div className="case-card__metric">6×</div>
            <div className="case-card__client">CENTRIQ · USA</div>
            <div className="case-card__result">Six times more average daily signups</div>
            <p className="case-card__body">Combined content and digital PR for a home management app. Clicks to its public database rose from 1,260 to 7,760 a month. The company later raised $11M.</p>
            <a href="https://www.dmr.agency/case-studies/centriq-digital-pr-growth/" target="_blank" rel="noopener noreferrer" className="case-card__link">Full case study ↗</a>
          </div>
        </div>
      </section>

      {/* ══ CTA TICKER ══ */}
      <CTATicker />

      {/* ══ § 04 SERVICES ══ */}
      <section className="services">
        <div className="sec-idx">
          <span className="sec-idx__n">§ 04</span>
          <div className="sec-idx__rule"></div>
          <span className="sec-idx__label">WHAT I DO</span>

        </div>
        <h2 className="section-h2">Three ways to work,<br/>plainly stated.</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-card__head">
              <span className="service-card__num">01</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/brands/emos-monogram.svg" alt="EMOS logo" width={56} height={56} loading="lazy" decoding="async" className="service-card__mark" />
            </div>
            <div className="service-card__main">
              <span className="service-card__way">Use my system</span>
              <h3 className="service-card__title">EMOS HQ</h3>
              <p className="service-card__body">The home of EMOS, my Earned Media Operating System. Pick how you want to run it:</p>
              <ul className="offer-list">
                <li><a href="/emos-academy"><strong>Academy →</strong> Learn it with me in a 4 to 8 week group. From $2,000.</a></li>
                <li><a href="/emos-platform"><strong>Platform →</strong> Run it yourself with the software.</a></li>
                <li><a href="/emos-residency"><strong>Residency →</strong> I build it inside your company.</a></li>
              </ul>
            </div>
            <a href="/emoshq" className="service-card__cta">Tour EMOS HQ <span className="mono-arrow">→</span></a>
          </div>
          <div className="service-card">
            <div className="service-card__head">
              <span className="service-card__num">02</span>
              <span className="service-card__mark" aria-hidden="true">SIA</span>
            </div>
            <div className="service-card__main">
              <span className="service-card__way">Hire me</span>
              <h3 className="service-card__title">Fractional CMO</h3>
              <p className="service-card__body">For founders without a marketing leader. You get a senior brain without the full-time price tag.</p>
              <ul className="offer-list">
                <li><span><strong>Rhythm:</strong> weekly cadence.</span></li>
                <li><span><strong>Strategy:</strong> full ownership.</span></li>
                <li><span><strong>Execution:</strong> agency-level, through DMR.</span></li>
              </ul>
            </div>
            <a href="/fractional-cmo" className="service-card__cta">Inquire <span className="mono-arrow">→</span></a>
          </div>
          <div className="service-card">
            <div className="service-card__head">
              <span className="service-card__num">03</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/brands/dmr-knot.png" alt="DMR.agency logo" width={56} height={56} loading="lazy" decoding="async" className="service-card__mark" />
            </div>
            <div className="service-card__main">
              <span className="service-card__way">Hire my team</span>
              <h3 className="service-card__title">Done-For-You Agency</h3>
              <p className="service-card__body">Projects handled end-to-end by the team at DMR.agency: strategy, execution and reporting.</p>
              <ul className="offer-list">
                <li><span><strong>GEO:</strong> get found in AI answers.</span></li>
                <li><span><strong>SEO-PR:</strong> earn coverage and links.</span></li>
                <li><span><strong>Content marketing:</strong> planned, written and published.</span></li>
              </ul>
            </div>
            <a href="https://dmr.agency" target="_blank" rel="noopener noreferrer" className="service-card__cta">Visit DMR.agency <span className="mono-arrow">↗</span></a>
          </div>
        </div>
        <div className="spacer-100"></div>
      </section>

      {/* ══ § 05 KITS / FREE RESOURCES ══ */}
      <section className="kits">
        <div className="sec-idx">
          <span className="sec-idx__n">§ 05</span>
          <div className="sec-idx__rule"></div>
          <span className="sec-idx__label">FREE RESOURCES</span>
        </div>
        <Reveal className="kits-header">
          <h2 className="section-h2" style={{margin:0}}>Free tools and<br/>live data I&apos;ve built.</h2>
          <a href="/resources" className="kits-all" style={{color:'var(--INK)'}}>SEE ALL {RESOURCE_COUNT} RESOURCES →</a>
        </Reveal>
        <div className="kits-grid">
          <Reveal className="kit-card kit-card--lead">
            <div className="kit-card__head">
              <div className="kit-card__badge">RADARS · SAUDI ARABIA</div>
              <span className="kit-card__art"><ResourceDrawing id="radar-ksa-tourism" type="radar" size={44} /><ResourceDrawing id="radar-ksa-retail" type="radar" size={44} /><ResourceDrawing id="radar-ksa-culture" type="radar" size={44} /></span>
            </div>
            <h3 className="kit-card__title">Saudi Tourism, Retail and Culture Radars</h3>
            <p className="kit-card__body">53 sourced signals on where the Saudi tourism and consumer economies are moving, matched with live press coverage. Plus a new look at Saudi sport and entertainment in the English and Arabic press.</p>
            <div className="kit-card__footer">
                <a href="/ksa-tourism-radar" className="kit-card__cta">TOURISM RADAR →</a>
                <a href="/ksa-retail-radar" className="kit-card__cta">RETAIL RADAR →</a>
                <a href="/ksa-culture-radar" className="kit-card__cta">CULTURE RADAR →</a>
                <a href="/ar" className="kit-card__cta">IN ARABIC →</a>
            </div>
          </Reveal>
          <Reveal className="kit-card">
            <div className="kit-card__head">
              <div className="kit-card__badge">AI-POWERED TOOL</div>
              <span className="kit-card__art"><ResourceDrawing id="tool-signaliq" type="tool" size={44} /></span>
            </div>
            <h3 className="kit-card__title">SignalIQ</h3>
            <p className="kit-card__body">Finds the story before the press does. Built on press data in 13 languages; the tool covers English topics for now.</p>
            <div className="kit-card__footer">
                <a href="/tools/signaliq" className="kit-card__cta">FIND A STORY →</a>
            </div>
          </Reveal>
          <Reveal className="kit-card" delay={120}>
            <div className="kit-card__head">
              <div className="kit-card__badge">AI-POWERED TOOL</div>
              <span className="kit-card__art"><ResourceDrawing id="tool-pressiq" type="tool" size={44} /></span>
            </div>
            <h3 className="kit-card__title">PressIQ</h3>
            <p className="kit-card__body">Scores your media pitch on a 32-point system and shows the three fixes that matter most.</p>
            <div className="kit-card__footer">
                <a href="/tools/pressiq" className="kit-card__cta">SCORE A PITCH →</a>
            </div>
          </Reveal>
          <Reveal className="kit-card" delay={240}>
            <div className="kit-card__head">
              <div className="kit-card__badge">LIVE RADARS · PRESS COVERAGE</div>
              <span className="kit-card__art"><ResourceDrawing id="tool-earned-media-radar" type="radar" size={44} /></span>
            </div>
            <h3 className="kit-card__title">What the press is covering</h3>
            <p className="kit-card__body">Two live views of press attention: PR, SEO and AI search topics, and the founder topics rising each week.</p>
            <div className="kit-card__footer">
                <a href="/earned-media-radar" className="kit-card__cta">EARNED MEDIA RADAR →</a>
                <a href="/founder-movers" className="kit-card__cta">FOUNDER MOVERS →</a>
            </div>
          </Reveal>
          <Reveal className="kit-card">
            <div className="kit-card__head">
              <div className="kit-card__badge">GUIDE · AI SEARCH</div>
              <span className="kit-card__art"><ResourceDrawing id="guide-bing" type="guide" size={44} /></span>
            </div>
            <h3 className="kit-card__title">Win on Bing and AI answers</h3>
            <p className="kit-card__body">Bing feeds Microsoft Copilot and other AI answer engines. The 2026 guide to getting found there.</p>
            <div className="kit-card__footer">
                <a href="/infographics/bing-seo" className="kit-card__cta">READ THE GUIDE →</a>
            </div>
          </Reveal>
          <Reveal className="kit-card" delay={120}>
            <div className="kit-card__head">
              <div className="kit-card__badge">VIDEOS</div>
              <span className="kit-card__art"><ResourceDrawing id="video-emos-tools" type="video" size={44} /></span>
            </div>
            <h3 className="kit-card__title">EMOS Tools Explained</h3>
            <p className="kit-card__body">Six videos, one for each tool, from finding the story to tracking the coverage.</p>
            <div className="kit-card__footer">
                <a href="https://www.youtube.com/playlist?list=PLG2yuHGf_ZNY" target="_blank" rel="noopener noreferrer" className="kit-card__cta">WATCH ON YOUTUBE ↗</a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ § 06 NEWSLETTER ══ */}
      <Subscriptions sectionNumber="06" />
      </main>


      {/* ══ SCROLL BUTTONS ══ */}
      <ScrollButtons />

      {/* ══ FOOTER ══ */}
      <Colophon />
    </>
  );
}
