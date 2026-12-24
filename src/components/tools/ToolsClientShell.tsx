"use client";

import { useEffect, useState } from "react";
import { BUILT_CSS } from "@/components/resources/built-cards";
import { ResourceDrawing } from "@/components/resources/ResourceDrawing";
import { GROT, INK, INK15, INK55, INK70, PAPER, YEL, SERIF } from "@/lib/tokens";

/**
 * "soon" = announced but not yet buyable. The card renders dashed, tagged
 * "Coming soon", and is NOT a link — nothing on /tools should click through to
 * a page that implies you can use the tool today (FactcheckIQ was pulled out of
 * the launch on 30 Jul 2026). To relaunch a tool, flip its status back to
 * "platform" or "live"; nothing else in this file needs to change.
 */
type Status = "live" | "platform" | "soon";

export interface PipelineTool {
  /** Picks the drawing in ResourceDrawing.tsx. */
  id: string;
  step: string;
  name: string;
  role: string;
  blurb: string;
  href: string;
  howItWorksHref: string;
  status: Status;
}

/** Any tool or radar outside the six steps; built from resources-content.ts. */
export interface ExtraTool {
  id: string;
  kind: "tool" | "soon" | "radar";
  badge: string;
  name: string;
  blurb: string;
  note?: string;
  cta: string;
  href: string;
}

type Tab = "all" | "emos" | "howitworks" | "other" | "radars";

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "emos", label: "EMOS Pipeline" },
  { key: "howitworks", label: "How It Works" },
  { key: "other", label: "Other Tools" },
  { key: "radars", label: "Radars" },
];

/** Same card colours as /resources: yellow = free, dashed = paid or not open yet. */
const STATUS_CARD: Record<Status, { kind: "tool" | "soon"; label: string; note?: string }> = {
  live:     { kind: "tool", label: "Free" },
  platform: { kind: "soon", label: "Preview", note: "Inside EMOS Platform" },
  soon:     { kind: "soon", label: "Coming soon" },
};

// Three across on desktop: 6 steps, 3 other tools and 6 radars all fill their
// rows. The 4 own-work tools sit four across.
const GRID_CSS = `
  .tl-grid { grid-template-columns: minmax(0, 1fr); }
  @media (min-width: 700px) { .tl-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  @media (min-width: 1060px) { .tl-grid--3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (min-width: 1240px) { .tl-grid--4 { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
  .tl-step { display: flex; align-items: center; gap: 14px; }
  .tl-num { font-family: ${SERIF}; font-weight: 700; font-size: 40px; line-height: 1; letter-spacing: -.03em; }
`;

function NoteTag({ text }: { text: string }) {
  return (
    <span style={{ alignSelf: "flex-start", marginTop: 12, padding: "3px 8px 4px", background: INK, color: PAPER, fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase" }}>{text}</span>
  );
}

function CardText({ name, role, blurb }: { name: string; role?: string; blurb: string }) {
  return (
    <>
      <h3 style={{ margin: 0, fontFamily: SERIF, fontWeight: 700, fontSize: 24, lineHeight: 1.15, letterSpacing: "-0.01em" }}>{name}</h3>
      {role && <div style={{ marginTop: 6, fontFamily: GROT, fontWeight: 700, fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: INK70 }}>{role}</div>}
      <p style={{ margin: "10px 0 0", flex: 1, fontFamily: SERIF, fontSize: 15.5, lineHeight: 1.5, color: INK70 }}>{blurb}</p>
    </>
  );
}

export function ToolsClientShell({ pipeline, otherTools, radars, ownTools }: { pipeline: PipelineTool[]; otherTools: ExtraTool[]; radars: ExtraTool[]; ownTools: ExtraTool[] }) {
  const [tab, setTab] = useState<Tab>("all");

  // Honour a shared #emos / #howitworks / #other / #radars / #all link on first load.
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (TABS.some((t) => t.key === hash)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from URL hash on first load
      setTab(hash as Tab);
    }
  }, []);

  const selectTab = (key: Tab) => {
    setTab(key);
    window.history.replaceState(null, "", key === "all" ? "#all" : `#${key}`);
  };

  const showPipeline = tab === "all" || tab === "emos" || tab === "howitworks";
  const extras = [
    { key: "other", tab: "other", label: "Other tools", items: otherTools, grid: 3 },
    { key: "radars", tab: "radars", label: "Radars \u00b7 What the press is covering", items: radars, grid: 3 },
    { key: "own", tab: "other", label: "Built for my own work", items: ownTools, grid: 4 },
  ].filter((g) => tab === "all" || tab === g.tab);
  const isHowItWorks = tab === "howitworks";

  return (
    <>
      <style>{BUILT_CSS + GRID_CSS}</style>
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
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 28 }}>
            <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 10.5, letterSpacing: "0.22em", textTransform: "uppercase", color: INK }}>
              {isHowItWorks ? "How Each Tool Works" : "The Pipeline"}
            </span>
            <div style={{ flex: 1, height: 1, background: INK15 }} />
            <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 9.5, letterSpacing: "0.18em", textTransform: "uppercase", color: INK55 }}>6 Steps</span>
          </div>

          <div className="bc-grid tl-grid tl-grid--3" style={{ padding: 0 }}>
            {pipeline.map((tool) => {
              const card = STATUS_CARD[tool.status];
              const soon = tool.status === "soon";
              const body = (
                <>
                  <span className="bc-strip">
                    <span className="tl-step"><span className="tl-num">{Number(tool.step)}</span>{card.label}</span>
                    <ResourceDrawing id={tool.id} type="tool" />
                  </span>
                  <div className="bc-body">
                    <CardText name={tool.name} role={tool.role} blurb={tool.blurb} />
                    {card.note && <NoteTag text={card.note} />}
                    {!soon && (
                      <span className="bc-cta">{isHowItWorks ? "How it works" : tool.status === "live" ? "Open the tool" : "See the preview"} →</span>
                    )}
                  </div>
                </>
              );

              // A "soon" tool renders as a plain div, not an anchor: no link and
              // no button. It stays in the grid so the six-step story survives.
              return soon ? (
                <div key={tool.name} className={`bc bc--${card.kind}`}>{body}</div>
              ) : (
                <a key={tool.name} className={`bc bc--${card.kind}`} href={isHowItWorks ? tool.howItWorksHref : tool.href}>{body}</a>
              );
            })}
          </div>
        </section>
      )}

      {/* ── Other tools, then radars ─────────────────────────────────────── */}
      {extras.map((group, gi) => (
        <section key={group.key} style={{ padding: `20px 56px ${gi === extras.length - 1 ? 60 : 20}px` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 10.5, letterSpacing: "0.22em", textTransform: "uppercase", color: INK }}>{group.label}</span>
            <div style={{ flex: 1, height: 1, background: INK15 }} />
            <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 9.5, letterSpacing: "0.18em", textTransform: "uppercase", color: INK55 }}>{group.items.length}</span>
          </div>
          <div className={`bc-grid tl-grid tl-grid--${group.grid}`} style={{ padding: 0 }}>
            {group.items.map((tool) => (
              <a key={tool.id} className={`bc bc--${tool.kind}`} href={tool.href}>
                <span className="bc-strip">
                  {tool.badge}
                  <ResourceDrawing id={tool.id} type={tool.kind === "radar" ? "radar" : "tool"} />
                </span>
                <div className="bc-body">
                  <CardText name={tool.name} blurb={tool.blurb} />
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
