import type { Metadata } from "next";
import Link from "next/link";
import { Colophon } from "@/components/bureau";
import { PageSchema } from "@/lib/seo/page-schema";
import {
  ANCHOR_STAT,
  CALENDAR,
  CLOSING,
  HOME_READ,
  HOME_TEST,
  HOW_TO_READ,
  INSIGHTS,
  PAGE_NAME,
  SEARCH_READ,
  SIGNALS,
  SRC_GROUPS,
  TRENDS,
  TRENDS_END,
  TRENDS_LABEL,
  TRENDS_MONTHS,
  TREND_SEARCHES,
  WINDOW,
  fmt,
  fmtMonth,
  times,
  trendPeak,
  type CultureSignal,
} from "./content";
import { CultureDial } from "./CultureDial";
import "./ksa-culture-radar.css";

// Public since 2026-12-24 (was the hidden /decoding-saudi, which redirects
// here). Dated snapshot, NOT live: never tag it "Live". Every number comes from
// content.ts or is calculated from it; do not type figures into this file.
const DESCRIPTION =
  "Ten Saudi sport and entertainment topics compared in the English and Arabic press, with sourced facts and what each one means for a brand.";

export const metadata: Metadata = {
  title: `${PAGE_NAME}: Saudi Sport and Entertainment, English and Arabic Press`,
  description: DESCRIPTION,
  alternates: { canonical: "/ksa-culture-radar" },
  openGraph: {
    title: `${PAGE_NAME} · Syed Irfan Ajmal`,
    description: "Football is an Arabic story. Formula 1 is an English one. Ten sport and entertainment topics, English and Arabic press compared.",
    url: "/ksa-culture-radar",
  },
};

/** Paired horizontal bars, English and Arabic, same window, log scale so the
 *  small topics stay visible. Every real count is printed beside its bar. An
 *  Arabic phrase that has not been checked draws as a dashed outline. */
