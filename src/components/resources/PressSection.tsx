"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { GROT, INK, INK55, INK70, PAPER, PAPER2, SERIF, YEL } from "@/lib/tokens";

// Press front page, shared by /resources (PressSection) and /about#press
// (components/about/PressArchive.tsx). One lead story, one
// inverted quote card, three article cards, then a one-colour logo strip.
//
// Rules worth keeping:
//   • Every credit says what it is (written for, case study, quoted in, linked
//     from). Forbes Middle East (byline) and Forbes USA (quote) stay separate.
//   • The logo strip is logos only. An outlet with no logo file gets an article
//     card or lives in the full archive on /about; typed names mixed into a row
//     of logos look patchy.
//   • The HBR text is the article's pull quote, verbatim. Do not trim it.
//   • Logos in /public/assets/press are ink on transparent. Those with a brand
//     colour also have a "-color" copy: it shows on hover or focus, and once in
//     turn when the strip first scrolls into view (so phones see it too).
//   • Story cards show the outlet's logo where we have one. Forbes always says
//     "(USA)" next to it, because that credit is a quote, not a byline.
//   • The World Bank only allows its logo with written permission, so it stays
//     a typed article card.

const LEAD = {
  title: "How Qatar Can Become The Silicon Valley Of The Arab World",
  outlet: "Forbes Middle East · Guide 2017",
  href: "https://www.forbesmiddleeast.com/author/syed-irfan-ajmal",
};

const HBR_HREF = "https://hbr.org/2019/12/how-to-motivate-your-team-during-crunch-time";

const STORIES: { credit: string; title: string; outlet: string; href: string; logo?: { file: string; w: number; h: number; show: number; after?: string } }[] = [
  {
    credit: "Written for",
    title: "Why an introvert like me looks forward to attending the Digital Youth Summit",
    outlet: "World Bank Blog",
    href: "https://blogs.worldbank.org/en/endpovertyinsouthasia/why-introvert-me-looks-forward-attending-digital-youth-summit",
  },
  {
    credit: "Written for",
    title: "Why inbound marketing is the way forward",
    outlet: "Aurora",
    logo: { file: "aurora", w: 360, h: 152, show: 78 },
    href: "https://aurora.dawn.com/news/1141405",
  },
  {
    credit: "Quoted in",
    title: "5 Successful Entrepreneurs Share Their Self Confidence Secrets",
    outlet: "Forbes (USA)",
    logo: { file: "forbes", w: 440, h: 114, show: 74, after: "(USA)" },
    href: "https://www.forbes.com/sites/kateharrison/2019/03/26/5-successful-entrepreneurs-share-their-self-confidence-secrets/",
  },
];

// w/h are the file's own pixels; show is the display width that evens the row out.
const LOGOS: { name: string; credit: string; file: string; w: number; h: number; show: number; color?: true; href?: string }[] = [
  { name: "HuffPost",     credit: "Written for", file: "huffpost",     w: 450, h: 54,  show: 150, color: true, href: "https://www.huffpost.com/entry/3-lessons-that-made-me-a-better-human-being-and-entrepreneur_b_8231398" },
  // The Next Web removed the original, so this is the archived copy.
  { name: "The Next Web", credit: "Quoted in",   file: "the-next-web", w: 307, h: 130, show: 104, href: "https://web.archive.org/web/20210128063147/https://thenextweb.com/guests/14-pro-tips-to-do-pr-for-your-startup-differently/" },
  { name: "Entrepreneur", credit: "Linked from", file: "entrepreneur", w: 237, h: 47, show: 150, href: "https://www.entrepreneur.com/article/289512" },
  { name: "SEMrush",      credit: "Written for", file: "semrush",      w: 272, h: 100, show: 112, color: true },
  { name: "Aurora",       credit: "Written for", file: "aurora",       w: 360, h: 152, show: 124, color: true, href: "https://aurora.dawn.com/news/1141486/learning-about-seo-20" },
  { name: "SERPed",       credit: "Written for", file: "serped",       w: 155, h: 120, show: 70, color: true,  href: "https://www.serped.com/experts-on-how-ai-will-change-seo" },
];

