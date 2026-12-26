"use client";

import { useMemo, useState } from "react";
import { FilterBar } from "@/components/hub/FilterBar";
import { PictureCard, type PictureCardItem } from "@/components/hub/PictureCard";
import { SectionHead } from "@/components/hub/SectionHead";

export type RadarGroup = "marketing" | "saudi";
export type RadarKind = "live" | "snapshot" | "arabic";
export interface RadarItem extends PictureCardItem { group: RadarGroup; kind: RadarKind }

const GROUPS: { key: RadarGroup; title: string; goal: string; grid: string }[] = [
  { key: "marketing", title: "Marketing and founders", goal: "What the press says about PR, search and startups.", grid: "hb-g2" },
  { key: "saudi", title: "Saudi Arabia", goal: "Tourism, retail, sport and entertainment.", grid: "hb-g4" },
];

const KINDS: { key: RadarKind; label: string }[] = [
  { key: "live", label: "Live" },
  { key: "snapshot", label: "Snapshot" },
  { key: "arabic", label: "In Arabic" },
];

export function RadarsBrowser({ items }: { items: RadarItem[] }) {
  const [tab, setTab] = useState<"all" | RadarGroup>("all");
  const [kind, setKind] = useState<ReadonlySet<RadarKind>>(new Set());

  const shown = useMemo(
    () => items.filter((c) => (tab === "all" || c.group === tab) && (kind.size === 0 || kind.has(c.kind))),
    [items, tab, kind],
  );
  const tabs = [
    { key: "all" as const, label: "All", n: items.length },
    ...GROUPS.map((g) => ({ key: g.key, label: g.title, n: items.filter((c) => c.group === g.key).length })),
  ];

  return (
    <>
      <FilterBar tabs={tabs} tab={tab} onTab={setTab} pillsLabel="Kind" pills={KINDS} active={kind} onPill={(k) => setKind((cur) => (cur.has(k) ? new Set() : new Set([k])))} onClear={() => setKind(new Set())} count={shown.length} />
      {GROUPS.map((g) => {
        const cards = shown.filter((c) => c.group === g.key);
        return cards.length > 0 && (
          <section key={g.key} className="hb-sec hb-px">
            <SectionHead title={g.title} goal={g.goal} count={cards.length} />
            <div className={`hb-grid ${g.grid}`}>{cards.map((c) => <PictureCard key={c.id} c={c} />)}</div>
          </section>
        );
      })}
      {shown.length === 0 && <section className="hb-sec hb-px"><p className="hb-none">Nothing matches both filters. Press Clear to see everything in this group.</p></section>}
    </>
  );
}
