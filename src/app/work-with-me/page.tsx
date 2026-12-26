import type { Metadata } from "next";
import Link from "next/link";
import { Colophon } from "@/components/bureau";
import { PageSchema } from "@/lib/seo/page-schema";
import { CALENDLY } from "@/lib/tokens";
import { COMPARE_HEAD, COMPARE_ROWS, GROUPS, type GroupOffer } from "@/data/work-with-me";
import { QUOTES, TESTIMONIAL_COUNT } from "@/data/testimonial-quotes";
import { CLIENTS_TIER1, CLIENTS_TIER2 } from "@/data/clients";
import { OfferDrawing } from "@/components/OfferDrawing";
import { DRAW_CSS } from "@/components/resources/built-cards";
import { VideoDialog } from "@/components/VideoDialog";
import { NeedPicker } from "./NeedPicker";
import "./work-with-me.css";

// Page behind the "Work With Me" menu item. Redesigned 26 Dec 2026: pick a need,
// then the three groups with the speaker offer joined to them, then proof.
// Offer text and prices live in src/data/work-with-me.ts.

const TITLE = "Work With Me · Fractional CMO, Speaking, Agency and EMOS";
const DESCRIPTION =
  "Done for you, done with you, or do it yourself. Hire Syed Irfan Ajmal as a fractional CMO, hire his team at DMR.agency, use his EMOS system, or book him to speak.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/work-with-me" },
  openGraph: {
    type: "website",
    siteName: "Syed Irfan Ajmal",
    url: "https://www.syedirfanajmal.com/work-with-me",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FACTS: ReadonlyArray<[string, string]> = [
  ["HBR", "featured as a case study in Harvard Business Review"],
  ["300+", "clients across the US, Europe and the Gulf"],
  ["20+", "talks and workshops so far. Next: LEAP 2027, Riyadh"],
  ["2004", "in business, tech and marketing since then"],
];

// Same two events as the "Next on stage" strip on /speaking. Update both.
const NEXT_ON_STAGE = ["LEAP 2027, Riyadh, April 2027", "Seamless Saudi, Riyadh, November 2027"];

// Every number here is on the linked case study (checked 26 Dec 2026).
// Quotes are word for word, from src/data/testimonial-quotes.ts.
const RESULTS = [
  { key: "ridester", stat: "0 to 1.5M", label: "monthly visitors at peak, Ridester", q: QUOTES["brett-helling"], name: "Brett Helling", role: "CEO, Ridester.com", img: "/assets/testimonials/brett-helling.jpeg" },
  { key: "nta", stat: "$160K to $1.2M", label: "monthly organic revenue, National Tyres & Autocare", q: QUOTES["azzam-sheikh"], name: "Azzam Sheikh", role: "National Tyres & Autocare", img: "/assets/testimonials/azzam-sheikh.jpeg" },
  { key: "centriq", stat: "6\u00d7", label: "average daily sign-ups, Centriq", q: QUOTES["imani-lea-brown"], name: "Imani Lea Brown", role: "Centriq", img: "/assets/testimonials/imani-lea-brown.jpg" },
] as const;

const LOGOS: ReadonlyArray<{ key: string; h: number; src?: string }> = [
  { key: "dunlop", h: 72 },
  { key: "efani", h: 49 },
  { key: "dinar-standard", h: 60 },
  { key: "curednation", h: 76 },
  { key: "physician-thrive", h: 56, src: "/assets/clients/physicians_thrive_wide.png" },
  { key: "alrug", h: 78 },
];
const ALL_CLIENTS = [...CLIENTS_TIER1, ...CLIENTS_TIER2];

const PROOF_LINKS: ReadonlyArray<{ t: string; d: string; href: string }> = [
  { t: "Case studies", d: "The full stories", href: "https://dmr.agency/case-studies/" },
  { t: "Testimonials", d: `All ${TESTIMONIAL_COUNT}, plus videos`, href: "/testimonials" },
  { t: "On stage", d: "Photos and videos of my talks", href: "/gallery" },
  { t: "Clients", d: "Who I have worked with", href: "/clients" },
];

const SITE = "https://www.syedirfanajmal.com";
const OFFER_LIST = GROUPS.flatMap((g) => g.offers).concat({ name: "Speaking", price: "", unit: "", body: "", time: "", cta: "", href: "/speaking" });

function OfferCell({ o }: { o: GroupOffer }) {
  return (
    <article className="wwm-cell">
      <h4>{o.name}</h4>
      <p className="wwm-price"><b>{o.price}</b> <span>{o.unit}</span></p>
      <p className="wwm-desk wwm-cell-body">{o.body}</p>
      {o.points && <ul className="wwm-desk">{o.points.map(([t, d]) => <li key={t}><strong>{t}</strong>{d}</li>)}</ul>}
      <p className="wwm-desk wwm-cell-time"><strong>How long:</strong> {o.time}</p>
      {o.href.startsWith("/")
        ? <Link href={o.href} className="wwm-btn wwm-cell-btn">{o.cta}</Link>
        : <a href={o.href} target="_blank" rel="noopener noreferrer" className="wwm-btn wwm-cell-btn">{o.cta} ↗</a>}
    </article>
  );
}

function Result({ r, big }: { r: (typeof RESULTS)[number]; big?: boolean }) {
  const study = CLIENTS_TIER1.find((c) => c.key === r.key)?.caseStudy;
  return (
    <div className={big ? "wwm-result wwm-result--big" : "wwm-result"}>
      <p className="wwm-stat">{r.stat}</p>
      <p className="wwm-stat-l">{r.label}</p>
      <blockquote>&ldquo;{r.q}&rdquo;</blockquote>
      <div className="wwm-who">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={r.img} alt="" width={60} height={60} loading="lazy" decoding="async" />
        <span><b>{r.name}</b>{r.role}</span>
        {study && <a href={study} target="_blank" rel="noopener noreferrer">Read the case study ↗</a>}
      </div>
    </div>
  );
}

export default function WorkWithMePage() {
  return (
    <>
      <PageSchema path="/work-with-me" name={TITLE} description={DESCRIPTION} crumbs={[{ name: "Work With Me", path: "/work-with-me" }]}
        page={{ mainEntity: { "@type": "ItemList", itemListElement: OFFER_LIST.map((o, i) => ({ "@type": "ListItem", position: i + 1, name: o.name, url: o.href.startsWith("/") ? `${SITE}${o.href}` : o.href })) } }}
      />
      <style>{DRAW_CSS}</style>
      <main className="wwm">
        <section className="wwm-band wwm-dark wwm-top">
          <div className="wwm-in">
            <h1>What do you need <span className="wwm-hl">help with?</span></h1>
            <p className="wwm-lede">Pick the line that sounds like you. You will see what fits, and what it costs.</p>
            <NeedPicker />
            <dl className="wwm-facts">
              {FACTS.map(([n, l]) => <div key={n}><dt>{n}</dt><dd>{l}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="wwm-band">
          <div className="wwm-in">
            <div className="wwm-head">
              <h2>How much do you want to <span className="wwm-hl">do yourself?</span></h2>
              <a href="#speaker" className="wwm-btn wwm-btn--ink">Booking a speaker? ↓</a>
            </div>

            <div className="wwm-groups">
              {GROUPS.map((g) => (
                <section key={g.title} className="wwm-grp bc">
                  <div className="wwm-grp-top">
                    <h3>{g.title}<span>{g.sub}</span></h3>
                    <OfferDrawing id={g.icon} />
                  </div>
                  <div className={g.offers.length > 2 ? "wwm-cells wwm-cells--four" : "wwm-cells"}>
                    {g.offers.map((o) => <OfferCell key={o.name} o={o} />)}
                  </div>
                </section>
              ))}
            </div>

            <div id="speaker" className="wwm-spk bc">
              <div className="wwm-spk-text">
                <div className="wwm-spk-top">
                  <h2>Need a speaker <span className="wwm-hl wwm-hl--ink">for your event?</span></h2>
                  <OfferDrawing id="speaking" />
                </div>
                <p>Keynotes, panels and fireside chats on AI visibility and earned media. 30 to 60 minutes, price on request.</p>
                <p className="wwm-next"><strong>Next on stage</strong>{NEXT_ON_STAGE.map((e) => <span key={e}>{e}</span>)}</p>
                <Link href="/speaking" className="wwm-btn wwm-btn--ink">See talks and formats</Link>
              </div>
              <div className="wwm-spk-pic">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/gallery/atm-dubai-panel.jpg" alt="Syed Irfan Ajmal on a panel on the main stage at Arabian Travel Market in Dubai" loading="lazy" decoding="async" />
                <span className="wwm-cap">Arabian Travel Market, Dubai, 2018</span>
              </div>
            </div>

            <h3 className="wwm-h3">Done With You: which one fits?</h3>
            <div className="wwm-table" tabIndex={0} role="region" aria-label="Done With You offers compared">
              <table>
                <thead><tr><td />{COMPARE_HEAD.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {COMPARE_ROWS.map((r) => (
                    <tr key={r.label}><th scope="row">{r.label}</th>{r.cells.map((c, i) => <td key={COMPARE_HEAD[i]}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="wwm-band wwm-dark" id="proof">
          <div className="wwm-in">
            <h2>Proof you can <span className="wwm-hl">check.</span></h2>
            <div className="wwm-results">
              <Result r={RESULTS[0]} big />
              <div className="wwm-results-side"><Result r={RESULTS[1]} /><Result r={RESULTS[2]} /></div>
            </div>
            <div className="wwm-stage">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/speaking/dmss-irfan-large-audience.jpg" alt="The audience at DMSS Bali 2017, gathered in front of the stage" loading="lazy" decoding="async" />
              <div className="wwm-stage-q">
                <blockquote>&ldquo;{QUOTES["brie-moreau"]}&rdquo;</blockquote>
                <div className="wwm-who">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/testimonials/brie-moreau.jpg" alt="" width={60} height={60} loading="lazy" decoding="async" />
                  <span><b>Brie Moreau</b>Co-founder, DMSS.io Conference, Bali</span>
                </div>
              </div>
            </div>
            <div className="wwm-vid">
              <div className="wwm-vid-text">
                <p className="wwm-stat">3&times;</p>
                <p className="wwm-stat-l">sales growth. Hear it from the client.</p>
                <div className="wwm-who"><span><b>Yasir Hussain Sheikh</b>CEO, ALRUG</span><Link href="/testimonials">See all the videos</Link></div>
              </div>
              <VideoDialog id="g1W-7bJUmeA" title="Yasir Hussain Sheikh, CEO of ALRUG, on how his sales grew 3x" length="0:39" />
            </div>
            <ul className="wwm-logos" aria-label="Some of the clients I have worked with">
              {LOGOS.map((l) => {
                const c = ALL_CLIENTS.find((x) => x.key === l.key);
                const src = l.src ?? c?.logo;
                if (!c || !src) return null;
                // eslint-disable-next-line @next/next/no-img-element
                return <li key={l.key}><img src={src} alt={c.name} style={{ height: l.h }} loading="lazy" decoding="async" /></li>;
              })}
            </ul>
            <div className="wwm-links">
              {PROOF_LINKS.map((l) => l.href.startsWith("/")
                ? <Link key={l.t} href={l.href}><b>{l.t}</b>{l.d}</Link>
                : <a key={l.t} href={l.href} target="_blank" rel="noopener noreferrer"><b>{l.t} ↗</b>{l.d}</a>)}
            </div>
          </div>
        </section>

        <section className="wwm-end">
          <div className="wwm-end-pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/gallery/magic-malaysia-1.jpg" alt="Syed Irfan Ajmal speaking with a microphone at MaGIC in Cyberjaya, Malaysia" loading="lazy" decoding="async" />
          </div>
          <div className="wwm-end-text">
            <h2>Still deciding? <em>Let&apos;s talk.</em></h2>
            <p>Tell me what you need, and I will say which one fits. The call is free and takes 30 minutes.</p>
            <Link href={CALENDLY} className="wwm-btn wwm-btn--ink">Book a strategy call</Link>
          </div>
        </section>
      </main>
      <Colophon />
    </>
  );
}