export const PRESS_CSS = `
.pf{ background:${PAPER}; color:${INK}; padding:70px 56px; border-top:1px solid ${INK}; }
.pf a{ color:inherit; text-decoration:none; }
.pf-caps{ font-family:${GROT}; font-weight:800; font-size:11px; letter-spacing:.14em; text-transform:uppercase; line-height:1.4; }
.pf-chip{ display:inline-block; background:${YEL}; color:${INK}; padding:5px 9px; }
.pf-head{ display:flex; justify-content:space-between; align-items:flex-end; gap:20px 32px; flex-wrap:wrap; border-bottom:4px solid ${INK}; padding-bottom:20px; margin-bottom:20px; }
.pf-h2{ font-family:${SERIF}; font-weight:700; font-size:clamp(38px,5.4vw,78px); line-height:1; letter-spacing:-.03em; margin:14px 0 0; }
.pf-h2 span{ background:${YEL}; padding:0 .1em; }
.pf .pf-all{ background:${INK}; color:${PAPER}; padding:13px 20px; }
.pf-grid{ display:grid; grid-template-columns:minmax(0,1.35fr) minmax(0,1fr); border:1px solid ${INK}; }
.pf-lead{ display:flex; flex-direction:column; justify-content:space-between; gap:34px; padding:40px 40px 32px; background:${PAPER2}; border-right:1px solid ${INK}; }
.pf-photo{ display:block; width:min(86%,640px); height:auto; margin:0 auto; background:${PAPER}; border:1px solid ${INK}; padding:10px; box-shadow:10px 10px 0 ${INK}; transform:rotate(-2deg); transition:transform .25s ease; }
.pf-lead:hover .pf-photo{ transform:rotate(0deg); }
.pf-lead h3{ font-family:${SERIF}; font-weight:700; font-size:clamp(26px,2.9vw,42px); line-height:1.04; letter-spacing:-.025em; margin:14px 0 12px; }
.pf-note{ font-family:${SERIF}; font-size:16px; line-height:1.5; color:${INK70}; margin:0 0 14px; max-width:58ch; }
.pf-side{ display:flex; flex-direction:column; }
.pf .pf-quote{ flex:1; display:flex; flex-direction:column; justify-content:space-between; align-items:flex-start; gap:24px; background:${INK}; color:${PAPER}; padding:32px; }
.pf-quote blockquote{ font-family:${SERIF}; font-style:italic; font-size:clamp(21px,2vw,29px); line-height:1.26; letter-spacing:-.01em; margin:0; }
.pf-story{ display:block; padding:20px 32px 21px; border-top:1px solid ${INK}; }
.pf-story h3{ font-family:${SERIF}; font-weight:700; font-size:21px; line-height:1.16; letter-spacing:-.015em; margin:5px 0 0; }
.pf-story .pf-caps{ display:flex; justify-content:space-between; align-items:center; min-height:32px; gap:16px; color:${INK70}; }
.pf-story .pf-caps b{ display:inline-flex; align-items:center; gap:7px; font-weight:800; color:${INK}; text-align:right; }
.pf-story .pf-caps img{ display:block; height:auto; }
.pf-story:hover{ background:${YEL}; }
.pf-lead:hover h3, .pf-quote:hover blockquote{ text-decoration:underline; text-decoration-thickness:2px; text-underline-offset:4px; }
.pf-logos{ list-style:none; margin:0; padding:0; display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); border:1px solid ${INK}; border-top:0; }
.pf-logos li + li{ border-left:1px solid ${INK}; }
.pf-logo{ height:100%; box-sizing:border-box; display:flex; flex-direction:column; align-items:center; justify-content:space-between; gap:14px; padding:22px 14px 16px; }
.pf-logo > span:first-child{ width:100%; height:56px; display:flex; align-items:center; justify-content:center; }
.pf-logo i{ font-style:normal; }
.pf-logo img{ display:block; width:100%; height:auto; }
.pf-logo .pf-caps{ font-size:10px; color:${INK55}; white-space:nowrap; }
.pf-mark{ position:relative; display:block; }
.pf-mark img + img{ position:absolute; inset:0; opacity:0; }
.pf-mark img{ transition:opacity .25s ease; }
.pf-logo:hover .pf-mark.two img:first-child, a.pf-logo:focus-visible .pf-mark.two img:first-child{ opacity:0; }
.pf-logo:hover .pf-mark img + img, a.pf-logo:focus-visible .pf-mark img + img{ opacity:1; }
.pf a.pf-logo:hover{ background:${PAPER2}; }
.pf-logo:hover .pf-caps{ color:${INK}; }
@media (prefers-reduced-motion:no-preference){
  .pf-run .pf-mark{ animation:pfLift 1.5s ease both; animation-delay:calc(var(--i) * .16s); }
  .pf-run .pf-mark.two img:first-child{ animation:pfInk 1.5s ease; animation-delay:calc(var(--i) * .16s); }
  .pf-run .pf-mark img + img{ animation:pfColor 1.5s ease; animation-delay:calc(var(--i) * .16s); }
}
@keyframes pfLift{ 0%,60%,100%{ transform:none; } 25%{ transform:translateY(-5px); } }
@keyframes pfInk{ 0%,100%{ opacity:1; } 20%,70%{ opacity:0; } }
@keyframes pfColor{ 0%,100%{ opacity:0; } 20%,70%{ opacity:1; } }
.pf a:focus-visible{ outline:3px solid ${YEL}; outline-offset:-3px; box-shadow:inset 0 0 0 5px ${INK}; }
@media (max-width:1000px){
  .pf-grid{ grid-template-columns:minmax(0,1fr); }
  .pf-lead{ border-right:0; border-bottom:1px solid ${INK}; }
  .pf-logo .pf-caps{ letter-spacing:.08em; }
  .pf-logo .pf-caps i{ display:none; }
  .pf-logos{ grid-template-columns:repeat(3,minmax(0,1fr)); }
  .pf-logos li:nth-child(n+4){ border-top:1px solid ${INK}; }
  .pf-logos li:nth-child(3n+1){ border-left:0; }
}
@media (max-width:640px){
  .pf{ padding:52px 20px; }
  .pf-lead{ padding:28px 20px 24px; gap:28px; }
  .pf-photo{ width:94%; padding:6px; box-shadow:6px 6px 0 ${INK}; }
  .pf .pf-quote{ padding:26px 20px; }
  .pf-story{ padding:18px 20px; }
  .pf-logos{ grid-template-columns:repeat(2,minmax(0,1fr)); }
  .pf-logos li:nth-child(n+3){ border-top:1px solid ${INK}; }
  .pf-logos li:nth-child(even){ border-left:1px solid ${INK}; }
  .pf-logos li:nth-child(odd){ border-left:0; }
  .pf-logo{ padding:18px 10px 14px; }
}
@media (prefers-reduced-motion:reduce){ .pf-photo, .pf-mark img{ transition:none; } }
`;

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