function VolumeChart({ signals }: { signals: CultureSignal[] }) {
  const rows = [...signals].sort((a, b) => Math.max(b.press.en, b.press.ar ?? 0) - Math.max(a.press.en, a.press.ar ?? 0));
  const W = 900;
  const barH = 13;
  const rowH = barH * 2 + 2;
  const gap = 10;
  const top = 6;
  const H = top + rows.length * (rowH + gap);
  const labelW = 186;
  const valueW = 92;
  const barAreaW = W - labelW - valueW - 14;
  const maxN = Math.max(...rows.map((r) => Math.max(r.press.en, r.press.ar ?? 0)), 1);
  const X = (n: number) => (Math.log10(n + 1) / Math.log10(maxN + 1)) * barAreaW;
  return (
    <div className="dsg-chart">
      <div className="dsg-split-legend dsg-chart-legend">
        <span>
          <i className="dsg-sw en" /> English articles
        </span>
        <span>
          <i className="dsg-sw ar" /> Arabic articles
        </span>
        <span>
          <i className="dsg-sw pending" /> Arabic phrase not checked yet
        </span>
      </div>
      <div className="dsg-chart-scroll" tabIndex={0} role="region" aria-label="Article counts by topic">
        <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Paired bar chart of English and Arabic article counts for ten Saudi topics, ${WINDOW.label}, log scale. The counts are printed beside each bar.`}
      >
        {rows.map((r, i) => {
          const y = top + i * (rowH + gap);
          const en = r.press.en;
          const ar = r.press.ar;
          const enW = Math.max(X(en), 3);
          const arW = ar === undefined ? 0 : Math.max(X(ar), 3);
          return (
            <g key={r.id}>
              <text x={labelW - 10} y={y + rowH / 2 + 4} textAnchor="end" className={"dsg-chart-label" + (r.thin ? " weak" : "")}>
                {r.name}
              </text>
              <rect x={labelW} y={y} width={barAreaW} height={rowH} fill="var(--color-paper-2)" />
              <rect x={labelW} y={y} width={enW} height={barH} fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth={1} />
              <text x={labelW + enW + 6} y={y + barH - 3} className="dsg-chart-val">
                {en.toLocaleString("en-US")} EN
              </text>
              {ar === undefined ? (
                <text x={labelW + 6} y={y + barH * 2 - 2} className="dsg-chart-val muted">
                  no Arabic phrase tracked
                </text>
              ) : (
                <>
                  <rect
                    x={labelW}
                    y={y + barH + 2}
                    width={arW}
                    height={barH}
                    fill={r.press.arChecked ? "var(--color-ink)" : "none"}
                    stroke="var(--color-ink)"
                    strokeWidth={1}
                    strokeDasharray={r.press.arChecked ? undefined : "3 2"}
                  />
                  <text x={labelW + arW + 6} y={y + barH * 2 - 2} className="dsg-chart-val">
                    {ar.toLocaleString("en-US")} AR{r.press.arChecked ? "" : " (not checked)"}
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
      </div>
      <p className="dsg-chart-note">
        {WINDOW.label}. The scale is compressed so small topics stay visible, so compare the printed numbers, not the
        bar lengths.
      </p>
    </div>
  );
}

/** "Arabic 2.4x": which language leads, and by how much. */
function ratioLabel(en: number, ar: number): string {
  return ar >= en ? `Arabic ${times(ar, en)}x` : `English ${times(en, ar)}x`;
}

/** English against Arabic, one bar, both counts from the same window. */
function SplitBar({ s }: { s: CultureSignal }) {
  const { en, ar = 0 } = s.press;
  const enPct = Math.round((en / (en + ar)) * 100);
  return (
    <div className="dsg-split">
      <div className="dsg-split-bar">
        <span className="dsg-split-en" style={{ width: `${enPct}%` }} />
        <span className="dsg-split-ar" style={{ width: `${100 - enPct}%` }} />
      </div>
      <div className="dsg-split-legend">
        <span>
          <i className="dsg-sw en" /> {fmt(en)} English
        </span>
        <span>
          <i className="dsg-sw ar" /> {fmt(ar)} Arabic
        </span>
      </div>
    </div>
  );
}

/** Google Trends, monthly, one line per language. The two lines use different
 *  scales (see § 05), so only their shapes compare. */
function Sparkline({ id }: { id: string }) {
  const t = TRENDS[id];
  if (!t) return null;
  const W = 420;
  const H = 72;
  const padX = 4;
  const padTop = 6;
  const padBot = 14;
  const n = TRENDS_MONTHS.length;
  const x = (i: number) => padX + (i / (n - 1)) * (W - padX * 2);
  const y = (v: number) => padTop + (1 - v / 100) * (H - padTop - padBot);
  const path = (vals: number[]) => vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const years = TRENDS_MONTHS.map((m, i) => ({ m, i })).filter(({ m }) => m.endsWith("-01"));
  const enPk = trendPeak(t.en);
  const arPk = trendPeak(t.ar);
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="dsg-spark"
      role="img"
      aria-label={`Google Trends monthly search interest in Saudi Arabia, Sep 2023 to Dec 2026, for ${t.enTerm} (English, peak ${enPk.val} in ${fmtMonth(enPk.month)}) and ${t.arTerm} (Arabic, peak ${arPk.val} in ${fmtMonth(arPk.month)}).`}
    >
      <line x1={padX} x2={W - padX} y1={y(0)} y2={y(0)} stroke="var(--color-ink-15)" strokeWidth={1} />
      {years.map(({ m, i }) => (
        <g key={m}>
          <line x1={x(i)} x2={x(i)} y1={padTop} y2={y(0)} stroke="var(--color-ink-15)" strokeWidth={1} strokeDasharray="2 3" />
          <text x={x(i)} y={H - 2} className="dsg-spark-tick" textAnchor="middle">
            {m.slice(0, 4)}
          </text>
        </g>
      ))}
      <polyline points={path(t.ar)} fill="none" stroke="var(--color-ink)" strokeWidth={1.5} strokeLinejoin="round" />
      <polyline points={path(t.en)} fill="none" stroke="var(--color-yellow)" strokeWidth={2} strokeLinejoin="round" />
      <circle cx={x(t.ar.indexOf(arPk.val))} cy={y(arPk.val)} r={2.6} fill="var(--color-ink)" />
      <circle cx={x(t.en.indexOf(enPk.val))} cy={y(enPk.val)} r={2.6} fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth={1} />
    </svg>
  );
}

/** Search interest inside a card, for the five topics we have an export for. */
function TrendBlock({ id }: { id: string }) {
  const t = TRENDS[id];
  if (!t) return null;
  const enPk = trendPeak(t.en);
  const arPk = trendPeak(t.ar);
  if (enPk.val === 0 || arPk.val === 0) return null; // no usable data under that name; § 05 says so
  const q = TREND_SEARCHES[id];
  return (
    <div className="dsg-trend">
      <div className="dsg-trend-head">
        <span className="dsg-scaps">Google searches in Saudi Arabia, to {TRENDS_END}</span>
      </div>
      <Sparkline id={id} />
      <div className="dsg-trend-chips">
        <span className="dsg-chip">
          <i className="dsg-sw en" />
          English peak: {fmtMonth(enPk.month)}
        </span>
        <span className="dsg-chip ar">
          <i className="dsg-sw ar" />
          Arabic peak: {fmtMonth(arPk.month)}
        </span>
      </div>
      {q ? (
        <p className="dsg-trend-q">
          <b>Top {q.lang === "AR" ? "Arabic" : "English"} searches.</b> {q.lead}
          {q.queries.map((item, i) => (
            <span key={item.q}>
              {i > 0 ? ", " : ""}
              <span className="dsg-q" dir={q.lang === "AR" ? "rtl" : undefined}>
                &ldquo;{item.q}&rdquo;
              </span>
            </span>
          ))}
          .
        </p>
      ) : null}
    </div>
  );
}

/** Which language leads. Topics too thin to compare say so instead. */
function StatusChip({ s }: { s: CultureSignal }) {
  const { en, ar } = s.press;
  if (s.thin || ar === undefined) return <span className="dsg-chip weak">too few to compare</span>;
  return <span className={"dsg-chip" + (ar > en ? " ar-flag" : "")}>{ratioLabel(en, ar)}</span>;
}

function SourceLinks({ links }: { links: { t: string; u: string }[] }) {
  if (links.length === 0) return null;
  return (
    <div className="dsg-card-srcs">
      {links.map((src) => (
        <a key={src.u} href={src.u} target="_blank" rel="noopener noreferrer">
          {src.t} ↗
        </a>
      ))}
    </div>
  );
}

function SignalCard({ s }: { s: CultureSignal }) {
  return (
    <div className="dsg-card">
      <div className="dsg-card-head">
        <div>
          <div className="dsg-card-name">{s.name}</div>
          <div className="dsg-card-ar" lang="ar">{s.ar}</div>
        </div>
        <div className="dsg-counts">
          <StatusChip s={s} />
        </div>
      </div>
      <SplitBar s={s} />
      <p className="dsg-card-lead">
        <span className="dsg-scaps">For brands</span>
        {s.forBrands}
      </p>
      <p className="dsg-card-demand">{s.facts}</p>
      <SourceLinks links={s.sources} />
      {s.note ? (
        <p className="dsg-card-note">
          <b>Read with care.</b> {s.note}
        </p>
      ) : null}
      <TrendBlock id={s.id} />
    </div>
  );
}

/** One row each for topics with too few articles to compare. */
function WatchList({ items }: { items: CultureSignal[] }) {
  const most = Math.max(...items.flatMap((s) => [s.press.en, s.press.ar ?? 0]));
  return (
    <div className="dsg-watch">
      <div className="dsg-watch-head">
        <span className="dsg-scaps">Watch list</span>
        <span className="dsg-watch-note">
          {most} articles or fewer in either language: too few to compare
        </span>
      </div>
      {items.map((s) => (
        <div className="dsg-watch-row" key={s.id}>
          <div className="dsg-watch-name">
            <div className="dsg-card-name">{s.name}</div>
            {s.ar ? (
              <div className="dsg-card-ar" lang="ar">
                {s.ar}
              </div>
            ) : null}
          </div>
          <div className="dsg-watch-counts">
            <span>
              <i className="dsg-sw en" /> {s.press.en} English
            </span>
            <span>
              {s.press.ar === undefined ? (
                "no Arabic phrase tracked"
              ) : (
                <>
                  <i className={"dsg-sw " + (s.press.arChecked ? "ar" : "pending")} /> {s.press.ar} Arabic
                  {s.press.arChecked ? "" : ", not checked"}
                </>
              )}
            </span>
          </div>
          <div className="dsg-watch-body">
            <p>{s.forBrands}</p>
            <SourceLinks links={s.sources} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** § 04: the same events, at home and abroad. */
function HomeTable() {
  return (
    <div className="dsg-home-wrap" tabIndex={0} role="region" aria-label="English and Arabic articles by event and host city">
      <table className="dsg-home">
        <thead>
          <tr>
            <th scope="col">Event</th>
            <th scope="col">Where</th>
            <th scope="col" className="num">English</th>
            <th scope="col" className="num">Arabic</th>
            <th scope="col">Leads</th>
          </tr>
        </thead>
        <tbody>
          {HOME_TEST.map((r) => (
            <tr key={r.event + r.when} className={r.home ? undefined : "away"}>
              <th scope="row">
                {r.event}
                <span className="dsg-home-when">{r.when}</span>
              </th>
              <td>{r.where}</td>
              <td className="num">{fmt(r.en)}</td>
              <td className="num">{fmt(r.ar)}</td>
              <td>
                <span className={"dsg-chip" + (r.ar > r.en ? " ar-flag" : "")}>{ratioLabel(r.en, r.ar)}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Mast({ n, title, right, first }: { n: string; title: string; right?: string; first?: boolean }) {
  return (
    <div className="dsg-mast" style={first ? undefined : { marginTop: 48 }}>
      <span className="dsg-pill">§ {n}</span>
      <h2 className="dsg-h3">{title}</h2>
      {right ? <span className="dsg-freshness">{right}</span> : null}
    </div>
  );
}

export default function KsaCultureRadarPage() {
  const cards = SIGNALS.filter((s) => !s.thin);
  const watch = SIGNALS.filter((s) => s.thin);
  const totalEn = SIGNALS.reduce((sum, s) => sum + s.press.en, 0);
  const totalAr = SIGNALS.reduce((sum, s) => sum + (s.press.ar ?? 0), 0);
  const arLeads = cards.filter((s) => (s.press.ar ?? 0) > s.press.en);
  const widest = [...arLeads].sort((a, b) => (b.press.ar ?? 0) / b.press.en - (a.press.ar ?? 0) / a.press.en)[0];

  return (
    <>
      <PageSchema path="/ksa-culture-radar" name={PAGE_NAME} description={DESCRIPTION} crumbs={[{ name: PAGE_NAME, path: "/ksa-culture-radar" }]} />
      <main className="dsg-wrap">
        <section className="dsg-hero">
          <div className="dsg-scaps">{PAGE_NAME} · Sport and entertainment · English and Arabic press</div>
          <h1 className="dsg-h1">Football is an Arabic story. Formula 1 is an English one.</h1>
          <p className="dsg-hero-sub">
            Ten topics, {WINDOW.days} days, both languages: {fmt(totalEn)} English articles and {fmt(totalAr)} Arabic.
            The same country makes two different sets of headlines, and a brand that reads only one language misses the
            other.
          </p>
          <p className="dsg-hero-line">Each topic starts with what it means for a brand.</p>
          <p className="dsg-hero-tool">
            Press counts from <Link href="/tools/signaliq/about">SignalIQ</Link>, Irfan&rsquo;s press-monitoring tool.
            Snapshot, {WINDOW.label}.
          </p>
        </section>

        <CultureDial />

        <div className="dsg-double" />

        <Mast n="01" title="Five things that stand out" right="2023 to 2026" first />
        <ol className="dsg-ins">
          {INSIGHTS.map((i) => (
            <li key={i.h}>
              <div className="dsg-ins-num">
                <div className="dsg-stat-val">{i.val}</div>
                <div className="dsg-stat-sub">{i.unit}</div>
              </div>
              <div className="dsg-ins-body">
                <h3 className="dsg-h3">{i.h}</h3>
                <p>{i.t}</p>
                {i.src ? <SourceLinks links={i.src} /> : null}
              </div>
            </li>
          ))}
        </ol>

        <div className="dsg-anchor-row">
          <div className="dsg-anchor">
            <div className="dsg-stat-label">{ANCHOR_STAT.label}</div>
            <div className="dsg-stat-val">{ANCHOR_STAT.val}</div>
            <p className="dsg-anchor-sub">{ANCHOR_STAT.sub}</p>
            <SourceLinks links={ANCHOR_STAT.src} />
          </div>
          <div className="dsg-callout">
            <div className="dsg-scaps">{CALENDAR.label}</div>
            <p>{CALENDAR.lead}</p>
            <ul className="dsg-cal">
              {CALENDAR.items.map((i) => (
                <li key={i.b}>
                  <b>{i.b}</b> {i.t}
                </li>
              ))}
            </ul>
            <SourceLinks links={CALENDAR.src} />
          </div>
        </div>

        <div className="dsg-double" />

        <Mast n="02" title="Main topics and a watch list" right={WINDOW.label} first />
        <div className="dsg-stats four">
          <div className="dsg-stat-cell">
            <div className="dsg-stat-label">English articles</div>
            <div className="dsg-stat-val">{fmt(totalEn)}</div>
            <div className="dsg-stat-sub">all ten topics added together</div>
          </div>
          <div className="dsg-stat-cell">
            <div className="dsg-stat-label">Arabic articles</div>
            <div className="dsg-stat-val">{fmt(totalAr)}</div>
            <div className="dsg-stat-sub">same dates, {times(totalAr, totalEn)} for each English one</div>
          </div>
          <div className="dsg-stat-cell">
            <div className="dsg-stat-label">Arabic leads</div>
            <div className="dsg-stat-val">
              {arLeads.length}
              <span className="dsg-stat-of">/{cards.length}</span>
            </div>
            <div className="dsg-stat-sub">topics with enough coverage to compare</div>
          </div>
          <div className="dsg-stat-cell">
            <div className="dsg-stat-label">Widest Arabic lead</div>
            <div className="dsg-stat-val">{times(widest.press.ar ?? 0, widest.press.en)}x</div>
            <div className="dsg-stat-sub">
              {widest.name}, {fmt(widest.press.ar ?? 0)} Arabic to {fmt(widest.press.en)} English
            </div>
          </div>
        </div>

        <h3 className="dsg-group-h">Sport</h3>
        <div className="dsg-grid">
          {cards.filter((s) => s.group === "sport").map((s) => (
            <SignalCard s={s} key={s.id} />
          ))}
        </div>
        <h3 className="dsg-group-h">Entertainment</h3>
        <div className="dsg-grid">
          {cards.filter((s) => s.group === "entertainment").map((s) => (
            <SignalCard s={s} key={s.id} />
          ))}
        </div>
        <WatchList items={watch} />

        <Mast n="03" title="All ten topics, side by side" right={WINDOW.label} />
        <VolumeChart signals={SIGNALS} />

        <Mast n="04" title="The home story and the export story" right="Selected months, 2023 to 2026" />
        <div className="dsg-honesty">
          {HOME_READ.map((p) => (
            <p key={p.b}>
              <b>{p.b}</b> {p.t}
            </p>
          ))}
        </div>
        <HomeTable />
        <p className="dsg-chart-note">
          These are the three topics with press history before September 2026. The 2026 Grand Prix is left out because the
          race was cancelled.
        </p>

        <Mast n="05" title="What people search for" right={TRENDS_LABEL} />
        <div className="dsg-attention">
          {SEARCH_READ.points.map((p) => (
            <p key={p.b}>
              <b>{p.b}</b> {p.t}
            </p>
          ))}
          <p>
            <b>How to read the search lines on the cards.</b> {SEARCH_READ.how}
          </p>
          <p>{SEARCH_READ.gap}</p>
          <SourceLinks links={SEARCH_READ.src} />
        </div>

        <Mast n="06" title="How to read these numbers" />
        <div className="dsg-legs">
          {HOW_TO_READ.map((m) => (
            <div className="dsg-leg" key={m.h}>
              <div className="dsg-leg-name">{m.h}</div>
              <p>{m.t}</p>
            </div>
          ))}
        </div>

        <Mast n="07" title={CLOSING.label} />
        <div className="dsg-close">
          <ul>
            {CLOSING.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="dsg-sources">
          <details className="dsg-src-details">
            <summary>
              <span className="dsg-pill">§ 08</span>
              <span className="dsg-scaps">Every source, in one place</span>
            </summary>
            <div className="dsg-src-grid">
              {SRC_GROUPS.map((g) => (
                <div key={g.h}>
                  <h5>{g.h}</h5>
                  {g.links.map((l) =>
                    l.u.startsWith("/") ? (
                      <Link key={l.u} href={l.u}>
                        {l.t}
                      </Link>
                    ) : (
                      <a key={l.u} href={l.u} target="_blank" rel="noopener noreferrer">
                        {l.t} ↗
                      </a>
                    ),
                  )}
                </div>
              ))}
            </div>
          </details>
        </div>
      </main>

      <Colophon />
    </>
  );
}
