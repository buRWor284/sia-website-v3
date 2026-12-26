"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { FilterBar } from "@/components/hub/FilterBar";
import { PictureCard, type PictureCardItem } from "@/components/hub/PictureCard";
import { SectionHead } from "@/components/hub/SectionHead";

export type ToolGroup = "emos" | "other" | "own";
export type ToolAccess = "free" | "platform" | "client" | "soon";
export interface ToolItem extends PictureCardItem { group: ToolGroup; access: ToolAccess }

const GROUPS: { key: ToolGroup; tab: string; title: string; goal: string; four?: boolean }[] = [
  { key: "emos", tab: "Six steps", title: "The EMOS pipeline", goal: "Go from an idea to press coverage, one step at a time." },
  { key: "other", tab: "Other tools", title: "Other tools", goal: "Find partners, compare costs and check your website." },
  { key: "own", tab: "My own tools", title: "Built for my own work", goal: "Tools I made for myself. Some come with client projects.", four: true },
];

const ACCESS: { key: ToolAccess; label: string }[] = [
  { key: "free", label: "Free now" },
  { key: "platform", label: "EMOS Platform" },
  { key: "client", label: "With client projects" },
  { key: "soon", label: "Coming soon" },
];

export function ToolsBrowser({ items, videos }: { items: ToolItem[]; videos: ReactNode }) {
  const [tab, setTab] = useState<"all" | ToolGroup>("all");
  const [access, setAccess] = useState<ReadonlySet<ToolAccess>>(new Set());

  // Shared links: #emos, #other and #own open that tab, #videos goes to the
  // videos, and the old #radars and #howitworks links still lead somewhere useful.
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1).toLowerCase();
      if (hash === "radars") window.location.replace("/radars");
      else if (hash === "howitworks") setTab("emos");
      else if (GROUPS.some((g) => g.key === hash)) setTab(hash as ToolGroup);
      else if (hash === "videos") {
        setTab("all");
        setAccess(new Set());
        requestAnimationFrame(() => document.getElementById("videos")?.scrollIntoView());
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const pickTab = (key: "all" | ToolGroup) => {
    setTab(key);
    window.history.replaceState(null, "", `#${key}`);
  };
  const pickAccess = (key: ToolAccess) => setAccess((cur) => (cur.has(key) ? new Set() : new Set([key])));

  const shown = useMemo(
    () => items.filter((c) => (tab === "all" || c.group === tab) && (access.size === 0 || access.has(c.access))),
    [items, tab, access],
  );
  const tabs = [
    { key: "all" as const, label: "All", n: items.length },
    ...GROUPS.map((g) => ({ key: g.key, label: g.tab, n: items.filter((c) => c.group === g.key).length })),
  ];
  const showVideos = access.size === 0 && (tab === "all" || tab === "emos");

  return (
    <>
      <FilterBar tabs={tabs} tab={tab} onTab={pickTab} pillsLabel="Access" pills={ACCESS} active={access} onPill={pickAccess} onClear={() => setAccess(new Set())} count={shown.length} />
      {GROUPS.map((g) => {
        const cards = shown.filter((c) => c.group === g.key);
        return (
          <div key={g.key}>
            {cards.length > 0 && (
              <section className="hb-sec hb-px">
                <SectionHead title={g.title} goal={g.goal} count={cards.length} />
                <div className={`hb-grid${g.four ? " hb-g4" : ""}`}>{cards.map((c) => <PictureCard key={c.id} c={c} />)}</div>
              </section>
            )}
            {g.key === "emos" && showVideos && (
              <section id="videos" className="tv-band" style={{ scrollMarginTop: "var(--site-header-h, 110px)" }}>
                <h2>Watch the tools <em>work.</em></h2>
                <p className="tv-band-sub">Pick a tool. Each video uses sample data. Only the PressIQ video has sound.</p>
                {videos}
              </section>
            )}
          </div>
        );
      })}
      {shown.length === 0 && <section className="hb-sec hb-px"><p className="hb-none">Nothing matches both filters. Press Clear to see everything in this group.</p></section>}
    </>
  );
}
