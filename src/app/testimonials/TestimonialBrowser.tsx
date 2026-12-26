"use client";

import { useMemo, useState, type ReactNode } from "react";
import { GROT, INK, INK15, INK55, PAPER, YEL } from "@/lib/tokens";
import { QUOTES } from "@/data/testimonial-quotes";
import { VIDEO_TESTIMONIALS } from "@/data/video-testimonials";
import { PLACES, TESTIMONIALS, WORK_LABELS, WORK_TYPES, type TestimonialEntry, type TestimonialGroup } from "@/data/testimonials";
import { VideoGrid } from "./VideoGrid";

// Filter bar plus every testimonial. With no filter the page reads in sections
// and the 2008 to 2013 website clients stay folded at the bottom.

type Work = (typeof WORK_TYPES)[number] | "video" | "all";

const SECTIONS: ReadonlyArray<{ id: TestimonialGroup; h: string; p: string }> = [
  { id: "clients", h: "Clients and partners.", p: "SEO, content and digital PR work, most of it done with my team at DMR.agency." },
  { id: "speaking", h: "Speaking and training.", p: "People who booked me, hosted me or sat in the audience." },
  { id: "people", h: "Team, peers and mentors.", p: "People I employed, trained, worked beside or learned from. Each card says which." },
];

const initials = (name: string) => name.split(" ").slice(0, 2).map((w) => w[0]).join("");
const matches = (t: TestimonialEntry, work: Work, place: string) =>
  (work === "all" || (work !== "video" && t.work.includes(work))) && (place === "all" || t.place === place);
const count = (work: Work, place: string) =>
  TESTIMONIALS.filter((t) => matches(t, work, place)).length;

function Card({ t, featured }: { t: TestimonialEntry; featured?: boolean }) {
  return (
    <figure className={featured ? "tst-card tst-card--dark" : "tst-card"}>
      {t.tag && <p className="tst-tag">{t.tag}</p>}
      <div className="tst-text">
        <blockquote className="tst-short">&ldquo;{QUOTES[t.id]}&rdquo;</blockquote>
        {t.full && (
          <details>
            <summary aria-label={`Full testimonial from ${t.name}`}><span className="tst-open">Read it in full</span><span className="tst-close">Show less</span></summary>
            <blockquote>{t.full.map((p, i) => <p key={i}>{i === 0 && "\u201c"}{p}{i === t.full!.length - 1 && "\u201d"}</p>)}</blockquote>
          </details>
        )}
      </div>
      <figcaption>
        {t.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={t.photo} alt="" width={56} height={56} loading="lazy" decoding="async" />
          : <span className="tst-init" aria-hidden="true">{initials(t.name)}</span>}
        <span><b>{t.name}</b>{t.role}<small>{t.source}</small></span>
      </figcaption>
    </figure>
  );
}

// The filter bar copies FilterBar in components/resources/ResourcesClientShell.tsx
// style for style (Irfan, 26 Dec 2026: the two must look exactly alike). Change
// one, change the other. `res-filter-bar`, `px-page` and `chip-scroll` are the
// shared classes for sticky, side padding and sideways scrolling.
const DIM = "rgba(26,20,16,.68)";
// Lines the bar up with the 1240px column on wide screens.
const SIDE = "max(56px, calc((100% - 1240px) / 2))";

function Tab({ on, n, onClick, children }: { on: boolean; n: number; onClick: () => void; children: ReactNode }) {
  const off = n === 0 && !on;
  return (
    <button
      type="button" aria-pressed={on} disabled={off} onClick={onClick}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "11px 14px", border: "none", cursor: off ? "default" : "pointer",
        background: "transparent", opacity: off ? 0.4 : 1,
        fontFamily: GROT, fontWeight: on ? 800 : 600,
        fontSize: 10.5, letterSpacing: "0.18em", textTransform: "uppercase",
        color: on ? INK : INK55,
        borderBottom: on ? `2px solid ${INK}` : "2px solid transparent",
        marginBottom: -2, whiteSpace: "nowrap",
        transition: "color 0.12s, border-color 0.12s",
      }}
    >
      {children}
      <span style={{ fontSize: 8.5, fontWeight: 700, letterSpacing: "0.06em", color: on ? INK : DIM }}>{n}</span>
    </button>
  );
}

function Pill({ on, off, onClick, children }: { on: boolean; off: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button" aria-pressed={on} disabled={off} onClick={onClick}
      style={{
        padding: "5px 12px 6px",
        border: `1px solid ${on ? INK : "rgba(26,20,16,.25)"}`,
        background: on ? YEL : "transparent",
        color: on ? INK : INK55, opacity: off ? 0.4 : 1,
        fontFamily: GROT, fontWeight: on ? 800 : 600,
        fontSize: 9.5, letterSpacing: "0.14em", textTransform: "uppercase",
        cursor: off ? "default" : "pointer", whiteSpace: "nowrap",
        transition: "all 0.12s",
      }}
    >
      {children}
    </button>
  );
}

// With no filter on, each section shows this many cards until "Show all".
const LIMIT = 6;

function Cards({ items, capped, noun }: { items: ReadonlyArray<TestimonialEntry>; capped: boolean; noun: string }) {
  const [open, setOpen] = useState(false);
  const cut = capped && items.length > LIMIT;
  return (
    <>
      <div className="tst-grid">{(cut && !open ? items.slice(0, LIMIT) : items).map((t) => <Card key={t.id} t={t} />)}</div>
      {cut && (
        <button type="button" className="tst-more" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show fewer" : `Show ${items.length - LIMIT} more ${noun}`} <span aria-hidden="true">{open ? "↑" : "↓"}</span>
        </button>
      )}
    </>
  );
}

