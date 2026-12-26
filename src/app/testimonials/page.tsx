import type { Metadata } from "next";
import Link from "next/link";
import { Colophon } from "@/components/bureau";
import { PageSchema } from "@/lib/seo/page-schema";
import { CALENDLY } from "@/lib/tokens";
import { QUOTES } from "@/data/testimonial-quotes";
import { VIDEO_TESTIMONIALS } from "@/data/video-testimonials";
import { TESTIMONIALS, type TestimonialEntry, type TestimonialGroup } from "@/data/testimonials";
import { VideoGrid } from "./VideoGrid";
import "./testimonials.css";

// All testimonials in one place (26 Dec 2026). Quotes live in
// src/data/testimonial-quotes.ts and are word for word. No review stars or
// Review schema here on purpose: Google ignores self-published ones.

const TITLE = "Testimonials · Clients, Event Hosts and Peers";
const DESCRIPTION = `What ${TESTIMONIALS.length} clients, event hosts and colleagues say about working with Syed Irfan Ajmal, word for word, plus ${VIDEO_TESTIMONIALS.length} video testimonials.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/testimonials" },
  openGraph: {
    type: "website",
    siteName: "Syed Irfan Ajmal",
    url: "https://www.syedirfanajmal.com/testimonials",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const SECTIONS: ReadonlyArray<{ id: TestimonialGroup; nav: string; h: string; p: string }> = [
  { id: "clients", nav: "Clients and partners", h: "Clients and partners.", p: "SEO, content and digital PR work, most of it done with my team at DMR.agency." },
  { id: "speaking", nav: "Speaking and training", h: "Speaking and training.", p: "People who booked me, hosted me or sat in the audience." },
  { id: "people", nav: "Team, peers and professor", h: "Team, peers and my professor.", p: "People I employed, trained, worked beside or learned from. Each card says which." },
];

const inGroup = (g: TestimonialGroup) => TESTIMONIALS.filter((t) => t.group === g);
const initials = (name: string) => name.split(" ").slice(0, 2).map((w) => w[0]).join("");

function Card({ t, featured }: { t: TestimonialEntry; featured?: boolean }) {
  return (
    <figure className={featured ? "tst-card tst-card--dark" : "tst-card"}>
      {t.tag && <p className="tst-tag">{t.tag}</p>}
      <div className="tst-text">
        <blockquote className="tst-short">&ldquo;{QUOTES[t.id]}&rdquo;</blockquote>
        {t.full && (
          <details>
            <summary aria-label={`Full testimonial from ${t.name}`}><span className="tst-open">Read it in full</span><span className="tst-close">Show less</span></summary>
            <blockquote>{t.full.map((p, i) => <p key={i}>{i === 0 && "\u201c"}{p}{i === t.full!.length - 1 && "\u201d"}</p>)}</blockquote>
          </details>
        )}
      </div>
      <figcaption>
        {t.photo
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={t.photo} alt="" width={56} height={56} loading="lazy" decoding="async" />
          : <span className="tst-init" aria-hidden="true">{initials(t.name)}</span>}
        <span><b>{t.name}</b>{t.role}<small>{t.source}</small></span>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsPage() {
  return (
    <>
      <PageSchema type="CollectionPage" path="/testimonials" name={TITLE} description={DESCRIPTION} crumbs={[{ name: "Testimonials", path: "/testimonials" }]} />
      <main className="tst">
        <div className="tst-in">
          <header className="tst-hero">
            <div>
              <span className="tst-chip">Testimonials</span>
              <h1>What people say, word for word.</h1>
              <p className="tst-lede">Clients, event hosts and people I have worked with. Nothing is reworded. Where a quote is shortened you will see three dots or a link to read it in full.</p>
            </div>
            <nav className="tst-nav" aria-label="Testimonials on this page">
              <a href="#clients"><b>{inGroup("clients").length}</b>{SECTIONS[0].nav}</a>
              <a href="#videos"><b>{VIDEO_TESTIMONIALS.length}</b>On video</a>
              <a href="#speaking"><b>{inGroup("speaking").length}</b>{SECTIONS[1].nav}</a>
              <a href="#people"><b>{inGroup("people").length}</b>{SECTIONS[2].nav}</a>
            </nav>
          </header>

          {SECTIONS.map((s) => (
            <div key={s.id}>
              <section id={s.id} className="tst-sec">
                <h2>{s.h}</h2>
                <p className="tst-sub">{s.p}</p>
                <div className="tst-grid">
                  {inGroup(s.id).map((t, i) => <Card key={t.id} t={t} featured={s.id === "clients" && i < 3} />)}
                </div>
              </section>
              {s.id === "clients" && (
                <section id="videos" className="tst-sec">
                  <h2>On video.</h2>
                  <p className="tst-sub">Short clips, recorded by the people themselves.</p>
                  <VideoGrid />
                </section>
              )}
            </div>
          ))}

          <p className="tst-src">
            Most of these are public recommendations on{" "}
            <a href="https://www.linkedin.com/in/syedirfanajmal/details/recommendations/" target="_blank" rel="noopener noreferrer">my LinkedIn profile ↗</a>.
            Client reviews of my agency are on{" "}
            <a href="https://www.trustpilot.com/review/dmr.agency" target="_blank" rel="noopener noreferrer">Trustpilot ↗</a>.
            Job titles are current, so many are newer than the work described.
          </p>

          <section className="tst-end">
            <div>
              <h2>Want results like these?</h2>
              <p>Read the case studies, see the four ways to work with me, or book a call.</p>
            </div>
            <div className="tst-btns">
              <Link href={CALENDLY} className="tst-btn">Book a discovery call →</Link>
              <Link href="/work-with-me" className="tst-btn tst-btn--line">Ways to work →</Link>
              <a href="https://dmr.agency/case-studies/" target="_blank" rel="noopener noreferrer" className="tst-btn tst-btn--line">Case studies ↗</a>
            </div>
          </section>
        </div>
      </main>
      <Colophon />
    </>
  );
}
