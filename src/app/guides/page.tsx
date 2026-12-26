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

// Was /resources until 26 Dec 2026. "Resources" is now the name of the menu
// group that holds tools, radars and guides; /resources forwards here
// (next.config.ts). The guides themselves keep their /resources/... addresses.
const TITLE = "Guides · Free Playbooks, Infographics & Videos";
const DESC = "Free guides, playbooks, infographics and videos on earned media, PR, SEO and AI search, by Syed Irfan Ajmal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/guides" },
  openGraph: { type: "website", title: TITLE, description: DESC, url: "https://www.syedirfanajmal.com/guides" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

export default function GuidesPage() {
  return (
    <div className="hub">
      <PageSchema type="CollectionPage" path="/guides" name={TITLE} description={DESC} crumbs={[{ name: "Guides", path: "/guides" }]} />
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
