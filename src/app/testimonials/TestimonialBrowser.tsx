"use client";

import { useMemo, useState, type ReactNode } from "react";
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

function Chip({ on, n, onClick, children }: { on: boolean; n: number; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" className="tst-filter" aria-pressed={on} disabled={n === 0 && !on} onClick={onClick}>
      {children} <span>{n}</span>
    </button>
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

  return (
    <>
      <div className="tst-bar">
        <div className="tst-row" role="group" aria-label="Filter by type of work">
          <span className="tst-row-l">Type of work</span>
          <Chip on={work === "all"} n={count("all", place)} onClick={() => setWork("all")}>All</Chip>
          {WORK_TYPES.map((w) => <Chip key={w} on={work === w} n={count(w, place)} onClick={() => setWork(w)}>{WORK_LABELS[w]}</Chip>)}
          <Chip on={work === "video"} n={place === "all" ? VIDEO_TESTIMONIALS.length : 0} onClick={() => setWork("video")}>On video</Chip>
        </div>
        <div className="tst-row" role="group" aria-label="Filter by place">
          <span className="tst-row-l">Place</span>
          <Chip on={place === "all"} n={work === "video" ? VIDEO_TESTIMONIALS.length : count(work, "all")} onClick={() => setPlace("all")}>Anywhere</Chip>
          {PLACES.map((p) => <Chip key={p} on={place === p} n={count(work, p)} onClick={() => setPlace(p)}>{p}</Chip>)}
        </div>
        <p className="tst-status" aria-live="polite">
          {!filtering
            ? `Showing all ${TESTIMONIALS.length} written testimonials and ${VIDEO_TESTIMONIALS.length} videos.`
            : work === "video"
              ? `Showing ${VIDEO_TESTIMONIALS.length} videos.`
              : `Showing ${shown.length} of ${TESTIMONIALS.length} written testimonials.${place !== "all" ? ` Place means where the client or event was, and is listed for ${located} of them.` : ""}`}
          {filtering && <button type="button" onClick={reset}>Clear filters</button>}
        </p>
      </div>

      {SECTIONS.map((s) => {
        const items = shown.filter((t) => t.group === s.id);
        return (
          <div key={s.id}>
            {items.length > 0 && (
              <section id={s.id} className="tst-sec">
                <h2>{s.h}</h2>
                <p className="tst-sub">{s.p}</p>
                <div className="tst-grid">
                  {items.map((t, i) => <Card key={t.id} t={t} featured={!filtering && s.id === "clients" && i < 3} />)}
                </div>
              </section>
            )}
            {s.id === "clients" && showVideos && (
              <section id="videos" className="tst-sec">
                <h2>On video.</h2>
                <p className="tst-sub">Short clips, recorded by the people themselves.</p>
                <VideoGrid />
              </section>
            )}
          </div>
        );
      })}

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
    </>
  );
}
