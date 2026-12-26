"use client";

import { VideoDialog } from "@/components/VideoDialog";
import type { ContentItem } from "@/components/resources/resources-content";
import { TOOL_VIDEOS, toolVideo } from "@/data/tool-videos";

// Cards under "Videos and courses" on /resources. Press the cover and the video
// plays in the large player on the same page (VideoDialog). A video that is not
// listed here falls back to the plain card that opens YouTube.

type Playable = { /** Left out: the cover opens `more` instead of the player. */ embed?: string; cover: string; length: string; more: { label: string; href: string } };

const pressiq = toolVideo("pressiq");
// Built from tool-videos.ts, not the YouTube playlist, because the "SignalIQ"
// video in that playlist is the AssetIQ recording uploaded twice.
const others = TOOL_VIDEOS.filter((v) => v.key !== "pressiq");
const COURSE = "PLY3hQIOPokOPlMnsJ_GqCIsAlaipM5j7j";

const PLAYABLE: Record<string, Playable> = {
  ...(pressiq && {
    "video-pressiq-explainer": { embed: pressiq.id, cover: "pressiq-cover", length: pressiq.length, more: { label: "Open PressIQ →", href: "/tools/pressiq" } },
  }),
  ...(others.length > 0 && {
    "video-emos-tools": {
      embed: others.length > 1 ? `${others[0].id}?playlist=${others.slice(1).map((v) => v.id).join(",")}` : others[0].id,
      cover: "video-tools-cover", length: `${others.length} videos · no sound`, more: { label: "Pick one tool →", href: "/tools#videos" },
    },
  }),
  // Lecture 1 has "Allow embedding" off on YouTube (checked 26 Dec 2026), so the
  // course cannot play here. Once it is on, add: embed: `videoseries?list=${COURSE}`
  "video-inbound-course-urdu": { cover: "video-course-cover", length: "5 lectures", more: { label: "Open on YouTube ↗", href: `https://www.youtube.com/playlist?list=${COURSE}` } },
};

export const isPlayable = (c: ContentItem): boolean => c.id in PLAYABLE;

export function VideoCard({ c, tag }: { c: ContentItem; tag: string }) {
  const v = PLAYABLE[c.id];
  const ext = v.more.href.startsWith("http");
  const cover = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/assets/tools/${v.cover}.webp`} alt="" width={1280} height={720} loading="lazy" decoding="async" />
      <span className="vd-play" aria-hidden="true">▶</span>
    </>
  );
  return (
    <article className="hb-gc hb-vd hb-vc">
      {v.embed
        ? <VideoDialog id={v.embed} title={c.title} length={v.length} className="vd-thumb">{cover}</VideoDialog>
        : <a className="vd-thumb" href={v.more.href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined} aria-label={`Watch on YouTube: ${c.title}, ${v.length}`}>{cover}</a>}
      <span className="hb-cap">{tag}</span>
      <h3>{c.title}</h3>
      <p>{c.newsDeck}</p>
      <div className="hb-cta"><span>{v.length}</span><a href={v.more.href} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{v.more.label}</a></div>
    </article>
  );
}
