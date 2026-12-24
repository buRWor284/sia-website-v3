import type { Metadata } from "next";
import { PageSchema } from "@/lib/seo/page-schema";
import { Colophon, Subscriptions } from "@/components/bureau";

export const metadata: Metadata = {
  title: "Resources · Free Tools, Live Radars & Guides",
  description:
    "Free PR tools, press-coverage radars (including three on Saudi Arabia), explainer videos and practical guides on earned media and AI search, by Syed Irfan Ajmal.",
  openGraph: {
    title: "Resources · Free Tools, Live Radars & Guides",
    description: "Free PR tools, live press-coverage radars, explainer videos and guides on earned media and AI search.",
  },
  alternates: { canonical: "/resources" },
};
import { ResourcesClientShell, RESOURCE_COUNT } from "@/components/resources/ResourcesClientShell";
import { IntentLine } from "@/components/resources/IntentLine";
import { getAllEpisodes } from "@/lib/podcast";
import { GROT, INK, PAPER, SERIF, YEL } from "@/lib/tokens";
import { ScrollButtons } from "@/components/ScrollButtons";

// ─── Title ────────────────────────────────────────────────────────────────────
// Sits inside the black "I want to" band (IntentLine), so the page has one top
// bar instead of two.

const Title = () => (
  <div className="il-top">
    <h1 style={{ fontFamily: SERIF, fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.01em", color: PAPER }}>
      Free tools and live data <em style={{ fontStyle: "italic" }}>I&apos;ve built.</em>
    </h1>
    <p style={{ margin: 0, fontFamily: SERIF, fontSize: 15, lineHeight: 1.45, color: "rgba(241,235,222,.78)" }}>
      Plus videos, guides and playbooks on earned media, PR, SEO and AI search.
    </p>
    <span className="il-count" style={{ padding: "6px 9px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 11, lineHeight: 1, letterSpacing: "0.14em", textTransform: "uppercase" }}>
      {/* Derived from resources-content.ts, so it cannot go stale. */}
      {RESOURCE_COUNT} Resources
    </span>
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ResourcesPage() {
  return (
    <div style={{ background: PAPER, fontFamily: SERIF, color: INK }}>
      <PageSchema
        type="CollectionPage"
        path="/resources"
        name="Resources · Free Tools, Live Radars & Guides"
        description={metadata.description as string}
        crumbs={[{ name: "Resources", path: "/resources" }]}
      />
      <main>
      <IntentLine top={<Title />} />
      <ResourcesClientShell episodeCount={getAllEpisodes().length} />
      <Subscriptions sectionNumber={null} />
      </main>
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
