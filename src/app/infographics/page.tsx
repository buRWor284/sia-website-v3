"use client";

import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { DoubleRule, HRule, SCaps, SectionMast } from "@/components/bureau/primitives";
import {
  GROT,
  INK,
  INK15,
  INK35,
  INK55,
  INK70,
  PAPER,
  PAPER2,
  SERIF,
  YEL,
} from "@/lib/tokens";

// =========================================================================
// DATA
// =========================================================================
interface InfographicCard {
  n: string;
  tag: string;
  title: string;
  blurb: string;
  href: string;
  year: string;
  status: "live" | "coming";
}

const INFOGRAPHICS: InfographicCard[] = [
  {
    n: "01",
    tag: "Interactive",
    title: "Top 11 Scientific Benefits of Writing",
    blurb:
      "Reduced anxiety, stronger memory, sharper thinking — the research-backed case " +
      "for writing as a daily practice. Eleven findings, each with its study and a " +
      "prescription you can follow this week.",
    href: "/infographics/writing-benefits",
    year: "2019 · Updated 2026",
    status: "live",
  },
  {
    n: "02",
    tag: "Interactive",
    title: "The Journo Outreach Checklist",
    blurb:
      "Seven steps to a pitch reporters actually paste in. The SIA system for " +
      "working HARO, Qwoted, Source of Sources, Featured, and Help a B2B Writer — " +
      "with copy-clip snippets, an interactive progress meter, and a print mode.",
    href: "/infographics/journo-outreach-checklist",
    year: "2026",
    status: "live",
  },
  {
    n: "03",
    tag: "Guide + Infographic",
    title: "How to Win on Bing and the AI Answer Engines It Feeds",
    blurb:
      "Bing now feeds Microsoft Copilot and other AI answer engines. The 2026 field guide: " +
      "submit your site, earn the right links, and diversify your content formats.",
    href: "/infographics/bing-seo",
    year: "2026",
    status: "live",
  },
  {
    n: "04",
    tag: "Interactive",
    title: "The Authority Flywheel",
    blurb:
      "Six compounding returns of earned media in one interactive model, and why each " +
      "turn of the wheel makes the next one easier.",
    href: "/resources/authority-flywheel",
    year: "2026",
    status: "live",
  },
  {
    n: "05",
    tag: "Archive",
    title: "Bing SEO: The 2015 Original",
    blurb: "The original illustrated Bing SEO guide from 2015, restored in full.",
    href: "/infographics/bing-seo-2015",
    year: "2015 · Updated 2021",
    status: "live",
  },
  {
    n: "06",
    tag: "Infographic",
    title: "Managing Remote Teams with HubStaff",
    blurb:
      "Time tracking, trust, and async communication across distributed teams. " +
      "Originally produced in partnership with HubStaff.",
    href: "https://syedirfanajmal.com/managing-remote-teams-with-hubstaff-time-tracking/",
    year: "2016 · Updated 2021",
    status: "coming",
  },
  {
    n: "07",
    tag: "Infographic",
    title: "How to Form Writing Habits for Success",
    blurb:
      "The science of habit formation applied specifically to a daily writing practice — " +
      "cues, routines, rewards, and the research behind each.",
    href: "https://syedirfanajmal.com/form-writing-habits-success-infographic/",
    year: "—",
    status: "coming",
  },
  {
    n: "08",
    tag: "Infographic",
    title: "Getting Content Ideas from Your Customers",
    blurb:
      "Listening systems, surveys, and social mining — how to extract an endless " +
      "editorial calendar from the people already talking to your business.",
    href: "https://syedirfanajmal.com/content-ideas-from-customers-infographic/",
    year: "—",
    status: "coming",
  },
];