// The lead story, HBR quote, story cards and logo strip. Needs PRESS_CSS on the page.
export function PressFront({ note }: { note?: string }) {
  const strip = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = strip.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { el.classList.add("pf-run"); io.disconnect(); }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div className="pf-grid">
        <a className="pf-lead" href={LEAD.href} {...EXT}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="pf-photo"
            src="/assets/personal/forbes-me-print.jpg"
            alt="The article as a two-page print spread in the Forbes Middle East Guide 2017, by Syed Irfan Ajmal"
            width={960}
            height={720}
            loading="lazy"
          />
          <div>
            <span className="pf-caps pf-chip">Written for · In print</span>
            <h3>{LEAD.title}</h3>
            {note ? <p className="pf-note">{note}</p> : null}
            <span className="pf-caps">{LEAD.outlet} →</span>
          </div>
        </a>

        <div className="pf-side">
          <a className="pf-quote" href={HBR_HREF} {...EXT}>
            <span className="pf-caps pf-chip">Case study</span>
            <blockquote>
              “You’ve got to know your team well. You have to know what excites them, what scares
              them, and what their deepest desires and biggest challenges are.”
            </blockquote>
            <span className="pf-caps">Harvard Business Review · Dec 2019 →</span>
          </a>
          {STORIES.map((s) => (
            <a key={s.href} className="pf-story" href={s.href} {...EXT}>
              <span className="pf-caps"><span>{s.credit}</span><b>
                {s.logo ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/assets/press/${s.logo.file}.png`} alt={s.logo.after ? s.outlet.replace(` ${s.logo.after}`, "") : s.outlet} width={s.logo.w} height={s.logo.h} style={{ width: s.logo.show }} loading="lazy" />
                    {s.logo.after}
                  </>
                ) : s.outlet} →
              </b></span>
              <h3>{s.title}</h3>
            </a>
          ))}
        </div>
      </div>

      <ul className="pf-logos" ref={strip}>
        {LOGOS.map((l, i) => {
          const body = (
            <>
              <span>
                <span className={l.color ? "pf-mark two" : "pf-mark"} style={{ "--i": i, width: l.show, maxWidth: "100%" } as CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/press/${l.file}.png`} alt={l.name} width={l.w} height={l.h} loading="lazy" />
                  {l.color ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/assets/press/${l.file}-color.png`} alt="" width={l.w} height={l.h} loading="lazy" />
                  ) : null}
                </span>
              </span>
              <span className="pf-caps">{l.credit}{l.href ? <i> →</i> : null}</span>
            </>
          );
          return (
            <li key={l.name}>
              {l.href
                ? <a className="pf-logo" href={l.href} {...EXT}>{body}</a>
                : <div className="pf-logo">{body}</div>}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function PressSection() {
  return (
    <section id="res-press" className="pf">
      <style>{PRESS_CSS}</style>
      <div className="pf-head">
        <div>
          <span className="pf-caps pf-chip">Press</span>
          <h2 className="pf-h2">Where the writing <em>has <span>gone.</span></em></h2>
        </div>
        <a className="pf-caps pf-all" href="/about#press">See the full press archive →</a>
      </div>
      <PressFront />
    </section>
  );
}
