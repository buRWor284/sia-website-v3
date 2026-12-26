import type { Metadata } from "next";
import "@/components/hub/hub.css";
import { PageSchema } from "@/lib/seo/page-schema";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { NextStep } from "@/components/hub/NextStep";
import { SectionHead } from "@/components/hub/SectionHead";
import { RadarsBrowser, type RadarItem } from "@/components/radars/RadarsBrowser";
import { DRAW_CSS } from "@/components/resources/built-cards";
import { BUILT_ORDER, LIVE_CONTENT } from "@/components/resources/resources-content";
import { CARD_COPY } from "@/components/tools/card-copy";

const TITLE = "Press Radars · What the Press Is Covering";
const DESC = "Free radars that track news coverage of earned media, SEO, AI search, founder topics and Saudi Arabia. Find a topic that is rising, then pitch it while it still matters.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/radars" },
  openGraph: { type: "website", title: TITLE, description: DESC, url: "https://www.syedirfanajmal.com/radars" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

// Every radar in resources-content.ts shows here by itself. Only the ones that
// are not live need a line below.
const NOT_LIVE: Partial<Record<string, Pick<RadarItem, "kind" | "label">>> = {
  "radar-ksa-culture": { kind: "snapshot", label: "Snapshot · Sep to Dec 2026" },
  "radar-ksa-arabic": { kind: "arabic", label: "Radars in Arabic" },
};
const rank = (id: string) => { const n = BUILT_ORDER.indexOf(id); return n < 0 ? BUILT_ORDER.length : n; };

const RADARS: RadarItem[] = LIVE_CONTENT.flatMap((c): RadarItem[] => {
  if (c.type !== "radar") return [];
  const copy = CARD_COPY[c.id];
  return [{
    id: c.id, look: "radar", ...(NOT_LIVE[c.id] ?? { kind: "live", label: "Live radar" }),
    group: c.topics.includes("saudi-arabia") ? "saudi" : "marketing",
    name: copy?.name ?? c.title, benefit: copy?.benefit, how: copy?.how ?? c.newsDeck, cta: c.cta, href: c.href,
  }];
}).sort((a, b) => rank(a.id) - rank(b.id));

export default function RadarsPage() {
  return (
    <div className="hub">
      <PageSchema
        type="CollectionPage"
        path="/radars"
        name={TITLE}
        description={DESC}
        crumbs={[{ name: "Radars", path: "/radars" }]}
        extra={[{
          "@type": "ItemList",
          name: "Press radars",
          itemListElement: RADARS.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, url: `https://www.syedirfanajmal.com${r.href}` })),
        }]}
      />
      <style>{DRAW_CSS}</style>
      <main>
        <div className="hb-band hb-px">
          <span className="hb-tag hb-cap">{RADARS.length} free radars</span>
          <h1>See what the press <em>is covering.</em></h1>
          <p className="hb-sub">Each radar tracks the news on one subject. Find a topic that is rising, then pitch it while it still matters.</p>
        </div>

        <RadarsBrowser items={RADARS} />

        <section className="hb-sec hb-px">
          <SectionHead title="How to use a radar" />
          <div className="hb-how">
            <div><b>1</b><h3>Pick a subject</h3><p>Choose the radar closest to what you do.</p></div>
            <div><b>2</b><h3>Find a topic that is rising</h3><p>More coverage means journalists are interested now.</p></div>
            <div><b>3</b><h3>Pitch it</h3><p>Find the right person with <a href="/tools/journocollabiq">JournoCollabIQ</a>, then score your pitch with <a href="/tools/pressiq">PressIQ</a>.</p></div>
          </div>
        </section>

        <NextStep than="the free radars?" />
        <Subscriptions sectionNumber={null} />
      </main>
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