function VideoBand() {
  return (
    <section id="videos" className="tst-band">
      <div className="tst-in">
        <h2>Hear it <em><span>from them.</span></em></h2>
        <p className="tst-sub">Short clips, recorded by the people themselves.</p>
        <VideoGrid />
      </div>
    </section>
  );
}

export function TestimonialBrowser() {
  const [work, setWork] = useState<Work>("all");
  const [place, setPlace] = useState("all");
  const filtering = work !== "all" || place !== "all";
  const shown = useMemo(() => TESTIMONIALS.filter((t) => matches(t, work, place)), [work, place]);
  const early = shown.filter((t) => t.group === "early");
  const showVideos = place === "all" && (work === "all" || work === "video");
  const located = TESTIMONIALS.filter((t) => t.place).length;
  const reset = () => { setWork("all"); setPlace("all"); };
  const videos = place === "all" ? VIDEO_TESTIMONIALS.length : 0;
  const results = work === "video" ? videos : shown.length + (showVideos ? videos : 0);

  return (
    <>
      <div className="res-filter-bar" style={{ position: "sticky", top: 0, zIndex: 90, marginTop: 44, background: PAPER, borderTop: `1px solid ${INK15}`, borderBottom: `2px solid ${INK}` }}>
        <div
          className="px-page chip-scroll" role="group" aria-label="Filter by type of work"
          style={{ display: "flex", alignItems: "stretch", padding: `0 ${SIDE}`, overflowX: "auto", borderBottom: `1px solid ${INK15}` }}
        >
          <div style={{ display: "flex", alignItems: "center", paddingRight: 20, marginRight: 4, flexShrink: 0, borderRight: `1px solid ${INK15}` }}>
            <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 9, letterSpacing: "0.28em", textTransform: "uppercase", color: DIM }}>Type</span>
          </div>
          <Tab on={work === "all"} n={count("all", place) + videos} onClick={() => setWork("all")}>All testimonials</Tab>
          {WORK_TYPES.map((w) => <Tab key={w} on={work === w} n={count(w, place)} onClick={() => setWork(w)}>{WORK_LABELS[w]}</Tab>)}
          <Tab on={work === "video"} n={videos} onClick={() => setWork("video")}>Videos</Tab>
        </div>
        <div
          className="px-page chip-scroll" role="group" aria-label="Filter by place"
          style={{ display: "flex", alignItems: "center", padding: `8px ${SIDE}`, gap: 7, overflowX: "auto" }}
        >
          <span style={{ fontFamily: GROT, fontWeight: 700, fontSize: 9, letterSpacing: "0.24em", textTransform: "uppercase", color: "rgba(26,20,16,.62)", flexShrink: 0, marginRight: 4 }}>Place</span>
          {PLACES.map((p) => <Pill key={p} on={place === p} off={place !== p && count(work, p) === 0} onClick={() => setPlace(place === p ? "all" : p)}>{p}</Pill>)}
          {filtering && (
            <button
              type="button" onClick={reset}
              style={{
                marginLeft: 4, padding: "4px 10px", background: "transparent", border: "none", color: DIM,
                fontFamily: GROT, fontWeight: 700, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", cursor: "pointer", flexShrink: 0,
              }}
            >
              ✕ Clear
            </button>
          )}
          <span aria-live="polite" style={{ marginLeft: "auto", flexShrink: 0, fontFamily: GROT, fontWeight: 600, fontSize: 9, letterSpacing: "0.14em", textTransform: "uppercase", color: DIM }}>
            {results} result{results !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {place !== "all" && <div className="tst-in"><p className="tst-note">Place means where the client or event was. It is listed for {located} of the {TESTIMONIALS.length} written testimonials.</p></div>}
      {SECTIONS.map((s) => {
        const items = shown.filter((t) => t.group === s.id);
        const split = !filtering && s.id === "clients";
        return (
          <div key={s.id}>
            {items.length > 0 && (
              <section id={s.id} className="tst-in tst-sec">
                <h2>{s.h}</h2>
                <p className="tst-sub">{s.p}</p>
                {split
                  ? <div className="tst-grid">{items.slice(0, 3).map((t) => <Card key={t.id} t={t} featured />)}</div>
                  : <Cards items={items} capped={!filtering} noun="testimonials" />}
              </section>
            )}
            {s.id === "clients" && showVideos && <VideoBand />}
            {split && (
              <section className="tst-in tst-sec">
                <h2>More from clients.</h2>
                <p className="tst-sub">SEO, content, digital PR and one to one advice.</p>
                <Cards items={items.slice(3)} capped noun="clients" />
              </section>
            )}
          </div>
        );
      })}

      <div className="tst-in">
      {early.length > 0 && (filtering ? (
        <section className="tst-sec">
          <h2>Earlier website and software clients.</h2>
          <p className="tst-sub">Projects from 2008 to 2013.</p>
          <div className="tst-grid">{early.map((t) => <Card key={t.id} t={t} />)}</div>
        </section>
      ) : (
        <details className="tst-early">
          <summary>Earlier website and software clients, 2008 to 2013 ({early.length})</summary>
          <div className="tst-grid">{early.map((t) => <Card key={t.id} t={t} />)}</div>
        </details>
      ))}
      </div>
    </>
  );
}
