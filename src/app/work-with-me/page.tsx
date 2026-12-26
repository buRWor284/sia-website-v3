import type { Metadata } from "next";
import Link from "next/link";
import { Colophon } from "@/components/bureau";
import { PageSchema } from "@/lib/seo/page-schema";
import { CALENDLY } from "@/lib/tokens";
import { OFFERS } from "@/data/offers";
import { CLIENTS_TIER1, CLIENTS_TIER2 } from "@/data/clients";
import { OfferDrawing } from "@/components/OfferDrawing";
import { DRAW_CSS } from "@/components/resources/built-cards";
import "./work-with-me.css";

// Chooser page behind the "Work With Me" menu item (26 Dec 2026). Kept short on
// purpose: each offer has its own page, this one only helps a visitor pick.

const TITLE = "Work With Me · Fractional CMO, Speaking, Agency and EMOS";
const DESCRIPTION =
  "Four ways to work with Syed Irfan Ajmal: hire him as a fractional CMO, book him to speak or run a workshop, hire his team at DMR.agency, or use his EMOS system.";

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

const PICKS: ReadonlyArray<{ want: string; pick: string; href: string }> = [
  { want: "Someone senior to lead your marketing", pick: "Fractional CMO", href: "/fractional-cmo" },
  { want: "A speaker for your event, or a workshop for your team", pick: "Speaking & Workshops", href: "/speaking" },
  { want: "The work done for you, start to finish", pick: "DMR.agency", href: "https://dmr.agency" },
  { want: "To learn how to earn press coverage yourself", pick: "EMOS Academy", href: "/emos-academy" },
  { want: "Software to run your own media outreach", pick: "EMOS Platform", href: "/emos-platform" },
  { want: "An earned media system built inside your company", pick: "EMOS Residency", href: "/emos-residency" },
];

const FACTS: ReadonlyArray<[string, string]> = [
  ["300+", "clients served"],
  ["22+", "years in business"],
  ["20+", "talks and workshops"],
  ["1", "case study in Harvard Business Review"],
];

// Every number here is on the linked case study (checked 26 Dec 2026).
const RESULTS: ReadonlyArray<{ key: string; stat: string; label: string }> = [
  { key: "nta",      stat: "$160K to $1.2M", label: "monthly organic revenue" },
  { key: "ridester", stat: "0 to 1.5M",      label: "monthly visitors at peak" },
  { key: "centriq",  stat: "6\u00d7",            label: "average daily sign-ups" },
];

// Word for word from the testimonials on /about. Do not edit the quotes.
const QUOTES: ReadonlyArray<{ q: string; name: string; role: string; img: string }> = [
  { q: "Their expertise at doing customized outreach and earning quality whitehat backlinks day in and day out was critical to our phenomenal success and growth.",
    name: "Brett Helling", role: "CEO, Ridester.com", img: "/assets/testimonials/brett-helling.jpeg" },
  { q: "Traffic increased 140% in 3 months, against a goal of 25% in 9 months. Page views up 102%. Impressions up 65%. They simply overdelivered.",
    name: "Reem El Shafaki", role: "DinarStandard", img: "/assets/testimonials/reem-el-shafaki.jpg" },
  { q: "Syed spoke at our conference and gave me a private consultation on media exposure. An excellent public speaker with highly actionable advice. Comes highly recommended.",
    name: "Brie Moreau", role: "Co-founder, DMSS.io Conference", img: "/assets/testimonials/brie-moreau.jpg" },
];

const LOGO_KEYS = ["dunlop", "efani", "dinar-standard", "curednation", "physician-thrive", "gigworker", "automizy", "alrug"];
const ALL_CLIENTS = [...CLIENTS_TIER1, ...CLIENTS_TIER2];
const LOGOS = LOGO_KEYS.map((k) => ALL_CLIENTS.find((c) => c.key === k)).filter((c) => c?.logo);

const PROOF_LINKS: ReadonlyArray<{ t: string; d: string; href: string }> = [
  { t: "Case studies", d: "The full stories, on DMR.agency", href: "https://dmr.agency/case-studies/" },
  { t: "Clients", d: "Who I have worked with", href: "/clients" },
  { t: "Client words", d: "More testimonials", href: "/about#client-words" },
  { t: "On stage", d: "Photos and videos of my talks", href: "/gallery" },
];

