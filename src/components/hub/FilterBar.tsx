"use client";

import type { ReactNode } from "react";

// Two-row filter bar on /tools, /radars and /resources: type tabs with counts, then
// pills. It sticks under the site header on desktop and scrolls sideways on
// phones (.res-filter-bar and .chip-scroll in mobile-optimization.css).
// /testimonials has its own bar with the same behaviour.

export type FilterOption<K extends string> = { key: K; label: string; n?: number };

export function FilterBar<T extends string, P extends string>({ tabs, tab, onTab, pillsLabel, pills, active, onPill, onClear, count, aside }: {
  tabs: ReadonlyArray<FilterOption<T>>;
  tab: T;
  onTab: (key: T) => void;
  pillsLabel: string;
  pills: ReadonlyArray<FilterOption<P>>;
  active: ReadonlySet<P>;
  onPill: (key: P) => void;
  onClear: () => void;
  count: number;
  /** Small link at the right end of the first row. */
  aside?: ReactNode;
}) {
  return (
    <div className="res-filter-bar hb-fb">
      <div className="hb-fb-row hb-px chip-scroll" role="group" aria-label="Filter by type">
        <span className="hb-fb-l">Type</span>
        {tabs.map((t) => (
          <button key={t.key} type="button" className={`hb-fb-tab${t.key === tab ? " hb-on" : ""}`} aria-pressed={t.key === tab} onClick={() => onTab(t.key)}>
            <span>{t.label}</span><span>{t.n}</span>
          </button>
        ))}
        {aside && <span className="hb-fb-n">{aside}</span>}
      </div>
      <div className="hb-fb-row hb-px chip-scroll" role="group" aria-label={`Filter by ${pillsLabel.toLowerCase()}`}>
        <span className="hb-fb-l">{pillsLabel}</span>
        {pills.map((p) => (
          <button key={p.key} type="button" className={`hb-fb-pill${active.has(p.key) ? " hb-on" : ""}`} aria-pressed={active.has(p.key)} onClick={() => onPill(p.key)}>
            {p.label}
          </button>
        ))}
        {active.size > 0 && <button type="button" className="hb-fb-clear" onClick={onClear}>✕ Clear</button>}
        <span className="hb-fb-n" role="status">{count} {count === 1 ? "result" : "results"}</span>
      </div>
    </div>
  );
}
