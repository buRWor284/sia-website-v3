"use client";

import { useState } from "react";
import "./published-videos.css";

// People Irfan coached to get published, through his earlier course
// SIA Xposure Builder (2017). Used on /emos-academy. Lines describe what each
// person says; they are not quotes, because YouTube's auto-captions are garbled.
// ★ This Azzam Sheikh video is about HuffPost, not SEO. His SEO testimonial is a
// separate, written one. YouTube's old description said otherwise.
const VIDEOS = [
  { id: "PrWazlJctoY", name: "Azzam Sheikh", outlet: "HuffPost", length: "2:28",
    line: "Accepted within a week. He covers the subject line, the story in the pitch, and what it did for his business." },
  { id: "TiTmHiKUDqc", name: "Dinorah Nieves, PhD", outlet: "HuffPost", length: "0:36",
    line: "A life coach on learning what she needed to know, and who she needed to know, to get her work out." },
  { id: "pSMtHy3nCvQ", name: "Anan Tello", outlet: "Thrive Global", length: "0:31",
    line: "On how the course helped her become a Thrive Global columnist." },
] as const;

// Shows YouTube's thumbnail and loads the player only on click.
export function PublishedVideos() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <div className="pv-grid">
      {VIDEOS.map((v) => (
        <figure key={v.id} className="pv-card">
          <div className="pv-frame">
            {playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`}
                title={`Video testimonial from ${v.name}`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button type="button" onClick={() => setPlaying(v.id)} aria-label={`Play video testimonial from ${v.name}, ${v.length}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" />
                <span className="pv-play" aria-hidden="true">▶</span>
                <span className="pv-len" aria-hidden="true">{v.length}</span>
              </button>
            )}
          </div>
          <figcaption>
            <span className="pv-outlet">Published in {v.outlet}</span>
            <b>{v.name}</b>
            <span className="pv-line">{v.line}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