export default function WorkWithMePage() {
  return (
    <>
      <PageSchema path="/work-with-me" name={TITLE} description={DESCRIPTION} crumbs={[{ name: "Work With Me", path: "/work-with-me" }]}
        page={{ mainEntity: { "@type": "ItemList", itemListElement: OFFERS.map((o, i) => ({ "@type": "ListItem", position: i + 1, name: o.title, url: o.external ? o.href : `https://www.syedirfanajmal.com${o.href}` })) } }}
      />
      <style>{DRAW_CSS}</style>
      <main className="wwm">
        <div className="wwm-in">
          <div className="wwm-hero">
          <div>
          <span className="wwm-chip">Work with me</span>
          <h1 className="wwm-h1">Four ways to work, plainly stated.</h1>
          <p className="wwm-lede">Hire me, book me, hire my team, or use my system. Pick the one that fits, or book a call and we will work it out together.</p>
          <a href="#proof" className="wwm-link wwm-jump">See the results first ↓</a>
          </div>
          <dl className="wwm-facts">
            {FACTS.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
          </dl>
          </div>

          <div className="wwm-grid">
            {OFFERS.map((o) => (
              <section key={o.id} id={o.id} className="wwm-card bc">
                <div className="wwm-card-top">
                  <span className="wwm-chip">{o.way}</span>
                  <OfferDrawing id={o.id} />
                </div>
                <div className="wwm-main">
                  <h2 className="wwm-h2">{o.title}</h2>
                  <p className="wwm-price">{o.price}</p>
                  <p className="wwm-body">{o.body}</p>
                  <ul className="wwm-list">
                    {o.lines.map((l) => (
                      <li key={l.label}>
                        {l.href
                          ? <Link href={l.href}><strong>{l.label}</strong> {l.text}</Link>
                          : <span><strong>{l.label}</strong> {l.text}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
                {o.external
                  ? <a href={o.href} target="_blank" rel="noopener noreferrer" className="wwm-cta">{o.cta} <span aria-hidden="true">↗</span></a>
                  : <Link href={o.href} className="wwm-cta">{o.cta} <span aria-hidden="true">→</span></Link>}
              </section>
            ))}
          </div>

          <section className="wwm-sec">
            <h2 className="wwm-h3">Not sure which one?</h2>
            <dl className="wwm-pick">
              {PICKS.map((p) => (
                <div key={p.pick}>
                  <dt>{p.want}</dt>
                  <dd>
                    {p.href.startsWith("/")
                      ? <Link href={p.href} className="wwm-link">{p.pick}</Link>
                      : <a href={p.href} target="_blank" rel="noopener noreferrer" className="wwm-link">{p.pick} ↗</a>}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="wwm-notes">
              <div className="wwm-note">
                <h3>Fractional CMO or EMOS Residency?</h3>
                <p>As a fractional CMO I lead all of your marketing, on a monthly retainer. In a Residency I build one thing, your earned media system, and then hand it over to your team.</p>
              </div>
              <div className="wwm-note">
                <h3>Workshop or EMOS Academy?</h3>
                <p>A workshop is for one team or event and takes up to 3 days. The Academy is a 4 to 8 week group program where you run your own campaign with my help.</p>
              </div>
            </div>
          </section>

          <section className="wwm-sec" id="proof">
            <h2 className="wwm-h3">Proof you can check.</h2>
            <div className="wwm-results">
              {RESULTS.map((r) => {
                const c = CLIENTS_TIER1.find((x) => x.key === r.key);
                if (!c?.caseStudy) return null;
                return (
                  <a key={r.key} href={c.caseStudy} target="_blank" rel="noopener noreferrer" className="wwm-result">
                    <span className="wwm-stat">{r.stat}</span>
                    <span className="wwm-stat-l">{r.label}</span>
                    <span className="wwm-stat-c">{c.name}</span>
                    <span className="wwm-more">Read the case study ↗</span>
                  </a>
                );
              })}
            </div>

            <div className="wwm-quotes">
              {QUOTES.map((t) => (
                <figure key={t.name}>
                  <blockquote>&ldquo;{t.q}&rdquo;</blockquote>
                  <figcaption>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.img} alt="" width={44} height={44} loading="lazy" decoding="async" />
                    <span><b>{t.name}</b>{t.role}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <ul className="wwm-logos" aria-label="Some of the clients I have worked with">
              {LOGOS.map((c) => (
                // eslint-disable-next-line @next/next/no-img-element
                <li key={c!.key}><img src={c!.logo!} alt={c!.name} loading="lazy" decoding="async" /></li>
              ))}
            </ul>

            <div className="wwm-links">
              {PROOF_LINKS.map((l) => l.href.startsWith("/")
                ? <a key={l.t} href={l.href}><b>{l.t} →</b>{l.d}</a>
                : <a key={l.t} href={l.href} target="_blank" rel="noopener noreferrer"><b>{l.t} ↗</b>{l.d}</a>)}
            </div>
          </section>

          <section className="wwm-end">
            <div>
              <h2>Still deciding? Let&apos;s talk.</h2>
              <p>Tell me what you need, and I will say which of the four fits.</p>
            </div>
            <Link href={CALENDLY} className="wwm-btn">Book a discovery call →</Link>
          </section>
        </div>
      </main>
      <Colophon />
    </>
  );
}
