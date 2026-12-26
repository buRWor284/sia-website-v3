import { Fragment } from "react";
import { PressFront, type PressLogo } from "@/components/resources/PressSection";
import { PRESS_CSS } from "@/components/resources/press-css";
import { GROT, INK, PAPER, SERIF, YEL } from "@/lib/tokens";

// /about#press: the same front page as /resources, laid as a cream sheet on the
// black band, then the archive: articles that are not already on the front page.
// Every link here was confirmed live, with Syed named or linked, in the
// 2026-08-04 evidence run (writing-archive/capture-manifest.tsv).

type Item = { outlet: string; title: string; href: string; credit?: string };

const WRITTEN: Item[] = [
  { outlet: "HuffPost", title: "2015: The Year The Rideshare Industry Crushed The Taxi", href: "https://www.huffpost.com/entry/2015-the-year-the-ridesha_b_9006438" },
  { outlet: "Tech in Asia", title: "Careem vs Uber: two titans duke it out on the streets of Karachi", href: "https://www.techinasia.com/talk/careem-uber-titans-duke-streets-karachi" },
  { outlet: "TechWyse", title: "Why You Should Consider Bing In Your Business’ SEO Strategy", href: "https://www.techwyse.com/blog/search-engine-optimization/bing-seo" },
  { outlet: "PakWired", title: "3 Lessons Businesses Can Learn From Uber CEO Travis Kalanick", href: "https://pakwired.com/3-lessons-businesses-can-learn-from-uber-ceo-travis-kalanick/" },
  { outlet: "GrowMap", title: "7 Key Writing Tips Used by Pros", href: "https://growmap.com/pro-writing-tips" },
];

const CITED: Item[] = [
  { outlet: "Tech in Asia", credit: "Profiled in", title: "These former freelancers want to help others make it big", href: "https://www.techinasia.com/freelancers-struck-gold" },
  { outlet: "TechTarget", credit: "Quoted in", title: "Five recruiting strategies HR needs in a tight labor market", href: "https://www.techtarget.com/searchhrsoftware/feature/Five-recruiting-strategies-HR-needs-in-a-tight-labor-market" },
  { outlet: "Oberlo", credit: "Quoted in", title: "Best SEO Tools that SEO Experts Actually Use", href: "https://www.oberlo.com/blog/seo-tools" },
  { outlet: "Search Engine Watch", credit: "Credited in", title: "If you think you’re link building, you’re doing it wrong", href: "https://searchenginewatch.com/2020/07/07/if-you-think-youre-link-building-youre-doing-it-wrong/" },
];

// The rest of the logo wall. Same rules as LOGOS in PressSection.tsx. Reader’s Digest,
// Google Business Group and GrowMap have no logo file yet, so they stay as text.
const MORE_LOGOS: PressLogo[] = [
  { name: "Forbes (USA)", credit: "Quoted in · USA", file: "forbes", w: 440, h: 114, show: 118, href: "https://www.forbes.com/sites/kateharrison/2019/03/26/5-successful-entrepreneurs-share-their-self-confidence-secrets/" },
  { name: "Harvard Business Review", credit: "Case study", file: "hbr", w: 360, h: 213, show: 92, color: true, href: "https://hbr.org/2019/12/how-to-motivate-your-team-during-crunch-time" },
  { name: "CNET", credit: "Linked from", file: "cnet", w: 348, h: 80, show: 108, color: true, href: "https://www.cnet.com/science/turns-out-satellite-surveillance-only-sounds-like-a-major-privacy-concern/" },
  { name: "Business.com", credit: "Written for", file: "business-com", w: 360, h: 98, show: 146 },
  { name: "Tech in Asia", credit: "Written for", file: "tech-in-asia", w: 285, h: 50, show: 150, color: true, href: "https://www.techinasia.com/talk/careem-uber-titans-duke-streets-karachi" },
  { name: "TechTarget", credit: "Quoted in", file: "techtarget", w: 168, h: 85, show: 100, color: true, href: "https://www.techtarget.com/searchhrsoftware/feature/Five-recruiting-strategies-HR-needs-in-a-tight-labor-market" },
  { name: "Search Engine Watch", credit: "Credited in", file: "search-engine-watch", w: 358, h: 120, show: 132, color: true, href: "https://searchenginewatch.com/2020/07/07/if-you-think-youre-link-building-youre-doing-it-wrong/" },
  { name: "Virgin StartUp", credit: "Featured in", file: "virgin-startup", w: 90, h: 86, show: 56, color: true },
  { name: "Spin Sucks", credit: "Featured in", file: "spin-sucks", w: 360, h: 81, show: 144, color: true },
  { name: "Oberlo", credit: "Quoted in", file: "oberlo", w: 360, h: 58, show: 132, color: true, href: "https://www.oberlo.com/blog/seo-tools" },
  { name: "TechWyse", credit: "Written for", file: "techwyse", w: 256, h: 61, show: 96, color: true, href: "https://www.techwyse.com/blog/search-engine-optimization/bing-seo" },
  { name: "PakWired", credit: "Written for", file: "pakwired", w: 360, h: 75, show: 130, color: true, href: "https://pakwired.com/3-lessons-businesses-can-learn-from-uber-ceo-travis-kalanick/" },
];

