import type { Metadata } from "next";
import { PageSchema } from "@/lib/seo/page-schema";
import Link from "next/link";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { GROT, INK, PAPER, SERIF, YEL, INK70 } from "@/lib/tokens";
import { ToolsClientShell, type PipelineTool, type AdjacentTool } from "@/components/tools/ToolsClientShell";

// Copy is deliberately "four free tools", not "six": AssetIQ is a platform
// teaser and FactcheckIQ is not shipped yet (pulled out of the launch,
// 30 Jul 2026). Claiming six free tools on a page where two of them can't be
// used is exactly the credibility leak this page exists to avoid.
const OG_TITLE = "EMOS Tools · The Earned-Media Pipeline";
const OG_DESC =
  "Four free tools, in the order they're meant to be used: find the story, find the journalist, score the pitch, track the placement — plus the platform tools that complete the pipeline. Each free tool is a taste of the EMOS Platform.";

export const metadata: Metadata = {
  title: "EMOS Tools · The Earned-Media Pipeline",
  description: OG_DESC,
  alternates: { canonical: "/tools" },
  openGraph: { type: "website", title: OG_TITLE, description: OG_DESC, url: "https://www.syedirfanajmal.com/tools" },
  twitter: { card: "summary_large_image", title: OG_TITLE, description: OG_DESC },
};

const PIPELINE: PipelineTool[] = [
  {
    step: "01",
    id: "tool-signaliq",
    name: "SignalIQ",
    role: "Find the story",
    blurb:
      "Scans open, primary-source signals — SEC filings, research preprints, search and news-coverage data — and ranks the stories rising fastest before the press catches up.",
    href: "/tools/signaliq",
    howItWorksHref: "/tools/signaliq/how-it-works",
    status: "live",
  },
  {
    step: "02",
    id: "tool-assetiq",
    name: "AssetIQ",
    role: "Build the asset",
    blurb:
      "Turns a SignalIQ opportunity into a linkable asset — report, calculator, or quiz — with a 6-step builder engine.",
    href: "/tools/assetiq",
    howItWorksHref: "/tools/assetiq",
    status: "platform",
  },
  {
    step: "03",
    id: "tool-factcheckiq",
    name: "FactCheckIQ",
    role: "Verify the claims",
    blurb:
      "Runs every claim and stat in the asset through a 10-step verification pipeline before a journalist can poke a hole in it.",
    href: "/tools/factcheckiq",
    howItWorksHref: "/tools/factcheckiq",
    // Not shipped. status "soon" makes the card dimmed + non-clickable in
    // ToolsClientShell; href/howItWorksHref are kept so relaunching is a
    // one-word change back to "platform".
    status: "soon",
  },
  {
    step: "04",
    id: "tool-journocollabiq",
    name: "JournoCollabIQ",
    role: "Find the journalist",
    blurb:
      "Surfaces the journalists who actively cover your topic, scores their fit, and drafts a tailored pitch angle for each.",
    href: "/tools/journocollabiq",
    howItWorksHref: "/tools/journocollabiq/how-it-works",
    status: "live",
  },
  {
    step: "05",
    id: "tool-pressiq",
    name: "PressIQ",
    role: "Score the pitch",
    blurb:
      "Scores a HARO, Qwoted, or Featured pitch against a 32-point system and the EMOS framework, with the three fixes that move it most.",
    href: "/tools/pressiq",
    howItWorksHref: "/tools/pressiq/how-it-works",
    status: "live",
  },
  {
    step: "06",
    id: "tool-coverageiq",
    name: "CoverageIQ",
    role: "Track the placement",
    blurb:
      "Logs every pitch from drafted to placed, tracks journalist relationships and follow-ups, and shows your PESO coverage mix.",
    href: "/tools/coverageiq",
    howItWorksHref: "/tools/coverageiq/how-it-works",
    status: "live",
  },
];

const ADJACENT: AdjacentTool[] = [
  {
    id: "tool-collabiq",
    kind: "tool",
    badge: "Free tool",
    name: "PartnerCollabIQ",
    role: "Partnership Intelligence",
    blurb:
      "Discover non-obvious co-marketing partners, score them, generate personalised outreach, and export a 90-day campaign brief.",
    href: "/tools/partnercollabiq",
  },
  {
    id: "calc-authority",
    kind: "tool",
    badge: "Free calculator",
    name: "Authority ROI Calculator",
    role: "Renting vs. owning",
    blurb:
      "What agency retainers, bought links, and sponsored placements actually cost over a year, versus owning authority through earned media.",
    href: "/tools/authority-calculator",
  },
  {
    id: "tool-founder-movers",
    kind: "radar",
    badge: "Live radar",
    name: "Founder Movers",
    role: "Weekly topic rankings",
    blurb:
      "Weekly rankings of founder and Series-A topics by press-coverage momentum, powered by SignalIQ, so you pitch into rising attention before it saturates.",
    href: "/founder-movers",
  },
  {
    id: "tool-earned-media-radar",
    kind: "radar",
    badge: "Live radar",
    name: "Earned Media Radar",
    role: "Live coverage map",
    blurb:
      "A live radar across PR, earned-media, SEO, and GEO beats, built on the same SignalIQ data, with a lens filter to see what's still ownable.",
    href: "/earned-media-radar",
  },
];

export default function ToolsIndexPage() {
  return (
    <div style={{ background: PAPER, fontFamily: SERIF, color: INK }}>
      <PageSchema
        type="CollectionPage"
        path="/tools"
        name={OG_TITLE}
        description={OG_DESC}
        crumbs={[{ name: "Tools", path: "/tools" }]}
        extra={[
          {
            "@type": "ItemList",
            name: "EMOS tools, in pipeline order",
            // Derived from PIPELINE so the list can never drift from the page.
            itemListElement: PIPELINE.filter((t) => t.status === "live").map((t, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: t.name,
              url: `https://www.syedirfanajmal.com${t.href}`,
            })),
          },
        ]}
      />
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      {/* Compact single-bar masthead — matches /resources hero pattern. */}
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
          4 Free · 2 Platform
        </span>

        <h1 className="hub-h1" style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(20px,2.3vw,28px)", lineHeight: 1.15, letterSpacing: "-0.02em", color: INK, margin: 0 }}>
          The earned-media pipeline, <em style={{ fontStyle: "italic" }}>one tool at a time.</em>
        </h1>

        <p style={{ fontFamily: SERIF, fontSize: 13, lineHeight: 1.5, color: INK70, margin: 0, maxWidth: 340, flex: "1 1 260px" }}>
          Four free tools plus the platform tools that complete the pipeline, in the order they&rsquo;re meant to be used. <Link href="/emos-academy" style={{ color: INK }}>EMOS Academy</Link> sequences them for you, guided.
        </p>

        <a
          href="/emos-academy"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "9px 16px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", textDecoration: "none", flexShrink: 0, marginLeft: "auto" }}
        >
          Explore EMOS Academy →
        </a>
      </section>

      <ToolsClientShell pipeline={PIPELINE} adjacent={ADJACENT} />

      <Subscriptions sectionNumber="07" />
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
