import type { Metadata } from "next";
import Link from "next/link";
import { Colophon } from "@/components/bureau";
import { PageSchema } from "@/lib/seo/page-schema";
import { CALENDLY } from "@/lib/tokens";
import { VIDEO_TESTIMONIALS } from "@/data/video-testimonials";
import { TESTIMONIALS } from "@/data/testimonials";
import { TestimonialBrowser } from "./TestimonialBrowser";
import "./testimonials.css";

// All testimonials in one place (26 Dec 2026). Quotes live in
// src/data/testimonial-quotes.ts and are word for word. No review stars or
// Review schema here on purpose: Google ignores self-published ones.

const TITLE = "Testimonials · Clients, Event Hosts and Peers";
const DESCRIPTION = `What ${TESTIMONIALS.length} clients, event hosts and colleagues say about working with Syed Irfan Ajmal, word for word, plus ${VIDEO_TESTIMONIALS.length} video testimonials.`;

// Results the people below describe in their own words. The three biggest are
// already the black cards, so the strip shows different ones.
const STATS = [
  { num: "10×", label: "Organic traffic", sub: "Bilal Memon, Quran Academy" },
  { num: "#4", label: "On Google, 160K searches a month", sub: "Azzam Sheikh, National Tyres & Autocare" },
  { num: "1 → 27", label: "Domain rating in 2 months", sub: "Trent Carter, Curednation" },
  { num: `${TESTIMONIALS.length + VIDEO_TESTIMONIALS.length}`, label: "Testimonials on file", sub: `${TESTIMONIALS.length} written, ${VIDEO_TESTIMONIALS.length} on video` },
] as const;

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

export default function TestimonialsPage() {
  return (
    <>
      <PageSchema type="CollectionPage" path="/testimonials" name={TITLE} description={DESCRIPTION} crumbs={[{ name: "Testimonials", path: "/testimonials" }]} />
      <main className="tst">
        <div className="tst-in">
          <header className="tst-hero">
            <div>
              <span className="tst-chip">Testimonials</span>
              <h1>What people say, <em><span>word for word.</span></em></h1>
              <p className="tst-lede">Clients, event hosts and people I have worked with. Nothing is reworded. Where a quote is shortened you will see three dots or a link to read it in full.</p>
            </div>
          </header>
        </div>

        <dl className="tst-stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{s.label}<small>{s.sub}</small></dt>
              <dd>{s.num}</dd>
            </div>
          ))}
        </dl>

        <TestimonialBrowser />

        <div className="tst-in">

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
