"use client";

import { useEffect, useState, type ReactNode } from "react";
import { CARD_COPY } from "./card-copy";
import { BUILT_CSS, COMPACT_CSS, DRAW_CSS } from "@/components/resources/built-cards";
import { ResourceDrawing } from "@/components/resources/ResourceDrawing";
import { GROT, INK, INK15, INK55, INK70, PAPER, YEL, SERIF } from "@/lib/tokens";

/**
 * "soon" = announced but not usable yet. The card is dashed, says "Coming soon"
 * and opens the page that explains the tool. To relaunch one, flip its status to
 * "platform" or "live"; nothing else in this file needs to change.
 */
type Status = "live" | "platform" | "soon";

export interface PipelineTool {
  /** Picks the drawing in ResourceDrawing.tsx. */
  id: string;
  step: string;
  name: string;
  href: string;
  howItWorksHref: string;
  status: Status;
}

/** Any tool or radar outside the six steps; built from resources-content.ts. */
export interface ExtraTool {
  id: string;
  kind: "tool" | "soon" | "radar" | "own";
  badge: string;
  name: string;
  /** Bold line: why someone would want it. */
  benefit?: string;
  /** Smaller line: how it works. */
  blurb: string;
  /** Puts the drawing on a yellow tile. */
  tile?: boolean;
  note?: string;
  cta: string;
  href: string;
}

type Tab = "all" | "emos" | "howitworks" | "other" | "radars" | "own";

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "emos", label: "EMOS Pipeline" },
  { key: "howitworks", label: "How It Works" },
  { key: "other", label: "Other Tools" },
  { key: "radars", label: "Radars" },
  { key: "own", label: "Built For My Own Work" },
];

/** Same card colours as /resources: yellow = free, dashed = paid or not open yet. */
const STATUS_CARD: Record<Status, { kind: "tool" | "soon"; label: string; note?: string; cta: string }> = {
  live:     { kind: "tool", label: "Free", cta: "Open the tool" },
  platform: { kind: "soon", label: "Preview", note: "Inside EMOS Platform", cta: "See the preview" },
  soon:     { kind: "soon", label: "Coming soon", cta: "See how it will work" },
};

// Three across on desktop: 6 steps, 3 other tools and 6 radars all fill their
// rows. The 4 own-work tools sit four across.
const GRID_CSS = `
  .tl-grid { grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 700px) { .tl-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (min-width: 1060px) { .tl-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (min-width: 1240px) { .tl-grid--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  .tl-help { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px 24px; margin-top: 16px; padding: 16px 20px; border: 1px solid ${INK}; }
  .tl-help p { margin: 0; font-family: ${SERIF}; font-size: 18px; line-height: 1.4; }
  .tl-help a { padding: 13px 18px; background: ${INK}; color: ${YEL}; font-family: ${GROT}; font-weight: 800; font-size: 11px; line-height: 1.2; letter-spacing: .12em; text-transform: uppercase; text-decoration: none; }
  .tl-help a:hover { text-decoration: underline; text-underline-offset: 4px; }
  .tl-help a:focus-visible { outline: 3px solid ${INK}; outline-offset: 3px; }
  .tl-head { display: flex; align-items: baseline; flex-wrap: wrap; gap: 6px 18px; margin-bottom: 20px; padding-top: 12px; border-top: 2px solid ${INK}; }
  .tl-head h2 { margin: 0; font-family: ${GROT}; font-weight: 800; font-size: 19px; line-height: 1.3; letter-spacing: .03em; text-transform: uppercase; }
  .tl-head p { margin: 0; font-family: ${SERIF}; font-size: 17px; line-height: 1.4; color: ${INK70}; }
  .tl-head span { margin-left: auto; font-family: ${GROT}; font-weight: 700; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; color: ${INK70}; }
  .bc--own .bc-strip { background: ${INK}; color: ${PAPER}; }
  .tl-tile { display: grid; place-items: center; width: 64px; height: 64px; background: ${YEL}; color: ${INK}; }
  .tl-tile svg { width: 44px; height: 44px; }
  .tl-radar { position: relative; display: grid; place-items: center; width: 74px; height: 74px; margin-right: -8px; border: 1px solid rgba(245,184,31,.45); border-radius: 50%; }
  .tl-radar::before { content: ""; position: absolute; inset: 8px; border: 1px solid rgba(245,184,31,.28); border-radius: 50%; }
  .tl-radar svg { position: relative; width: 36px; height: 36px; }
  .tl-radar [lang="ar"] { position: relative; font-size: 22px !important; }
  .tl-sweep { position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(rgba(245,184,31,0) 72%, rgba(245,184,31,.5)); transform: rotate(50deg); }
  /* Two turns when pointed at, then it rests. */
  @media (prefers-reduced-motion: no-preference) { .bc--radar:is(:hover, :focus-visible) .tl-sweep { animation: tl-sweep 4.5s ease-out; } }
  @keyframes tl-sweep { to { transform: rotate(770deg); } }
  @media (max-width: 699px) {
    .tl-head p { flex-basis: 100%; order: 1; font-size: 16px; }
    .bc-grid--compact .tl-benefit { font-size: 16.5px !important; margin-top: 4px !important; }
    .bc-grid--compact .tl-strip { flex-direction: column; justify-content: center; gap: 6px; padding: 10px 4px; font-size: 10px; line-height: 1.2; letter-spacing: .06em; text-align: center; }
    .bc-grid--compact .tl-step { flex-direction: column; gap: 4px; }
    .bc-grid--compact .tl-num { font-size: 26px; }
    .bc-grid--compact .tl-radar { width: 60px; height: 60px; margin: 0; }
    .bc-grid--compact .tl-radar svg { width: 30px; height: 30px; }
    .bc-grid--compact .tl-radar [lang="ar"] { font-size: 18px !important; }
    .bc-grid--compact .tl-tile { width: 54px; height: 54px; }
  }
  .tl-step { display: flex; align-items: center; gap: 14px; }
  .tl-num { font-family: ${SERIF}; font-weight: 700; font-size: 40px; line-height: 1; letter-spacing: -.03em; }
`;

