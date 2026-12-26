import type { Metadata } from "next";
import "@/components/hub/hub.css";
import { PageSchema } from "@/lib/seo/page-schema";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { GuidesBrowser } from "@/components/guides/GuidesBrowser";
import { NeedPicker } from "@/components/guides/NeedPicker";
import { NextStep } from "@/components/hub/NextStep";
import { DRAW_CSS } from "@/components/resources/built-cards";
import { PressSection } from "@/components/resources/PressSection";
import { PodcastTeaser } from "@/components/resources/ResourcesClientShell";
import { GUIDE_COUNT } from "@/components/resources/resources-content";
import { getAllEpisodes } from "@/lib/podcast";

// The page behind "Resources" in the menu: a picker, panels for /tools and
// /radars, then the guides. It was at /guides for an hour on 26 Dec 2026, so
// /guides still shows this page (rewrites in next.config.ts).
const TITLE = "Resources · Free Guides, Playbooks & Videos";
const DESC = "Free guides, playbooks, infographics and videos on earned media, PR, SEO and AI search, by Syed Irfan Ajmal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/resources" },
  openGraph: { type: "website", title: TITLE, description: DESC, url: "https://www.syedirfanajmal.com/resources" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function GuidesPage() {
  return (
    <div className="hub">
      <PageSchema type="CollectionPage" path="/resources" name={TITLE} description={DESC} crumbs={[{ name: "Resources", path: "/resources" }]} />
      <style>{DRAW_CSS}</style>
      <main>
        <div className="hb-band hb-px">
          <div className="hb-rt">
            <h1>Free guides, playbooks <i>and videos.</i></h1>
            <p>On earned media, PR, SEO and AI search.</p>
            <span className="hb-tag hb-cap">{GUIDE_COUNT} guides and videos</span>
          </div>
          <h2 className="hb-pk-h">What do you want to <em>do today?</em></h2>
          <NeedPicker />
        </div>

        <GuidesBrowser />
        <NextStep than="free guides?" />
        <PodcastTeaser episodeCount={getAllEpisodes().length} />
        <PressSection />
        <Subscriptions sectionNumber={null} />
      </main>
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
