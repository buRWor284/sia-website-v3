/* SEEN Pilot KSA field note: every number on the page lives in SEEN_DATA.
   Swap figures here after the data clean-up; nothing else needs editing.
   `prov: true` keeps the dotted underline that marks a provisional figure.
   Labels are stored as written in the Draft 1 preview, so no number is
   rounded or reformatted by code. Server component: no client JS. */
import type { ReactNode } from "react";

export const SEEN_DATA = {
  heroStats: [
    { value: "1%", label: "of ChatGPT expert answers named Institution A", prov: true, note: "Provisional: 1.0% per-answer screening figure", hi: false },
    { value: "21%", label: "of Gemini expert answers named it (29% on its main model)", prov: true, note: "Provisional: 20.7% all Gemini models; 28.6% on its main model", hi: true },
    { value: "1 in 5", label: "sets of three identical runs disagreed with themselves", prov: true, note: "Provisional: 20.6% of sets of three", hi: false },
    { value: "16,236", label: "answers recorded, 4 to 10 Dec 2026", prov: false, note: "", hi: false },
  ],
  method: [
    { icon: "q", n: "306", t: "questions, English and Arabic" },
    { icon: "bot", n: "3", t: "assistants: ChatGPT, Gemini, AI Mode" },
    { icon: "rep", n: "3", t: "runs a day per question" },
    { icon: "cal", n: "5 to 6", t: "days, 4 to 10 Dec 2026" },
    { icon: "db", n: "16,236", t: "answers recorded" },
  ],
  /* Chart 1: share of expert-question answers that name the institution.
     value drives the bar length; label is what is printed. null = not yet computed. */
  expertChart: {
    scaleMax: 60,
    groups: [
      {
        name: "INSTITUTION A",
        rows: [
          { name: "ChatGPT", value: 1.0, label: "1.0%", tone: "ink" },
          { name: "Google AI Mode", value: 1.4, label: "1.4%", tone: "ink" },
          { name: "Gemini, all models", value: 20.7, label: "21%", tone: "yel" },
          { name: "Gemini, main model", value: 28.6, label: "29%", tone: "yel" },
        ],
      },
      {
        name: "INSTITUTION B",
        rows: [
          { name: "ChatGPT", value: 50.8, label: "51%", tone: "ink" },
          { name: "Google AI Mode", value: null, label: "to come", tone: "ink" },
          { name: "Gemini, all models", value: 45.3, label: "45%", tone: "yel" },
        ],
      },
    ],
    foot: 'Institution A: n = 576 Gemini answers; ChatGPT and AI Mode on the same questions. Per-answer screening rates, 4 to 10 Dec 2026, provisional. "Named" = name found in the answer text. SEEN Pilot KSA, Dec 2026',
  },
  /* Chart 2: sets of three runs. Counts are [never, once, twice, all three]. */
  repeatChart: {
    rows: [
      { name: "Institution A", counts: [1944, 231, 156, 189], mixed: "15.4% mixed" },
      { name: "Institution B", counts: [1038, 323, 349, 918], mixed: "25.6% mixed" },
    ],
    foot: "Institution A: 2,520 sets. Institution B: 2,628 sets. Questions that don't name the institution, all assistants, 4 to 10 Dec 2026, provisional. SEEN Pilot KSA, Dec 2026",
  },
  repeatCallout: { value: "20.6%", text: "of sets of three runs gave mixed answers. A: 15.4%. B: 25.6%." },
} as const;

type Tone = "ink" | "yel";