function NoteTag({ text }: { text: string }) {
  return (
    <span style={{ alignSelf: "flex-start", marginTop: 12, padding: "3px 8px 4px", background: INK, color: PAPER, fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>{text}</span>
  );
}

function CardText({ name, benefit, blurb }: { name: string; benefit?: string; blurb: string }) {
  return (
    <>
      <h3 style={{ margin: 0, fontFamily: SERIF, fontWeight: 700, fontSize: 24, lineHeight: 1.15, letterSpacing: "-0.01em" }}>{name}</h3>
      {benefit && <div className="tl-benefit" style={{ marginTop: 8, fontFamily: SERIF, fontWeight: 600, fontSize: 18.5, lineHeight: 1.28 }}>{benefit}</div>}
      <p style={{ margin: "6px 0 0", flex: 1, fontFamily: SERIF, fontSize: 15.5, lineHeight: 1.5, color: INK70 }}>{blurb}</p>
    </>
  );
}

function SectionHead({ title, goal, count }: { title: string; goal: string; count: string }) {
  return (
    <div className="tl-head">
      <h2>{title}</h2>
      <p>{goal}</p>
      <span>{count}</span>
    </div>
  );
}

/** The drawing inside a radar dial. The sweep turns when the card is pointed at. */
function RadarArt({ id }: { id: string }) {
  return (
    <span className="tl-radar">
      <span className="tl-sweep" />
      <ResourceDrawing id={id} type="radar" />
    </span>
  );
}

export function ToolsClientShell({ pipeline, otherTools, radars, ownTools, videos, videoCount }: { pipeline: PipelineTool[]; otherTools: ExtraTool[]; radars: ExtraTool[]; ownTools: ExtraTool[]; videos: ReactNode; videoCount: number }) {
  const [tab, setTab] = useState<Tab>("all");

  // Honour a shared #emos / #howitworks / #other / #radars / #all link on first load.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (TABS.some((t) => t.key === hash)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from URL hash on first load
      setTab(hash as Tab);
    }
  }, []);

  // The menu links to #videos. That section only shows under "All" and "How It
  // Works", so a visitor on another tab is moved to "All" first.
  useEffect(() => {
    const onHash = () => {
      if (window.location.hash !== "#videos") return;
      setTab((t) => (t === "howitworks" ? t : "all"));
      requestAnimationFrame(() => document.getElementById("videos")?.scrollIntoView());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const selectTab = (key: Tab) => {
    setTab(key);
    window.history.replaceState(null, "", key === "all" ? "#all" : `#${key}`);
  };

  const showPipeline = tab === "all" || tab === "emos" || tab === "howitworks";
  const extras = [
    { key: "other", title: "Other tools", goal: "Goal: find partners, compare costs and check your website.", items: otherTools, grid: 3 },
    { key: "radars", title: "Radars", goal: "Goal: see what the press is covering, so you pitch at the right time.", items: radars, grid: 3 },
    { key: "own", title: "Built for my own work", goal: "Tools I made for myself. Some come with client projects, others are on the way.", items: ownTools, grid: 4 },
  ].filter((g) => tab === "all" || tab === g.key);
  const isHowItWorks = tab === "howitworks";

  return (
    <>
      <style>{BUILT_CSS + COMPACT_CSS + DRAW_CSS + GRID_CSS}</style>
      {/* ── Filter tabs ──────────────────────────────────────────────────── */}
      <section style={{ padding: "20px 56px 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => selectTab(t.key)}
              style={{
                fontFamily: GROT,
                fontWeight: 800,
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                padding: "8px 14px",
                border: `1px solid ${active ? INK : INK15}`,
                background: active ? INK : "transparent",
                color: active ? YEL : INK55,
                cursor: "pointer",
              }}
            >
              {t.label}
            </button>
          );
        })}
      </section>

      {/* ── Pipeline grid ────────────────────────────────────────────────── */}
      {showPipeline && (
        <section style={{ padding: "28px 56px 20px" }}>
          <SectionHead
            title={isHowItWorks ? "How each tool works" : "The EMOS pipeline"}
            goal={isHowItWorks ? "Goal: see what happens inside each step before you try it." : "Goal: go from an idea to press coverage, one step at a time."}
            count={`${pipeline.length} steps`}
          />

          <div className="bc-grid bc-grid--compact tl-grid tl-grid--3" style={{ padding: 0 }}>
            {pipeline.map((tool) => {
              const card = STATUS_CARD[tool.status];
              const copy = CARD_COPY[tool.id];
              return (
                <a key={tool.id} className={`bc bc--${card.kind}`} href={isHowItWorks ? tool.howItWorksHref : tool.href}>
                  <span className="bc-strip tl-strip">
                    <span className="tl-step"><span className="tl-num">{Number(tool.step)}</span>{card.label}</span>
                    <ResourceDrawing id={tool.id} type="tool" />
                  </span>
                  <div className="bc-body">
                    <CardText name={tool.name} benefit={copy?.benefit} blurb={copy?.how ?? ""} />
                    {card.note && <NoteTag text={card.note} />}
                    <span className="bc-cta">{isHowItWorks ? "How it works" : card.cta} →</span>
                  </div>
                </a>
              );
            })}
          </div>

          <div className="tl-help">
            <p><strong>Want help with these steps?</strong> EMOS Academy walks you through them.</p>
            <a href="/emos-academy">Explore EMOS Academy →</a>
          </div>
        </section>
      )}

      {/* ── Videos ───────────────────────────────────────────────────────── */}
      {(tab === "all" || isHowItWorks) && (
        <section id="videos" style={{ padding: "20px 56px", scrollMarginTop: "calc(var(--site-header-h, 0px) + 12px)" }}>
          <SectionHead title="Watch the tools work" goal="Short walkthroughs with sample data." count={`${videoCount} videos`} />
          {videos}
        </section>
      )}

      {/* ── Other tools, then radars ─────────────────────────────────────── */}
      {extras.map((group, gi) => (
        <section key={group.key} style={{ padding: `20px 56px ${gi === extras.length - 1 ? 60 : 20}px` }}>
          <SectionHead title={group.title} goal={group.goal} count={String(group.items.length)} />
          <div className={`bc-grid bc-grid--compact tl-grid tl-grid--${group.grid}`} style={{ padding: 0 }}>
            {group.items.map((tool) => (
              <a key={tool.id} className={`bc bc--${tool.kind}`} href={tool.href}>
                <span className="bc-strip">
                  <span className="bc-label">{tool.badge}</span>
                  {tool.kind === "radar" ? (
                    <RadarArt id={tool.id} />
                  ) : tool.tile ? (
                    <span className="tl-tile"><ResourceDrawing id={tool.id} type="tool" /></span>
                  ) : (
                    <ResourceDrawing id={tool.id} type="tool" />
                  )}
                </span>
                <div className="bc-body">
                  <CardText name={tool.name} benefit={tool.benefit} blurb={tool.blurb} />
                  {tool.note && <NoteTag text={tool.note} />}
                  <span className="bc-cta">{tool.cta} →</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
