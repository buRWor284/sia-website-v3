"use client";

import { useState } from "react";
import Link from "next/link";
import { OfferDrawing } from "@/components/OfferDrawing";
import { NEEDS, type Need } from "@/data/work-with-me";

// "What do you need help with?" (26 Dec 2026). The first need is picked when the
// page opens. On phones the answer opens under the need that was tapped.

const isInternal = (href: string) => href.startsWith("/");

function Cta({ n }: { n: Need }) {
  return isInternal(n.href)
    ? <Link href={n.href} className="wwm-btn">{n.cta}</Link>
    : <a href={n.href} target="_blank" rel="noopener noreferrer" className="wwm-btn">{n.cta} <span aria-hidden="true">↗</span></a>;
}

function Answer({ n, i, moved, size }: { n: Need; i: number; moved: boolean; size: number }) {
  return (
    <>
      <div className="wwm-ans-top">
        <p className="wwm-ans-name">{n.name}</p>
        {/* The key redraws the icon, so its movement plays again on every pick. */}
        <span key={i} className={moved ? "wwm-go" : undefined}><OfferDrawing id={n.icon} size={size} /></span>
      </div>
      <p className="wwm-ans-price">{n.price}</p>
      <p className="wwm-ans-body">{n.body}</p>
      <p className="wwm-ans-meta"><strong>How we work:</strong> {n.way}<br /><strong>How long:</strong> {n.time}</p>
      <Cta n={n} />
    </>
  );
}

export function NeedPicker() {
  const [sel, setSel] = useState(0);
  const [moved, setMoved] = useState(false);
  const cur = NEEDS[sel];

  return (
    <div className="wwm-picker">
      <div className="wwm-needs">
        {NEEDS.map((n, i) => (
          <div key={n.need} className="wwm-need">
            <button type="button" aria-pressed={i === sel} onClick={() => { setSel(i); setMoved(true); }}>
              <span>{n.need}</span><span aria-hidden="true">{i === sel ? "●" : "○"}</span>
            </button>
            {i === sel && <div className="wwm-inline"><Answer n={n} i={i} moved={moved} size={52} /></div>}
          </div>
        ))}
      </div>
      <div className="wwm-panel bc" aria-live="polite">
        <div className="wwm-pic">
          {cur.img ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img key={cur.img.src} src={cur.img.src} alt={cur.img.alt} style={{ objectPosition: cur.img.pos }} decoding="async" />
              <span className="wwm-cap">{cur.img.cap}</span>
            </>
          ) : (
            <div className="wwm-pic-stat"><b>0 to 1.5M</b><span>monthly visitors for Ridester, earned by my team</span></div>
          )}
        </div>
        <div className="wwm-panel-text"><Answer n={cur} i={sel} moved={moved} size={60} /></div>
      </div>
    </div>
  );
}
