"use client";

import { useEffect, useRef, useState } from "react";

/** Short silent film that loops. It plays by itself unless the visitor asked for
 *  reduced motion, and the button always pauses or plays it. */
export function ToolFilm({ slug, label }: { slug: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="ot-film">
      <video ref={ref} muted loop playsInline preload="metadata" poster={`/assets/tools/films/${slug}-poster.webp`} width={1440} height={810} aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={`/assets/tools/films/${slug}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle}>{playing ? "Pause" : "Play"}</button>
    </div>
  );
}
