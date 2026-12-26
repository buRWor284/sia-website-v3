import { OWN_TOOL_PAGES } from "@/data/own-tools";
import type { Metadata } from "next";
import { PageSchema } from "@/lib/seo/page-schema";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { CARD_COPY } from "@/components/tools/card-copy";
import { BUILT_ORDER, LIVE_CONTENT, OWN_TOOLS } from "@/components/resources/resources-content";
import { DRAW_CSS } from "@/components/resources/built-cards";
import { NextStep } from "@/components/hub/NextStep";
import { ToolVideoStage } from "@/components/tools/ToolVideos";
import { TOOL_VIDEOS } from "@/data/tool-videos";
import { EMOS_COVERS, TOOL_MEDIA } from "@/components/tools/tool-media";
import { ToolsBrowser, type ToolItem } from "@/components/tools/ToolsBrowser";
import "@/components/hub/hub.css";

const OG_TITLE = "Free Earned Media Tools · From Story to Coverage";
const OG_DESC =
  "Free tools to help you get press coverage: find a story, find the right journalist, score your pitch and track the result. Plus tools inside the EMOS Platform and tools I built for my own work.";

export const metadata: Metadata = {
  title: OG_TITLE,
  description: OG_DESC,
  alternates: { canonical: "/tools" },
  openGraph: { type: "website", title: OG_TITLE, description: OG_DESC, url: "https://www.syedirfanajmal.com/tools" },
  twitter: { card: "summary_large_image", title: OG_TITLE, description: OG_DESC },
};

/**
 * "soon" = announced but not usable yet. The card has a cream strip, says "Coming soon"
 * and opens the page that explains the tool. To relaunch one, flip its status to
 * "platform" or "live"; nothing else needs to change.
 */
type PipelineTool = { step: string; id: string; name: string; href: string; howItWorksHref: string; status: "live" | "platform" | "soon" };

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

const STATUS = {
  live:     { access: "free",     look: "free",   label: "Free",                 cta: "Open the tool" },
  platform: { access: "platform", look: "light",  label: "Inside EMOS Platform", cta: "See the preview" },
  soon:     { access: "soon",     look: "light",  label: "Coming soon",          cta: "See how it will work" },
} as const;

const STEPS: ToolItem[] = PIPELINE.map((t) => {
  const copy = CARD_COPY[t.id];
  return {
    ...STATUS[t.status], id: t.id, group: "emos", step: Number(t.step), name: t.name, benefit: copy?.benefit, how: copy?.how ?? "", href: t.href,
    howItWorksHref: t.howItWorksHref === t.href ? undefined : t.howItWorksHref, media: EMOS_COVERS[t.id],
  };
});

// Every other tool comes straight from resources-content.ts, so one added there
// shows here too and cannot be forgotten. Radars are on /radars.
const rank = (id: string) => { const n = BUILT_ORDER.indexOf(id); return n < 0 ? BUILT_ORDER.length : n; };
const OTHER: ToolItem[] = LIVE_CONTENT.flatMap((c): ToolItem[] => {
  if (c.type !== "tool" || PIPELINE.some((t) => t.id === c.id)) return [];
  const copy = CARD_COPY[c.id];
  return [{
    id: c.id, group: "other", access: c.note ? "soon" : "free", look: c.note ? "dashed" : "free", label: c.note ?? (c.badge === "Calculator" ? "Free calculator" : "Free"),
    name: copy?.name ?? c.title, benefit: copy?.benefit, how: copy?.how ?? c.newsDeck, cta: c.cta, href: c.href, media: TOOL_MEDIA[c.id],
  }];
}).sort((a, b) => Number(a.access === "soon") - Number(b.access === "soon") || rank(a.id) - rank(b.id));

// A tool with a page in own-tools.ts links to it. One without (Read Receipts) goes to the contact page.
const OWN: ToolItem[] = OWN_TOOLS.map((t) => {
  const page = OWN_TOOL_PAGES.find((p) => p.id === t.id);
  return {
  id: t.id, group: "own", access: t.ready ? "client" : "soon", look: t.ready ? "own" : "dashed", label: t.ready ? "With client projects" : t.note,
  name: t.name, benefit: t.benefit, how: t.blurb, cta: page ? "See how it works" : "Ask about it", href: page ? `/tools/${page.slug}` : "/contact", media: TOOL_MEDIA[t.id],
  };
});

const ITEMS = [...STEPS, ...OTHER, ...OWN];
// Counted from the cards. Tools that are paid or not open yet are left out.
const FREE_TOOLS = ITEMS.filter((t) => t.access === "free").length;

export default function ToolsIndexPage() {
  return (
    <div className="hub">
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
      <style>{DRAW_CSS}</style>
      <main>
        <div className="hb-band hb-px">
          <span className="hb-tag hb-cap">{FREE_TOOLS} free tools</span>
          <h1>Free tools to help you <em>get press coverage.</em></h1>
          <p className="hb-sub">Find a story, pitch the right journalist and track the result.</p>
        </div>

        <ToolsBrowser items={ITEMS} videos={<ToolVideoStage videos={TOOL_VIDEOS} />} />

        <section className="hb-sec hb-px">
          <div className="hb-lnk"><p>Want to see what the press is covering right now?</p><a className="hb-cap" href="/radars">See the radars →</a></div>
        </section>

        <NextStep than="free tools?" />
        <Subscriptions sectionNumber={null} />
      </main>
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
