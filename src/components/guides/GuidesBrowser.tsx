"use client";

import { useEffect, useMemo, useState } from "react";
import { VideoCard, isPlayable } from "./VideoCard";
import { FilterBar } from "@/components/hub/FilterBar";
import { Dial } from "@/components/hub/PictureCard";
import { SectionHead } from "@/components/hub/SectionHead";
import { getCardCta, getCardHref, isExternal } from "@/components/resources/links";
import { GUIDES, isOfType, type ContentItem, type ContentType, type TopicKey } from "@/components/resources/resources-content";
import { TOOL_MEDIA } from "@/components/tools/tool-media";

type GuideType = Extract<ContentType, "playbook" | "guide" | "infographic" | "video">;

const TYPES: { key: GuideType; label: string; hash: string }[] = [
  { key: "playbook", label: "Playbooks", hash: "playbooks" },
  { key: "guide", label: "Guides", hash: "guides" },
  { key: "infographic", label: "Infographics", hash: "infographics" },
  { key: "video", label: "Videos", hash: "videos" },
];

const TOPICS: { key: TopicKey; label: string }[] = ([
  { key: "pr", label: "PR & Earned Media" },
  { key: "seo", label: "SEO" },
  { key: "content-marketing", label: "Content Marketing" },
  { key: "personal-branding", label: "Personal Branding" },
  { key: "writing", label: "Writing" },
  { key: "strategy", label: "Strategy" },
  { key: "neuromarketing", label: "Neuromarketing" },
  { key: "backlinks", label: "Link Building" },
] as { key: TopicKey; label: string }[]).filter((t) => GUIDES.some((c) => c.topics.includes(t.key)));

// Links people saved from the older version of this page.
const MOVED: Record<string, string> = { tools: "/tools", radars: "/radars", emos: "/resources/emoscurriculum" };

const TAG: Record<string, string> = {
  "kit-journo": "Checklist",
  "video-emos-tools": "Tool videos",
  "video-inbound-course-urdu": "Free course · in Urdu",
};
const TYPE_NAME: Record<GuideType, string> = { playbook: "Playbook", guide: "Guide", infographic: "Infographic", video: "Video" };

const linkProps = (c: ContentItem) => ({
  href: getCardHref(c) ?? undefined,
  ...(isExternal(c) ? { target: "_blank", rel: "noopener noreferrer" } : {}),
});

const tagOf = (c: ContentItem) => TAG[c.id] ?? TYPE_NAME[c.type as GuideType];

function GuideCard({ c }: { c: ContentItem }) {
  return (
    <a className={`hb-gc${c.type === "video" ? " hb-vd" : ""}`} {...linkProps(c)}>
      <span className="hb-cap">{tagOf(c)}</span>
      <h3>{c.title}</h3>
      <p>{c.newsDeck}</p>
      <span className="hb-cta">{getCardCta(c)} {isExternal(c) ? "↗" : "→"}</span>
    </a>
  );
}

function Doors() {
  const tools = [["tool-signaliq", "SignalIQ", "/tools/signaliq"], ["tool-pressiq", "PressIQ", "/tools/pressiq"], ["tool-journocollabiq", "JournoCollabIQ", "/tools/journocollabiq"]];
  const radars = [["radar-ksa-culture", "Saudi culture", "/ksa-culture-radar"], ["radar-ksa-tourism", "Saudi tourism", "/ksa-tourism-radar"], ["tool-earned-media-radar", "Earned media", "/earned-media-radar"]];
  return (
    <section className="hb-sec hb-px">
      <div className="hb-drs">
        <div className="hb-dr hb-y">
          <h2>Free tools</h2>
          <p>Find a story, score your pitch, pick the right journalist.</p>
          <div className="hb-dr-t">
            {tools.map(([id, name, href]) => (
              <a key={id} href={href}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={TOOL_MEDIA[id].still} alt="" width={640} height={400} loading="lazy" decoding="async" />
                {name}
              </a>
            ))}
          </div>
          <a className="hb-go hb-cap" href="/tools">See all tools →</a>
        </div>
        <div className="hb-dr hb-k">
          <h2>Press radars</h2>
          <p>See what the press is covering, so you pitch at the right time.</p>
          <div className="hb-dr-t">
            {radars.map(([id, name, href]) => <a key={id} href={href}><span className="hb-dl"><Dial id={id} /></span>{name}</a>)}
          </div>
          <a className="hb-go hb-cap" href="/radars">See all radars →</a>
        </div>
      </div>
    </section>
  );
}

