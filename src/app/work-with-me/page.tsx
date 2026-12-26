import type { Metadata } from "next";
import Link from "next/link";
import { Colophon } from "@/components/bureau";
import { PageSchema } from "@/lib/seo/page-schema";
import { CALENDLY } from "@/lib/tokens";
import { OFFERS } from "@/data/offers";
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

export default function WorkWithMePage() {
  return (
    <>
      <PageSchema path="/work-with-me" name={TITLE} description={DESCRIPTION} crumbs={[{ name: "Work With Me", path: "/work-with-me" }]} />
      <main className="wwm">
        <div className="wwm-in">
          <span className="wwm-chip">Work with me</span>
          <h1 className="wwm-h1">Four ways to work, plainly stated.</h1>
          <p className="wwm-lede">Hire me, book me, hire my team, or use my system. Pick the one that fits, or book a call and we will work it out together.</p>

          <div className="wwm-grid">
            {OFFERS.map((o) => (
              <section key={o.id} id={o.id} className="wwm-card">
                <div className="wwm-card-top">
                  <span className="wwm-chip">{o.way}</span>
                  <span className="wwm-price">{o.price}</span>
                </div>
                <div className="wwm-main">
                  <h2 className="wwm-h2">{o.title}</h2>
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

          <section className="wwm-end">
            <div>
              <h2>Still deciding? Let&apos;s talk.</h2>
              <p>Or see the results first: <a href="https://dmr.agency/case-studies/" target="_blank" rel="noopener noreferrer">case studies on DMR.agency ↗</a></p>
            </div>
            <Link href={CALENDLY} className="wwm-btn">Book a discovery call →</Link>
          </section>
        </div>
      </main>
      <Colophon />
    </>
  );
}
