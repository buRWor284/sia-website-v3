import type { Metadata } from "next";
import "@/components/hub/hub.css";
import "./own-tools.css";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { PictureCard } from "@/components/hub/PictureCard";
import { SectionHead } from "@/components/hub/SectionHead";
import { OWN_TOOLS } from "@/components/resources/resources-content";
import { TOOL_MEDIA } from "@/components/tools/tool-media";
import { OWN_TOOL_PAGES, type OwnTool } from "@/data/own-tools";
import { PageSchema } from "@/lib/seo/page-schema";
import { ToolFilm } from "./ToolFilm";

export function ownToolMetadata(t: OwnTool): Metadata {
  const { title, description } = t.seo;
  return {
    title,
    description,
    alternates: { canonical: `/tools/${t.slug}` },
    openGraph: { type: "website", title, description, url: `https://www.syedirfanajmal.com/tools/${t.slug}` },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function OwnToolPage({ t }: { t: OwnTool }) {
  const others = OWN_TOOL_PAGES.filter((o) => o.slug !== t.slug);
  return (
    <div className="hub">
      <PageSchema path={`/tools/${t.slug}`} name={t.seo.title} description={t.seo.description} crumbs={[{ name: "Tools", path: "/tools" }, { name: t.name, path: `/tools/${t.slug}` }]} />
      <main>
        <div className="hb-band hb-px">
          <a className="ot-back hb-cap" href="/tools">← All tools</a>
          <div className="ot-top">
            <div className="ot-text">
              <span className="hb-tag hb-cap">{t.status}</span>
              <p className="ot-name">{t.name.replace(/IQ$/, "")}<em>IQ</em></p>
              <h1>{t.title.text} <em>{t.title.em}</em></h1>
              <p className="hb-sub">{t.intro}</p>
              <div className="ot-btns">
                <a className="hb-btn" href="/contact">{t.ask.cta}</a>
                <a className="hb-btn ot-ghost" href="#how">How it works</a>
              </div>
            </div>
            <ToolFilm slug={t.slug} label={t.film} />
          </div>
        </div>

        <section id="how" className="hb-sec hb-px" style={{ scrollMarginTop: "var(--site-header-h, 110px)" }}>
          <SectionHead title="How it works" />
          <div className="hb-how ot-steps">
            {t.steps.map((s, i) => <div key={s.title}><b>{i + 1}</b><h3>{s.title}</h3><p>{s.text}</p></div>)}
          </div>
        </section>

        <section className="hb-sec hb-px">
          <SectionHead title={t.gets.title} />
          <div className="ot-gets">
            {t.gets.items.map((g) => <div key={g.title}><h3>{g.title}</h3><p>{g.text}</p></div>)}
          </div>
        </section>

        <section className="hb-sec hb-px">
          <SectionHead title="Good to know" />
          <div className="ot-know">
            {t.know.map((k) => <div key={k.title}><h3>{k.title}</h3><p>{k.text}</p></div>)}
          </div>
        </section>

        <div className="ot-ask hb-px">
          <h2>{t.ask.title} <em>{t.ask.em}</em></h2>
          <p>{t.ask.text}</p>
          <div className="ot-btns">
            <a className="hb-btn" href="/contact">{t.ask.cta}</a>
            <a className="hb-btn ot-ghost" href="/strategy-call">Book a strategy call</a>
          </div>
        </div>

        <section className="hb-sec hb-px ot-more">
          <SectionHead title="More tools I built for my own work" />
          <div className="hb-grid hb-g2">
            {others.map((o) => {
              const card = OWN_TOOLS.find((c) => c.id === o.id);
              return card && (
                <PictureCard key={o.id} c={{ id: o.id, look: card.ready ? "own" : "dashed", label: card.ready ? "With client projects" : card.note, name: o.name, benefit: card.benefit, how: card.blurb, cta: "See how it works", href: `/tools/${o.slug}`, media: TOOL_MEDIA[o.id] }} />
              );
            })}
          </div>
        </section>
        <Subscriptions sectionNumber={null} />
      </main>
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