export function GuidesBrowser() {
  const [type, setType] = useState<"all" | GuideType>("all");
  const [topics, setTopics] = useState<ReadonlySet<TopicKey>>(new Set());

  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1).toLowerCase();
      if (MOVED[hash]) { window.location.replace(MOVED[hash]); return; }
      const match = TYPES.find((t) => t.hash === hash);
      if (!match && hash !== "all") return;
      setType(match ? match.key : "all");
      setTopics(new Set());
      requestAnimationFrame(() => document.getElementById("library")?.scrollIntoView());
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const pickType = (key: "all" | GuideType) => {
    setType(key);
    setTopics(new Set());
    window.history.replaceState(null, "", `#${TYPES.find((t) => t.key === key)?.hash ?? "all"}`);
  };
  const toggleTopic = (key: TopicKey) => setTopics((cur) => {
    const next = new Set(cur);
    if (!next.delete(key)) next.add(key);
    return next;
  });

  const shown = useMemo(
    () => GUIDES.filter((c) => (type === "all" || isOfType(c, type)) && (topics.size === 0 || c.topics.some((t) => topics.has(t)))),
    [type, topics],
  );
  const reads = shown.filter((c) => !c.archive && c.type !== "video").sort((a, b) => Number(b.y) - Number(a.y) || Number(b.type === "guide") - Number(a.type === "guide"));
  const videos = shown.filter((c) => !c.archive && c.type === "video");
  const archive = shown.filter((c) => c.archive);
  const tabs = [
    { key: "all" as const, label: "All", n: GUIDES.length },
    ...TYPES.map((t) => ({ key: t.key, label: t.label, n: GUIDES.filter((c) => isOfType(c, t.key)).length })),
  ];

  return (
    <div id="library" style={{ scrollMarginTop: "var(--site-header-h, 110px)" }}>
      <FilterBar tabs={tabs} tab={type} onTab={pickType} pillsLabel="Topic" pills={TOPICS} active={topics} onPill={toggleTopic} onClear={() => setTopics(new Set())} count={shown.length} aside={<a href="/resources/emoscurriculum">EMOS Academy view</a>} />

      {type === "all" && topics.size === 0 && <Doors />}

      {reads.length > 0 && (
        <section className="hb-sec hb-px">
          <SectionHead title="Guides, checklists and playbooks" count={reads.length} />
          <div className="hb-grid">{reads.map((c) => <GuideCard key={c.id} c={c} />)}</div>
        </section>
      )}
      {videos.length > 0 && (
        <section className="hb-sec hb-px">
          <SectionHead title="Videos and courses" count={videos.length} />
          <div className="hb-grid">{videos.map((c) => (isPlayable(c) ? <VideoCard key={c.id} c={c} tag={tagOf(c)} /> : <GuideCard key={c.id} c={c} />))}</div>
        </section>
      )}
      {archive.length > 0 && (
        <section className="hb-sec hb-px">
          <SectionHead title="Archive" goal="Older work, still useful." count={archive.length} />
          {archive.map((c) => (
            <a key={c.id} className="hb-ar" {...linkProps(c)}>
              <div>{c.title}<small>{c.newsDeck}</small></div>
              <span>{c.y}{c.updated ? ` · updated ${c.updated}` : ""}</span>→
            </a>
          ))}
        </section>
      )}
      {(type === "all" || type === "infographic") && topics.size === 0 && (
        <section className="hb-sec hb-px"><p className="hb-nx-m">Want only the infographics? <a href="/infographics">See them all on one page</a>.</p></section>
      )}
      {shown.length === 0 && <section className="hb-sec hb-px"><p className="hb-none">Nothing matches both filters. Press Clear to see everything in this group.</p></section>}
    </div>
  );
}
