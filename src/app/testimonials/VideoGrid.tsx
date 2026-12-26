"use client";

import { useState } from "react";
import { VIDEO_TESTIMONIALS } from "@/data/video-testimonials";

// Shows YouTube's thumbnail and only loads the player on click, so seven
// players do not slow the page down.
export function VideoGrid() {
  const [playing, setPlaying] = useState<string | null>(null);
  return (
    <div className="tst-grid tst-videos">
      {VIDEO_TESTIMONIALS.map((v) => (
        <figure key={v.id} className="tst-video">
          <div className="tst-frame">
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
                <span className="tst-play" aria-hidden="true">▶</span>
                <span className="tst-len" aria-hidden="true">{v.length}</span>
              </button>
            )}
          </div>
          <figcaption><b>{v.name}</b>{v.role}</figcaption>
        </figure>
      ))}
    </div>
  );
}