const ALSO = ["Reader’s Digest", "Google Business Group"];

const DIM = "rgba(250,250,250,.72)";
const LINE = "rgba(250,250,250,.24)";

const CSS = `
.pa{ background:${INK}; color:${PAPER}; scroll-margin-top:110px; }
.pa .pf-head{ border-bottom-color:${PAPER}; }
.pa .pf-h2 span{ color:${INK}; display:inline-block; }
.pa-intro{ font-family:${SERIF}; font-size:18px; line-height:1.5; color:${DIM}; margin:0; max-width:40ch; }
.pa-sheet{ background:${PAPER}; color:${INK}; }
.pa .pa-sheet .pf-quote{ background:${YEL}; color:${INK}; }
.pa-sheet .pf-quote .pf-chip{ background:${INK}; color:${PAPER}; }
.pa-sheet .pf-quote blockquote{ font-weight:600; }
.pa-cols{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:0 56px; margin-top:52px; }
.pa-cols h3{ font-family:${SERIF}; font-weight:700; font-size:30px; line-height:1.1; letter-spacing:-.02em; margin:0; padding-bottom:14px; border-bottom:3px solid ${PAPER}; }
.pa-cols ul{ list-style:none; margin:0; padding:0; }
.pa a.pa-row{ display:block; outline-offset:0; padding:16px 0 17px; border-bottom:1px solid ${LINE}; transition:padding .2s ease, background .2s ease; }
.pa-row .pf-caps{ display:flex; justify-content:space-between; gap:16px; color:${DIM}; }
.pa-row .pf-caps b{ color:${YEL}; font-weight:800; }
.pa-row strong{ display:block; font-family:${SERIF}; font-weight:600; font-size:20px; line-height:1.22; letter-spacing:-.01em; margin-top:6px; }
.pa a.pa-row:hover, .pa a.pa-row:focus-visible{ background:${YEL}; color:${INK}; padding-left:14px; padding-right:14px; }
.pa-row:hover .pf-caps, .pa-row:hover .pf-caps b, .pa-row:focus-visible .pf-caps, .pa-row:focus-visible .pf-caps b{ color:${INK}; }
.pa-also{ margin:40px 0 0; font-family:${SERIF}; font-weight:700; font-size:20px; line-height:1.7; }
.pa-also .pf-caps{ color:${DIM}; margin-right:14px; }
.pa-also > span{ white-space:nowrap; }
.pa-also i{ font-style:normal; color:${YEL}; margin:0 10px; }
.pa-kit{ margin-top:36px; padding-top:28px; border-top:1px solid ${LINE}; display:flex; align-items:center; justify-content:space-between; gap:16px 32px; flex-wrap:wrap; }
.pa-kit p{ margin:0; font-family:${SERIF}; font-size:16px; line-height:1.5; color:${DIM}; max-width:520px; }
.pa .pa-kit a{ background:${YEL}; color:${INK}; border:1px solid ${INK}; padding:14px 22px; font-family:${GROT}; font-weight:800; font-size:12px; letter-spacing:.14em; text-transform:uppercase; }
@media (max-width:760px){ .pa-cols{ grid-template-columns:minmax(0,1fr); gap:44px; } }
@media (max-width:640px){ .pa-cols{ margin-top:40px; } .pa-cols h3{ font-size:26px; } .pa-also{ font-size:18px; } }
@media (prefers-reduced-motion:reduce){ .pa a.pa-row{ transition:none; } }
`;

function List({ title, items }: { title: string; items: Item[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul>
        {items.map((i) => (
          <li key={i.href}>
            <a className="pa-row" href={i.href} target="_blank" rel="noopener noreferrer">
              <span className="pf-caps"><b>{i.outlet}</b><span>{i.credit ? `${i.credit} →` : "→"}</span></span>
              <strong>{i.title}</strong>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PressArchive() {
  return (
    <section id="press" className="pf pa">
      <style>{PRESS_CSS + CSS}</style>

      <div className="pf-head">
        <div>
          <span className="pf-caps pf-chip">Press</span>
          <h2 className="pf-h2">Written for. <em><span>Quoted in.</span></em></h2>
        </div>
        <p className="pa-intro">
          100+ bylines, quotes and mentions across global business, technology, marketing and development.
        </p>
      </div>

      <div className="pa-sheet">
        <PressFront more={MORE_LOGOS} note="Published in the Forbes Middle East Guide print edition, in collaboration with Arab Publisher House (APH). One of a small handful of in-print Forbes ME bylines by a Pakistani author." />
      </div>

      <div className="pa-cols">
        <List title="More I have written" items={WRITTEN} />
        <List title="More that mention me" items={CITED} />
      </div>

      <p className="pa-also">
        <span className="pf-caps">Also in</span>
        {/* The space after each name lets the line wrap on phones. */}
        {ALSO.map((n) => <Fragment key={n}><span>{n}<i>/</i></span>{" "}</Fragment>)}
        <span>and 80 more</span>
      </p>

      <div className="pa-kit">
        <p>Writing about Syed, or need assets? The full media kit has copy-ready bios, fast facts, headshots, coverage and downloads.</p>
        <a href="/press-kit">Download the full press kit →</a>
      </div>
    </section>
  );
}
