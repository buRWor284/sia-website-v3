"use client";

// The EMOS curriculum page (/resources/emoscurriculum) and the podcast block it
// shares with /resources. The list of guides itself is in components/guides.

import { PressSection } from "./PressSection";
import { getCardHref, isComingSoon, isExternal } from "./links";
import { CONTENT, LIVE_CONTENT, type ContentItem, type InteractiveContent } from "./resources-content";
import { GROT, INK, INK15, INK55, INK70, PAPER, PAPER2, SERIF, YEL } from "@/lib/tokens";

// ─────────────────────────────────────────────────────────────────────────────
// PODCAST TEASER
// ─────────────────────────────────────────────────────────────────────────────

export function PodcastTeaser({ episodeCount }: { episodeCount: number }) {
  return (
    <section
      id="res-podcast"
      style={{ background: INK, color: PAPER, padding: "70px 56px", borderTop: `3px solid ${YEL}` }}
    >
      {/* Section mast (dark) */}
      <div style={{ marginBottom: 44 }}>
        <div style={{ borderTop: "1px solid rgba(241,235,222,.5)" }}><div style={{ marginTop: 3, borderTop: "3px solid rgba(241,235,222,.5)" }} /></div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "10px 0 7px" }}>
          <span style={{ display: "inline-block", padding: "4px 9px 5px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase" }}>Podcast</span>
          <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(241,235,222,.5)" }}>{episodeCount} episodes</span>
          <div style={{ flex: 1, height: 1, background: "rgba(241,235,222,.25)" }} />
        </div>
        <div style={{ borderTop: "1px solid rgba(241,235,222,.5)" }} />
      </div>

      <div className="res-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
        <div>
          <h2 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(36px,5vw,64px)", lineHeight: 0.96, letterSpacing: "-0.03em", color: PAPER, margin: "0 0 28px" }}>
            The podcast<br /><em style={{ color: YEL }}>archive.</em>
          </h2>
          <p style={{ fontFamily: SERIF, fontSize: 16, lineHeight: 1.65, color: "rgba(241,235,222,.7)", maxWidth: 380, margin: 0 }}>
            {episodeCount} episodes on entrepreneurship and marketing. New season coming soon.
          </p>
        </div>
        <div>
          <div style={{ fontFamily: GROT, fontWeight: 700, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(241,235,222,.6)", marginBottom: 14 }}>Browse the archive</div>
          <p style={{ fontFamily: SERIF, fontSize: 15.5, lineHeight: 1.65, color: "rgba(241,235,222,.7)", margin: "0 0 28px" }}>Tactics, case studies, and conversations with founders and marketing leaders.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="/podcast" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 20px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }}>Go to the Podcast →</a>
            {[{ name: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/syed-irfan-ajmal/id1347540466" }, { name: "Spotify", href: "https://open.spotify.com/show/4ZUfaOaYVckXQ7Q9JnMS92" }].map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 20px", background: "transparent", color: "rgba(241,235,222,.7)", border: "1px solid rgba(241,235,222,.35)", fontFamily: GROT, fontWeight: 700, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none" }}>{p.name} ↗</a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// GUIDED PIPELINE VIEW — "The EMOS Curriculum"
// ─────────────────────────────────────────────────────────────────────────────

type StepStatus = "live" | "free" | "platform" | "soon" | "method";

interface PipeStep {
  n: string;
  label: string;
  tool: string;
  cap: string;
  status: StepStatus;
  contentId?: string;
  href?: string;
  week: string;
}

const GP_GREEN = "#3e6b45";
const GP_AMBER = "#d99211";

const STATUS_META: Record<StepStatus, { label: string; bg: string; fg: string; border: string }> = {
  live: { label: "Live", bg: GP_GREEN, fg: "#fff", border: GP_GREEN },
  free: { label: "Free", bg: "transparent", fg: INK, border: INK },
  platform: { label: "Inside EMOS Platform", bg: INK, fg: PAPER, border: INK },
  soon: { label: "Coming soon", bg: GP_AMBER, fg: "#fff", border: GP_AMBER },
  method: { label: "Method", bg: "transparent", fg: INK55, border: INK15 },
};

function StatusPill({ status }: { status: StepStatus }) {
  const m = STATUS_META[status];
  return (
    <span style={{ fontFamily: GROT, fontSize: 9, fontWeight: 800, letterSpacing: ".1em", textTransform: "uppercase", padding: "2px 7px", background: m.bg, color: m.fg, border: `1px solid ${m.border}`, whiteSpace: "nowrap" }}>
      {m.label}
    </span>
  );
}

const PHASE1: PipeStep[] = [
  { n: "1", label: "Catch the right query", tool: "QuerySniper", cap: "Real-time monitoring of journalist queries that match your expertise.", status: "soon", week: "EMOS Wk 1 + 4" },
  { n: "2", label: "Write to the method", tool: "Journo Outreach Checklist", cap: "QA your pitch against the 7-step method + 32-point checklist.", status: "free", contentId: "kit-journo", week: "EMOS Wk 2" },
  { n: "3", label: "Score & sharpen", tool: "PressIQ", cap: "Automated pitch score on the 32-point + EMOS rubric — the 3 fixes that move it most.", status: "free", contentId: "tool-pressiq", week: "EMOS Wk 2" },
  { n: "4", label: "Track to coverage", tool: "CoverageIQ", cap: "Log every pitch, follow-up, and outcome. The tracking spreadsheet, productized.", status: "free", href: "/tools/coverageiq", week: "EMOS Wk 3" },
];

const PHASE2: PipeStep[] = [
  { n: "5", label: "Find the story first", tool: "SignalIQ", cap: "Surfaces breaking stories and coverage gaps before the press piles in.", status: "free", contentId: "tool-signaliq", week: "EMOS Wk 4 → P2" },
  { n: "6", label: "Build the linkable asset", tool: "AssetIQ", cap: "Turns a SignalIQ opportunity into a linkable asset — report, calculator, or quiz — with a 6-step builder engine.", status: "platform", href: "/tools/assetiq", week: "EMOS Wk 5" },
  { n: "7", label: "Verify before you pitch", tool: "FactCheckIQ", cap: "Runs every claim and stat in the asset through a 10-step verification pipeline before a journalist can poke a hole in it.", status: "soon", href: "/tools/factcheckiq", week: "EMOS Wk 6" },
  { n: "8", label: "Target named journalists", tool: "JournoCollabIQ", cap: "Journalist Beat Matcher — who covers your topic and is most likely to bite.", status: "free", contentId: "tool-journocollabiq", week: "EMOS Wk 7" },
  { n: "9", label: "Launch & compound", tool: "Publish + pitch Tier 1", cap: "Dedicated page, Tier-1 exclusive then Tier-2 release — scored again with PressIQ, tracked again with CoverageIQ, then folded back into the loop.", status: "method", href: "/emos-academy", week: "EMOS Wk 8" },
];

const FOUNDATION_SCIENCE = [
  { name: "Personal Branding 101", id: "play-personal-branding" },
  { name: "Storytelling 101", id: "play-storytelling" },
  { name: "Neuromarketing 101", id: "play-neuromarketing" },
];
const FOUNDATION_CASE = [
  { name: "Authority ROI Calculator", id: "calc-authority" },
  { name: "Founder Press Readiness", id: "quiz-founder-press" },
  { name: "Personal Brand Strength", id: "quiz-personal-brand" },
];

// Everything already surfaced elsewhere in the guided view (Foundation chips +
// both pipeline phases + the adjacent PartnerCollabIQ card) is excluded here,
// so this list can't go stale as CONTENT changes — it's just "what's left."
const GUIDED_VIEW_USED_IDS = new Set<string>([
  ...FOUNDATION_SCIENCE.map((c) => c.id),
  ...FOUNDATION_CASE.map((c) => c.id),
  ...PHASE1.filter((s) => s.contentId).map((s) => s.contentId as string),
  ...PHASE2.filter((s) => s.contentId).map((s) => s.contentId as string),
  "tool-collabiq",
  "tool-coverageiq", // already pipeline step 4
  "tool-assetiq",    // already pipeline step 6
  "tool-factcheckiq", // already pipeline step 7
]);

const RELATED_ASSETS: ContentItem[] = LIVE_CONTENT.filter((c) => !GUIDED_VIEW_USED_IDS.has(c.id));

function resolveStepHref(step: PipeStep): string | null {
  if (step.contentId) {
    const item = CONTENT.find((c) => c.id === step.contentId);
    if (item) return getCardHref(item);
  }
  return step.href ?? null;
}

function PipeStepRow({ step, accent }: { step: PipeStep; accent: "ink" | "yel" }) {
  const href = resolveStepHref(step);
  const inner = (
    <>
      <div className="gp-num" style={{ background: accent === "yel" ? YEL : "transparent" }}>{step.n}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="gp-step-label">{step.label}</div>
        <div className="gp-step-tool">{step.tool}{href ? <span className="gp-arrow"> ↗</span> : null}</div>
        <div className="gp-step-cap">{step.cap}</div>
        <div className="gp-step-meta"><StatusPill status={step.status} /><span className="gp-week">{step.week}</span></div>
      </div>
    </>
  );
  return href
    ? <a className="gp-step gp-step-link" href={href}>{inner}</a>
    : <div className="gp-step">{inner}</div>;
}

function AdjacentToolCard({ id }: { id: string }) {
  const item = CONTENT.find((c) => c.id === id);
  if (!item || item.type !== "tool") return null;
  const t = item as InteractiveContent;
  const href = getCardHref(item);
  return (
    <a className="gp-adj-card" href={href ?? undefined}>
      <div className="gp-adj-badge">Also public · not part of this pipeline</div>
      <div className="gp-adj-title">{t.title}</div>
      <div className="gp-adj-blurb">{t.sub}</div>
      <span className="gp-adj-cta">{t.cta} ↗</span>
    </a>
  );
}

function FoundationChip({ name, id }: { name: string; id: string }) {
  const item = CONTENT.find((c) => c.id === id);
  const href = item ? getCardHref(item) : null;
  const soon = item ? isComingSoon(item) : false;
  const body = (
    <>
      <span>{name}</span>
      <span className="gp-chip-tag">{soon ? "Soon" : href ? "Open ↗" : ""}</span>
    </>
  );
  return href
    ? <a className="gp-chip gp-chip-link" href={href}>{body}</a>
    : <div className="gp-chip">{body}</div>;
}

function GuidedPipeline() {
  return (
    <section style={{ background: PAPER }}>
      <style>{`
        .gp-wrap{ max-width:860px; margin:0 auto; padding:56px clamp(20px,5vw,64px) 32px; }
        .gp-head{ border-bottom:2px solid ${INK}; padding-bottom:24px; margin-bottom:40px; }
        .gp-kicker{ font-family:${GROT}; font-weight:800; font-size:10px; letter-spacing:.28em; text-transform:uppercase; color:${INK55}; }
        .gp-title{ font-family:${SERIF}; font-weight:700; font-size:clamp(30px,4vw,44px); line-height:1.02; margin:10px 0 10px; letter-spacing:-.015em; color:${INK}; }
        .gp-sub{ font-family:${SERIF}; font-size:17px; color:${INK70}; margin:0; max-width:62ch; line-height:1.6; }
        .gp-ladder{ margin-top:20px; background:${PAPER2}; border-left:3px solid ${YEL}; padding:12px 16px; font-family:${GROT}; font-size:11px; letter-spacing:.03em; color:${INK70}; }
        .gp-ladder b{ color:${INK}; }
        .gp-ladder span{ color:${INK}; font-weight:700; border-bottom:2px solid ${YEL}; }
        .gp-section-break{ display:flex; align-items:center; gap:14px; margin:48px 0 28px; }
        .gp-section-break-label{ font-family:${GROT}; font-weight:800; font-size:9px; letter-spacing:.28em; text-transform:uppercase; color:${INK55}; white-space:nowrap; }
        .gp-section-break-line{ flex:1; height:1px; background:${INK15}; }
        .gp-foundation{ display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:0; }
        .gp-found-grp{ background:${PAPER2}; border:1px solid ${INK15}; padding:20px 22px; }
        .gp-found-label{ font-family:${GROT}; font-weight:800; font-size:9px; letter-spacing:.18em; text-transform:uppercase; color:${INK55}; margin-bottom:12px; }
        .gp-chips{ display:flex; flex-direction:column; }
        .gp-chip{ display:flex; justify-content:space-between; align-items:center; gap:8px; font-family:${SERIF}; font-size:16px; padding:11px 0; border-bottom:1px solid ${INK15}; color:${INK}; text-decoration:none; }
        .gp-chip:last-child{ border-bottom:none; }
        .gp-chip-link:hover .gp-chip-tag{ text-decoration:underline; }
        .gp-chip-tag{ font-family:${GROT}; font-size:9px; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:${INK55}; white-space:nowrap; }
        .gp-phases{ display:grid; grid-template-columns:1fr; gap:24px; }
        .gp-panel{ border:1px solid ${INK}; background:${PAPER}; }
        .gp-panel-head{ padding:20px 24px; border-bottom:1px solid ${INK}; }
        .gp-panel-reactive .gp-panel-head{ background:${INK}; }
        .gp-panel-reactive .gp-panel-n, .gp-panel-reactive .gp-panel-t{ color:${PAPER}; }
        .gp-panel-reactive .gp-panel-w{ color:rgba(250,250,250,.6); }
        .gp-panel-proactive .gp-panel-head{ background:${YEL}; }
        .gp-panel-n{ font-family:${GROT}; font-weight:800; font-size:9px; letter-spacing:.24em; text-transform:uppercase; opacity:.75; }
        .gp-panel-t{ font-family:${SERIF}; font-weight:700; font-size:24px; line-height:1.05; margin-top:4px; color:${INK}; }
        .gp-panel-w{ font-family:${GROT}; font-size:10px; letter-spacing:.06em; text-transform:uppercase; margin-top:6px; color:${INK55}; }
        .gp-panel-body{ padding:8px 24px 20px; }
        .gp-step{ display:flex; gap:16px; padding:20px 0; border-bottom:1px solid ${INK15}; text-decoration:none; color:${INK}; }
        .gp-step:last-child{ border-bottom:none; padding-bottom:4px; }
        .gp-step-link{ cursor:pointer; }
        .gp-step-link:hover .gp-step-tool{ text-decoration:underline; }
        .gp-num{ flex-shrink:0; width:30px; height:30px; border:1px solid ${INK}; border-radius:50%; display:flex; align-items:center; justify-content:center; font-family:${GROT}; font-weight:800; font-size:12px; color:${INK}; margin-top:2px; }
        .gp-step-label{ font-family:${GROT}; font-weight:800; font-size:9.5px; letter-spacing:.13em; text-transform:uppercase; color:${INK55}; }
        .gp-step-tool{ font-family:${SERIF}; font-weight:700; font-size:20px; line-height:1.2; margin:3px 0 6px; color:${INK}; }
        .gp-arrow{ font-family:${GROT}; font-size:13px; color:${INK55}; }
        .gp-step-cap{ font-family:${SERIF}; font-size:14.5px; color:${INK70}; line-height:1.5; }
        .gp-step-meta{ display:flex; flex-wrap:wrap; gap:6px; align-items:center; margin-top:10px; }
        .gp-week{ font-family:${GROT}; font-size:9.5px; letter-spacing:.04em; color:${INK55}; border:1px solid ${INK15}; padding:2px 7px; }
        .gp-loop{ margin-top:28px; border:1px dashed ${INK}; background:${PAPER2}; padding:16px 20px; font-family:${GROT}; font-size:11.5px; letter-spacing:.04em; color:${INK70}; }
        .gp-loop b{ color:${INK}; }
        .gp-cta{ margin-top:20px; background:${INK}; color:${PAPER}; padding:24px 24px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap; text-decoration:none; }
        .gp-cta .gp-cta-txt{ font-family:${SERIF}; font-size:19px; font-weight:700; }
        .gp-cta em{ color:${YEL}; font-style:italic; }
        .gp-cta-btn{ font-family:${GROT}; font-weight:800; font-size:11px; letter-spacing:.14em; text-transform:uppercase; background:${YEL}; color:${INK}; padding:13px 20px; white-space:nowrap; }
        .gp-adj-card{ display:block; margin-top:24px; border:1px solid ${INK15}; background:${PAPER2}; padding:18px 22px; text-decoration:none; }
        .gp-adj-badge{ font-family:${GROT}; font-weight:800; font-size:8.5px; letter-spacing:.16em; text-transform:uppercase; color:${INK55}; margin-bottom:8px; }
        .gp-adj-title{ font-family:${SERIF}; font-weight:700; font-size:18px; color:${INK}; }
        .gp-adj-blurb{ font-family:${SERIF}; font-style:italic; font-size:13.5px; color:${INK70}; margin-top:4px; }
        .gp-adj-cta{ display:inline-block; margin-top:10px; font-family:${GROT}; font-weight:800; font-size:9.5px; letter-spacing:.12em; text-transform:uppercase; color:${INK}; }
        .gp-related{ margin-top:40px; }
        .gp-related-label{ font-family:${GROT}; font-weight:800; font-size:9px; letter-spacing:.22em; text-transform:uppercase; color:${INK55}; margin-bottom:14px; }
        .gp-related-scroll{ display:flex; gap:1px; overflow-x:auto; background:${INK15}; border:1px solid ${INK15}; }
        .gp-related-card{ flex:0 0 200px; background:${PAPER}; padding:14px 16px 16px; text-decoration:none; }
        .gp-related-badge{ font-family:${GROT}; font-weight:700; font-size:7.5px; letter-spacing:.14em; text-transform:uppercase; color:${INK55}; }
        .gp-related-title{ font-family:${SERIF}; font-weight:700; font-size:14.5px; line-height:1.25; color:${INK}; margin-top:6px; }
        @media (max-width:600px){ .gp-foundation{ grid-template-columns:1fr; } }
      `}</style>

      <div className="gp-wrap">
        <div className="gp-head">
          <div className="gp-kicker">A guided view · Organised by the EMOS Academy curriculum</div>
          <h2 className="gp-title">The EMOS Academy curriculum, tool by tool</h2>
          <p className="gp-sub">This view maps the free tools to the <b>EMOS Academy</b> curriculum, so you can see how they fit together. Start with the <b>Foundation</b> — the science first, then the case for earned media — then work the <b>Reactive</b> and <b>Proactive</b> phases below. Each tool is a free, self-serve taste of one EMOS module; the full EMOS Academy program sequences them with you. Just want the tools on their own? <a href="/tools" style={{ color: INK, fontWeight: 700, textDecoration: "underline" }}>See all tools</a>.</p>
          <div className="gp-ladder"><b>Access</b> — every tool gives a taste <span>free</span>, more when you <span>join the newsletter</span>, and the full tool <span>inside EMOS</span>.</div>
        </div>

        <div className="gp-foundation">
          <div className="gp-found-grp">
            <div className="gp-found-label">Foundation · The science</div>
            <div className="gp-chips">{FOUNDATION_SCIENCE.map((c) => <FoundationChip key={c.id} name={c.name} id={c.id} />)}</div>
          </div>
          <div className="gp-found-grp">
            <div className="gp-found-label">Foundation · Make the case</div>
            <div className="gp-chips">{FOUNDATION_CASE.map((c) => <FoundationChip key={c.id} name={c.name} id={c.id} />)}</div>
          </div>
        </div>

        <div className="gp-section-break">
          <span className="gp-section-break-label">The Pipeline</span>
          <div className="gp-section-break-line" />
          <span className="gp-section-break-label">9 Steps</span>
        </div>

        <div className="gp-phases">
          <div className="gp-panel gp-panel-reactive">
            <div className="gp-panel-head">
              <div className="gp-panel-n">Phase 1</div>
              <div className="gp-panel-t">Reactive — Get Quoted</div>
              <div className="gp-panel-w">Sprint · Weeks 1–4 · respond to journalists</div>
            </div>
            <div className="gp-panel-body">{PHASE1.map((s) => <PipeStepRow key={s.n} step={s} accent="ink" />)}</div>
          </div>
          <div className="gp-panel gp-panel-proactive">
            <div className="gp-panel-head">
              <div className="gp-panel-n">Phase 2</div>
              <div className="gp-panel-t">Proactive — Make the News</div>
              <div className="gp-panel-w">Intensive · Weeks 5–8 · create the story</div>
            </div>
            <div className="gp-panel-body">{PHASE2.map((s) => <PipeStepRow key={s.n} step={s} accent="yel" />)}</div>
          </div>
        </div>

        <div className="gp-loop">↻ &nbsp;<b>Reused, not new</b> — Phase 2 leans on the same PressIQ scoring and CoverageIQ tracking from Phase 1 for its own pitches; they&rsquo;re not one-phase tools, just introduced once.</div>

        <div className="gp-loop">↻ &nbsp;<b>The compounding loop</b> — every placement becomes credibility that makes the next pitch easier.</div>

        <AdjacentToolCard id="tool-collabiq" />

        {RELATED_ASSETS.length > 0 && (
          <div className="gp-related">
            <div className="gp-related-label">Related assets · Calculators, quizzes, kits &amp; infographics not in this pipeline</div>
            <div className="gp-related-scroll">
              {RELATED_ASSETS.map((item) => {
                const href = getCardHref(item);
                const inner = (
                  <>
                    <div className="gp-related-badge">{item.badge}</div>
                    <div className="gp-related-title">{item.title}</div>
                  </>
                );
                return href ? (
                  <a key={item.id} className="gp-related-card" href={href} target={isExternal(item) ? "_blank" : undefined} rel={isExternal(item) ? "noopener noreferrer" : undefined}>
                    {inner}
                  </a>
                ) : (
                  <div key={item.id} className="gp-related-card" style={{ opacity: 0.6 }}>{inner}</div>
                );
              })}
            </div>
          </div>
        )}

        <a className="gp-cta" href="/emos-academy">
          <span className="gp-cta-txt">Try the pieces free. <em>Want the whole sequence, done with you?</em></span>
          <span className="gp-cta-btn">Explore EMOS Academy →</span>
        </a>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN EXPORT
// ─────────────────────────────────────────────────────────────────────────────

export function ResourcesClientShell({ episodeCount }: { episodeCount: number }) {
  return (
    <>
      <GuidedPipeline />
      <PodcastTeaser episodeCount={episodeCount} />
      <PressSection />
    </>
  );
}
