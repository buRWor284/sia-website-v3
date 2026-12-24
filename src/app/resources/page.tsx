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
import { GROT, INK, INK55, INK70, PAPER, SERIF, YEL } from "@/lib/tokens";
import { ScrollButtons } from "@/components/ScrollButtons";

// ─── Hero ─────────────────────────────────────────────────────────────────────
// Compact single-bar masthead — badge + headline + short subhead + CTA, one row.
// (Previous version was a 3-col newspaper grid with a vanity stat block and a
// duplicate topic index that just re-teased the filters already in the shell below.)

const Hero = () => (
  <section
    style={{
      background: PAPER,
      borderBottom: `1px solid ${INK}`,
      padding: "18px 56px",
      display: "flex",
      alignItems: "center",
      gap: 20,
      flexWrap: "wrap",
    }}
  >
    <span style={{ display: "inline-block", padding: "4px 9px 5px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", flexShrink: 0 }}>
      {/* Derived from CONTENT in ResourcesClientShell.tsx — cannot go stale */}
      {RESOURCE_COUNT} Resources
    </span>

    <h1 className="hub-h1" style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(20px,2.3vw,28px)", lineHeight: 1.15, letterSpacing: "-0.02em", color: INK, margin: 0, flexShrink: 0 }}>
      Free tools and live data <em style={{ fontStyle: "italic" }}>I&apos;ve built.</em>
    </h1>

    <p style={{ fontFamily: SERIF, fontSize: 13, lineHeight: 1.5, color: INK70, margin: 0, maxWidth: 340, flex: "1 1 260px" }}>
      Plus videos, guides and playbooks on earned media, PR, SEO and AI search.
    </p>

    <a
      href="#resources"
      style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 16px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none", flexShrink: 0, marginLeft: "auto" }}
    >
      Browse All →
    </a>
  </section>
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
      <Hero />
      <IntentLine />
      <ResourcesClientShell episodeCount={getAllEpisodes().length} />
      <Subscriptions sectionNumber={null} />
      </main>
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