// =========================================================================
// HERO
// =========================================================================
const Hero = () => (
  <section className="sx" style={{ background: PAPER }}>
    <div className="res-hero-grid">

      {/* Left: count */}
      <div className="res-hero-left">
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(52px, 7vw, 84px)", lineHeight: 0.85, letterSpacing: "-0.04em", color: INK }}>
          {INFOGRAPHICS.filter((c) => c.status === "live").length}
        </div>
        <div style={{ marginTop: 10, fontFamily: GROT, fontWeight: 700, fontSize: 9, letterSpacing: "0.22em", textTransform: "uppercase", color: INK55, lineHeight: 1.6 }}>
          Visual<br />essays
        </div>
      </div>

      {/* Centre: headline */}
      <div className="res-hero-center">
        <div aria-hidden style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(56px, 10vw, 128px)", letterSpacing: "-0.04em", color: "rgba(26,20,16,.042)", whiteSpace: "nowrap", pointerEvents: "none", userSelect: "none" }}>
          VISUALS
        </div>
        <SCaps size={10} ls="0.24em" color={INK55}>
          The Infographics Desk &nbsp;·&nbsp; Interactive editions
        </SCaps>
        <h1 style={{ marginTop: 12, fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(30px, 3.8vw, 52px)", lineHeight: 1.02, letterSpacing: "-0.028em", color: INK }}>
          Research made<br />
          <em style={{ fontStyle: "italic", fontWeight: 600 }}>visible.</em>
        </h1>
        <p style={{ marginTop: 12, fontFamily: SERIF, fontStyle: "italic", fontSize: 16, lineHeight: 1.5, color: INK70, maxWidth: 480 }}>
          Long-form research compressed into a single image — or an interactive page with citations, prescriptions, and a dose calculator.
        </p>
      </div>

      {/* Right: topic index */}
      <div className="res-hero-right">
        {[
          { label: "Interactive Kits",  sub: "Tools you can use" },
          { label: "Infographics",      sub: "Static visual essays" },
          { label: "In Production",     sub: "Coming soon" },
        ].map(t => (
          <div key={t.label}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 17, color: INK, lineHeight: 1.2, letterSpacing: "-0.008em" }}>{t.label}</div>
            <div style={{ marginTop: 4, fontFamily: GROT, fontWeight: 700, fontSize: 9, letterSpacing: "0.16em", textTransform: "uppercase", color: INK55 }}>{t.sub}</div>
          </div>
        ))}
      </div>

    </div>
  </section>
);

// =========================================================================
// CARD
// =========================================================================
const InfographicCard = ({ card }: { card: InfographicCard }) => {
  const isExternal = card.href.startsWith("http");
  const isLive = card.status === "live";
  const inner = (
    <>
      {/* Top row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <div
          style={{
            fontFamily: SERIF,
            fontWeight: 700,
            fontSize: 48,
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
            color: card.status === "live" ? YEL : INK55,
          }}
        >
          Nº {card.n}
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          <span
            style={{
              padding: "4px 10px",
              background: card.status === "live" ? YEL : PAPER2,
              fontFamily: GROT,
              fontWeight: 800,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: INK,
            }}
          >
            {card.tag}
          </span>
          {card.status === "coming" && (
            <SCaps size={10} ls="0.14em" color={INK55}>Redesign coming</SCaps>
          )}
        </div>
      </div>

      <h2
        style={{
          margin: 0,
          fontFamily: SERIF,
          fontWeight: 700,
          fontSize: 26,
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          color: card.status === "live" ? PAPER : INK,
        }}
      >
        {card.title}
      </h2>

      <p
        style={{
          margin: "12px 0 0",
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: 15.5,
          lineHeight: 1.5,
          color: card.status === "live" ? "rgba(250,250,250,.72)" : INK70,
          flex: 1,
        }}
      >
        {card.blurb}
      </p>

      <div
        style={{
          marginTop: 20,
          paddingTop: 14,
          borderTop: `1px solid ${card.status === "live" ? "rgba(250,250,250,.25)" : INK15}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <SCaps
          size={10}
          ls="0.14em"
          color={card.status === "live" ? "rgba(250,250,250,.5)" : INK55}
        >
          {card.year}
        </SCaps>
        <span
          style={{
            fontFamily: GROT,
            fontWeight: 700,
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: isLive ? YEL : INK,
          }}
        >
          {isLive ? "View →" : "In production"}
        </span>
      </div>
    </>
  );

  if (!isLive) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          border: `1px solid ${INK}`,
          background: PAPER,
          color: INK,
          padding: "28px 28px 24px",
          cursor: "default",
        }}
      >
        {inner}
      </div>
    );
  }

  return (
    <a
      href={card.href}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${INK}`,
        background: INK,
        color: PAPER,
        textDecoration: "none",
        padding: "28px 28px 24px",
        transition: "opacity .2s",
      }}
    >
      {inner}
    </a>
  );
};

// =========================================================================
// GRID
// =========================================================================
const Grid = () => (
  <section style={{ background: PAPER, padding: "0 56px 80px" }}>
    <SectionMast n="01" label="All infographics" />
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: 1,
        background: INK,
        border: `1px solid ${INK}`,
      }}
    >
      {INFOGRAPHICS.map((card) => (
        <InfographicCard key={card.n} card={card} />
      ))}
    </div>
    <div style={{ marginTop: 20 }}>
      <SCaps size={10.5} ls="0.16em" color={INK55}>
        Infographics marked &ldquo;Redesign coming&rdquo; are being rebuilt as new interactive editions, and will return here once ready.
      </SCaps>
    </div>
  </section>
);

// =========================================================================
// PAGE
// =========================================================================
export default function InfographicsPage() {
  return (
    <div style={{ background: PAPER, minHeight: "100vh" }}>
      <Hero />
      <Grid />
      <Subscriptions sectionNumber="02" />
      <Colophon />
      <ScrollButtons />
    </div>
  );
}
