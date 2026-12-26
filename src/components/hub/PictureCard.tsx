"use client";

import { useState } from "react";
import { ResourceDrawing } from "@/components/resources/ResourceDrawing";
import type { ToolMedia } from "@/components/tools/tool-media";

// The card on /tools and /radars: picture on top (left on phones), yellow or
// black strip, then name, benefit and links.

export interface PictureCardItem {
  id: string;
  /** Sets the colours: yellow strip = free, cream = an EMOS step that is paid or not open yet, black = own tool or radar, dashed = any other tool that is not open yet. */
  look: "free" | "light" | "dashed" | "own" | "radar";
  step?: number;
  label: string;
  name: string;
  /** Bold line: why someone would want it. */
  benefit?: string;
  /** Smaller line: how it works. Hidden on phones. */
  how: string;
  cta: string;
  href: string;
  howItWorksHref?: string;
  /** No picture: the drawing is shown instead. */
  media?: ToolMedia;
}

const LOOK = { free: "", light: " hb-light", dashed: " hb-soon", own: " hb-own", radar: " hb-radar" } as const;

export function Dial({ id }: { id: string }) {
  return <span className="hb-dial"><i /><ResourceDrawing id={id} type="radar" /></span>;
}

export function PictureCard({ c }: { c: PictureCardItem }) {
  const [on, setOn] = useState(false);
  const { media } = c;
  // The moving picture loads and plays only while the card is pointed at with a
  // mouse or reached by keyboard. Never on touch, never with reduced motion.
  const start = () => { if (media?.loop && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setOn(true); };
  const stop = () => setOn(false);

  return (
    // "bc" only switches on the small drawing movements in DRAW_CSS.
    <article
      className={`bc hb-tc${LOOK[c.look]}${media?.cover ? " hb-cover" : ""}`}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") start(); }}
      onPointerLeave={stop}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) start(); }}
      onBlur={stop}
    >
      <a className="hb-tc-pic" href={c.href} tabIndex={-1} aria-hidden="true">
        {media ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={media.still} alt={media.alt} width={640} height={360} loading="lazy" decoding="async" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {on && media.loop && <img src={media.loop} alt="" width={640} height={360} />}
          </>
        ) : (
          <span className="hb-tc-draw">{c.look === "radar" ? <Dial id={c.id} /> : <ResourceDrawing id={c.id} type="tool" />}</span>
        )}
      </a>
      <div className="hb-tc-lab hb-cap"><div>{c.step && <span className="hb-tc-num">{c.step}</span>}{c.label}</div></div>
      <div className="hb-tc-b">
        <h3><a href={c.href} tabIndex={-1}>{c.name}</a></h3>
        {c.benefit && <p className="hb-tc-ben">{c.benefit}</p>}
        <p className="hb-tc-how">{c.how}</p>
        <div className="hb-tc-l hb-cap">
          <a href={c.href} aria-label={`${c.cta}: ${c.name}`}>{c.cta} →</a>
          {c.howItWorksHref && <a className="hb-sec-l" href={c.howItWorksHref} aria-label={`How it works: ${c.name}`}>How it works</a>}
        </div>
      </div>
    </article>
  );
}