/* ---------- Icons (stroke icons from the preview) ---------------------- */
const PATHS: Record<string, ReactNode> = {
  q: (<><path d="M4 5h16v11H9l-5 4z" /><path d="M10 9.5a2 2 0 1 1 2.5 2c-.5.2-.5.6-.5 1.2" /><circle cx="12" cy="14.6" r=".4" /></>),
  bot: (<><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" /></>),
  rep: (<><path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2" /><path d="M20 4v5h-5M4 20v-5h5" /></>),
  cal: (<><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></>),
  db: (<><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" /></>),
  tag: (<><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.2" /></>),
  bld: (<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />),
  key: (<><circle cx="8" cy="15" r="4" /><path d="M11 12l9-9M16 7l3 3" /></>),
  star: (<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2-5.5-3-5.5 3 1-6.2L3 9.7l6.2-.9z" />),
  eye: (<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  pick: (<path d="M4 12l5 5L20 6" />),
  hire: (<><rect x="3" y="7" width="18" height="13" /><path d="M8 7V4h8v3M3 13h18" /></>),
  mic: (<><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></>),
  book: (<><path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>),
  page: (<><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h5" /></>),
};
export function SeenIcon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="spk-ic">
      {PATHS[name]}
    </svg>
  );
}

/* ---------- Chart 1: expert questions by assistant --------------------- */
export function ExpertChart() {
  const { scaleMax, groups, foot } = SEEN_DATA.expertChart;
  return (
    <>
      <div className="spk-legend">
        <span><i className="sw yel" />Gemini</span>
        <span><i className="sw ink" />ChatGPT, AI Mode</span>
        <span><i className="sw gap" />Not yet computed</span>
      </div>
      {groups.map((g) => (
        <div key={g.name} role="list" aria-label={g.name}>
          <div className="spk-grp">{g.name}</div>
          {g.rows.map((r) =>
            r.value == null ? (
              <div key={r.name} role="listitem" className="spk-row gap">
                <span>{r.name}</span>
                <div className="spk-track" />
                <span className="spk-val">{r.label}</span>
              </div>
            ) : (
              <div key={r.name} role="listitem" className="spk-row" title={`${r.name}: ${r.value}% (provisional)`}>
                <span>{r.name}</span>
                <div className="spk-track">
                  <div
                    className={`spk-fill ${r.tone as Tone}`}
                    style={{ width: `${Math.max((r.value / scaleMax) * 100, 1.2)}%` }}
                  />
                </div>
                <span className="spk-val">{r.label}</span>
              </div>
            ),
          )}
        </div>
      ))}
      <div className="spk-foot">{foot}</div>
    </>
  );
}

/* ---------- Chart 2: never / once / twice / all three ------------------ */
const SEGS = [
  { name: "Never", cls: "s0" },
  { name: "Once", cls: "s1" },
  { name: "Twice", cls: "s2" },
  { name: "All three", cls: "s3" },
];
export function RepeatChart() {
  const { rows, foot } = SEEN_DATA.repeatChart;
  return (
    <>
      <div className="spk-legend">
        {SEGS.map((s) => (
          <span key={s.name}><i className={`sw ${s.cls}`} />{s.name}</span>
        ))}
      </div>
      {rows.map((r) => {
        const total = r.counts.reduce((a, b) => a + b, 0);
        return (
          <div key={r.name}>
            <div className="spk-s3row">
              <b>{r.name}</b>
              <div className="spk-s3bar" role="img" aria-label={`${r.name}: ${SEGS.map((s, k) => `${s.name} ${r.counts[k].toLocaleString("en-US")}`).join(", ")} of ${total.toLocaleString("en-US")} sets`}>
                {r.counts.map((x, k) => {
                  const p = (x / total) * 100;
                  return (
                    <div
                      key={k}
                      className={`spk-seg ${SEGS[k].cls}`}
                      title={`${SEGS[k].name}: ${x.toLocaleString("en-US")} of ${total.toLocaleString("en-US")} sets (${p.toFixed(1)}%)`}
                      style={{ flex: `${p} 1 0` }}
                    >
                      {p > 8 ? `${Math.round(p)}%` : ""}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="spk-brace">
              <span />
              <span>
                {total.toLocaleString("en-US")} sets · <mark className="spk-mark">{r.mixed}</mark>
              </span>
            </div>
          </div>
        );
      })}
      <div className="spk-foot">{foot}</div>
    </>
  );
}
