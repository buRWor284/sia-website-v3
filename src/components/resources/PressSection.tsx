"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { PRESS_CSS } from "./press-css";

// Press front page, shared by /resources (PressSection) and /about#press
// (components/about/PressArchive.tsx). One lead story, one
// inverted quote card, three article cards, then a one-colour logo strip.
//
// Rules worth keeping:
//   • Every credit says what it is (written for, case study, quoted in, linked
//     from). Forbes Middle East (byline) and Forbes USA (quote) stay separate.
//   • An outlet with no logo file is set as bold text in the logo wall on /about
//     (leave out `file`). Never draw a stand-in logo.
//   • The HBR text is the article's pull quote, verbatim. Do not trim it.
//   • Logos in /public/assets/press are ink on transparent. Those with a brand
//     colour also have a "-color" copy: it shows on hover or focus, and once in
//     turn when the strip first scrolls into view (so phones see it too).
//   • Story cards show the outlet's logo where we have one. Forbes always says
//     "(USA)" next to it, because that credit is a quote, not a byline.
//   • The World Bank only allows its logo with written permission, so its name
//     is always typed.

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
export type PressLogo = { name: string; credit: string; href?: string } & (
  | { file: string; w: number; h: number; show: number; color?: true }
  | { file?: undefined }
);

const LOGOS: PressLogo[] = [
  { name: "HuffPost",     credit: "Written for", file: "huffpost",     w: 450, h: 54,  show: 150, color: true, href: "https://www.huffpost.com/entry/3-lessons-that-made-me-a-better-human-being-and-entrepreneur_b_8231398" },
  // The Next Web removed the original, so this is the archived copy.
  { name: "The Next Web", credit: "Quoted in",   file: "the-next-web", w: 307, h: 130, show: 104, href: "https://web.archive.org/web/20210128063147/https://thenextweb.com/guests/14-pro-tips-to-do-pr-for-your-startup-differently/" },
  { name: "Entrepreneur", credit: "Linked from", file: "entrepreneur", w: 237, h: 47, show: 150, href: "https://www.entrepreneur.com/article/289512" },
  { name: "SEMrush",      credit: "Written for", file: "semrush",      w: 272, h: 100, show: 112, color: true },
  { name: "Aurora",       credit: "Written for", file: "aurora",       w: 360, h: 152, show: 124, color: true, href: "https://aurora.dawn.com/news/1141486/learning-about-seo-20" },
  { name: "SERPed",       credit: "Written for", file: "serped",       w: 155, h: 120, show: 70, color: true,  href: "https://www.serped.com/experts-on-how-ai-will-change-seo" },
];

const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

// The lead story, HBR quote, story cards and logo strip. Needs PRESS_CSS on the page.
// /about passes `more` to turn the six-logo strip into the full logo wall (keep
// the total a multiple of six, so every row is full at every width).
export function PressFront({ note, more = [] }: { note?: string; more?: PressLogo[] }) {
  const strip = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const el = strip.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { el.classList.add("pf-run"); io.disconnect(); }
    }, { threshold: 0.2 });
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
        {[...LOGOS, ...more].map((l, i) => {
          const body = (
            <>
              <span>
                {l.file ? <span className={l.color ? "pf-mark two" : "pf-mark"} style={{ "--i": (i % 6) + Math.floor(i / 6), width: l.show, maxWidth: "100%" } as CSSProperties}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/assets/press/${l.file}.png`} alt={l.name} width={l.w} height={l.h} loading="lazy" />
                  {l.color ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/assets/press/${l.file}-color.png`} alt="" width={l.w} height={l.h} loading="lazy" />
                  ) : null}
                </span> : <b className="pf-word">{l.name}</b>}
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
