"use client";

import { useState } from "react";
import { ResourceDrawing } from "@/components/resources/ResourceDrawing";
import type { ContentType } from "@/components/resources/resources-content";
import { TOOL_MEDIA } from "@/components/tools/tool-media";

// "What do you want to do today?" on /resources (26 Dec 2026). Same idea as the
// picker on /work-with-me: the first line is picked when the page opens, and on
// phones the answer opens under the line that was tapped. The moving picture
// plays only after a visitor picks a line, never with reduced motion.

type Need = { need: string; kind: string; name: string; text: string; cta: string; href: string; id: string; type: ContentType };

const NEEDS: ReadonlyArray<Need> = [
  { need: "Find a story before the press does", kind: "Free tool", name: "SignalIQ", text: "Ranks the topics rising fastest in news coverage, company filings and new research.", cta: "Open SignalIQ", href: "/tools/signaliq", id: "tool-signaliq", type: "tool" },
  { need: "Score my pitch", kind: "Free tool", name: "PressIQ", text: "Scores your pitch on a 32-point system and shows the three fixes that matter most.", cta: "Score a pitch", href: "/tools/pressiq", id: "tool-pressiq", type: "tool" },
  { need: "See what the Saudi press covers", kind: "Radar", name: "KSA Culture Radar", text: "Saudi sport and entertainment compared in the English and Arabic press.", cta: "Open the radar", href: "/ksa-culture-radar", id: "radar-ksa-culture", type: "radar" },
  { need: "Rank on Bing and show up in Copilot", kind: "Guide", name: "Bing and AI search guide", text: "The 2026 field guide to Bing SEO and AI search visibility.", cta: "Read the guide", href: "/infographics/bing-seo", id: "guide-bing", type: "guide" },
  { need: "Build my personal brand", kind: "Playbook", name: "Personal Branding 101", text: "The five parts of a personal brand: clarity, consistency, content, community and credibility.", cta: "Read the playbook", href: "/resources/personal-branding", id: "play-personal-branding", type: "playbook" },
  { need: "Watch how the tools work", kind: "Videos", name: "Tool videos", text: "Short videos with sample data. Start with PressIQ, which has sound.", cta: "Pick a video", href: "/tools#videos", id: "video-emos-tools", type: "video" },
];

export function NeedPicker() {
  const [sel, setSel] = useState(0);
  const [loops, setLoops] = useState(false);
  const cur = NEEDS[sel];
  const media = TOOL_MEDIA[cur.id];

  const pick = (i: number) => {
    setSel(i);
    setLoops(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  };
  const src = media && (loops && media.loop ? media.loop : media.still);

  return (
    <div className="hb-pk">
      <div className="hb-pk-n">
        {NEEDS.map((n, i) => (
          <div key={n.need}>
            <button type="button" className={i === sel ? "hb-on" : undefined} aria-pressed={i === sel} onClick={() => pick(i)}>
              {n.need}<i aria-hidden="true" />
            </button>
            {i === sel && (
              <div className="hb-pk-in">
                <h3>{n.name}</h3>
                <p>{n.text}</p>
                <a className="hb-btn" href={n.href}>{n.cta}</a>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="hb-pk-p">
        {media ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={media.alt} width={640} height={360} decoding="async" />
        ) : (
          <span key={cur.id} className={loops ? "hb-go-draw" : undefined}><ResourceDrawing id={cur.id} type={cur.type} size={170} /></span>
        )}
      </div>
      <div className="hb-pk-a" aria-live="polite">
        <span className="hb-cap">{cur.kind}</span>
        <h3>{cur.name}</h3>
        <p>{cur.text}</p>
        <a className="hb-btn" href={cur.href}>{cur.cta}</a>
      </div>
    </div>
  );
}
