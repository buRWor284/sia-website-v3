import type { Metadata } from "next";
import { PageSchema } from "@/lib/seo/page-schema";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { CARD_COPY } from "@/components/tools/card-copy";
import { BUILT_ORDER, LIVE_CONTENT, OWN_TOOLS, type ContentItem } from "@/components/resources/resources-content";
import { GROT, INK, PAPER, SERIF, YEL } from "@/lib/tokens";
import { ToolVideoGrid } from "@/components/tools/ToolVideos";
import { TOOL_VIDEOS } from "@/data/tool-videos";
import { ToolsClientShell, type PipelineTool, type ExtraTool } from "@/components/tools/ToolsClientShell";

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
    href: "/tools/signaliq",
    howItWorksHref: "/tools/signaliq/how-it-works",
    status: "live",
  },
  {
    step: "02",
    id: "tool-assetiq",
    name: "AssetIQ",
    href: "/tools/assetiq",
    howItWorksHref: "/tools/assetiq",
    status: "platform",
  },
  {
    step: "03",
    id: "tool-factcheckiq",
    name: "FactCheckIQ",
    href: "/tools/factcheckiq",
    howItWorksHref: "/tools/factcheckiq",
    // Not shipped: the card is dashed, says "Coming soon" and opens the page
    // that explains it. Relaunching is a one-word change back to "platform".
    status: "soon",
  },
  {
    step: "04",
    id: "tool-journocollabiq",
    name: "JournoCollabIQ",
    href: "/tools/journocollabiq",
    howItWorksHref: "/tools/journocollabiq/how-it-works",
    status: "live",
  },
  {
    step: "05",
    id: "tool-pressiq",
    name: "PressIQ",
    href: "/tools/pressiq",
    howItWorksHref: "/tools/pressiq/how-it-works",
    status: "live",
  },
  {
    step: "06",
    id: "tool-coverageiq",
    name: "CoverageIQ",
    href: "/tools/coverageiq",
    howItWorksHref: "/tools/coverageiq/how-it-works",
    status: "live",
  },
];

// Everything outside the six steps comes straight from resources-content.ts, so
// a tool or radar added there shows here too and cannot be forgotten.
const toCard = (c: ContentItem): ExtraTool[] => {
  if (c.type !== "tool" && c.type !== "radar") return [];
  const copy = CARD_COPY[c.id];
  const kind = c.type === "radar" ? "radar" : c.note ? "soon" : "tool";
  const badge = kind !== "tool" ? c.badge : c.badge === "Calculator" ? "Free calculator" : "Free tool";
  return [{ id: c.id, kind, badge, name: copy?.name ?? c.title, benefit: copy?.benefit, blurb: copy?.how ?? c.newsDeck, note: c.note, cta: c.cta, href: c.href }];
};
const inOrder = (a: ExtraTool, b: ExtraTool) => {
  const rank = (t: ExtraTool) => { const n = BUILT_ORDER.indexOf(t.id); return n < 0 ? BUILT_ORDER.length : n; };
  return Number(a.kind === "soon") - Number(b.kind === "soon") || rank(a) - rank(b);
};
const EXTRA = LIVE_CONTENT.filter((c) => !PIPELINE.some((t) => t.id === c.id)).flatMap(toCard).sort(inOrder);
const OTHER_TOOLS = EXTRA.filter((t) => t.kind !== "radar");
const RADARS = EXTRA.filter((t) => t.kind === "radar");
// No page of their own yet, so the button goes to the contact page.
const OWN: ExtraTool[] = OWN_TOOLS.map(({ ready, ...t }) => ({ ...t, kind: ready ? "own" : "soon", tile: true, cta: "Ask About It", href: "/contact" }));
const FREE_TOOLS = PIPELINE.filter((t) => t.status === "live").length + OTHER_TOOLS.filter((t) => t.kind === "tool").length;

// The narrated video leads; the silent walkthroughs follow in pipeline order.
const VIDEOS = [...TOOL_VIDEOS].sort((a, b) => Number(!!a.silent) - Number(!!b.silent));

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
      {/* ── Title ────────────────────────────────────────────────────────── */}
      {/* Black band, as on /resources. It covers the whole page; the six EMOS
          steps are explained in their own section below. */}
      <section className="px-page" style={{ background: INK, borderBottom: `4px solid ${YEL}`, padding: "30px 56px 32px" }}>
        <span style={{ display: "inline-block", padding: "6px 9px", background: YEL, color: INK, fontFamily: GROT, fontWeight: 800, fontSize: 11, lineHeight: 1, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          {FREE_TOOLS} free tools · {RADARS.length} free radars
        </span>
        <h1 style={{ margin: "14px 0 0", fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(28px, 3.9vw, 52px)", lineHeight: 1.12, letterSpacing: "-0.02em", color: PAPER }}>
          Free tools to help you <em style={{ fontStyle: "italic", color: YEL }}>get press coverage.</em>
        </h1>
        <p style={{ margin: "12px 0 0", maxWidth: 680, fontFamily: SERIF, fontSize: 18, lineHeight: 1.45, color: "rgba(241,235,222,.82)" }}>
          Find a story, pitch the right journalist and track the result. Plus radars that show what the press is covering.
        </p>
      </section>

      <ToolsClientShell pipeline={PIPELINE} otherTools={OTHER_TOOLS} radars={RADARS} ownTools={OWN} videos={<ToolVideoGrid videos={VIDEOS} />} videoCount={TOOL_VIDEOS.length} />

      <Subscriptions sectionNumber="07" />
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
