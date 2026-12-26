import Link from "next/link";
import { Availability } from "@/components/Availability";
import { CALENDLY } from "@/lib/tokens";
import { SOCIAL_ICONS } from "./social-icons";
import { YouTubeIcon } from "./YouTubeIcon";

type FooterLink = {
  label: string;
  /** Short description after the label, lighter and not bold. */
  note?: string;
  href: string;
  external?: boolean;
};

type FooterCol = {
  head: string;
  /** Twice as wide, with the links in two columns under one heading. */
  wide?: boolean;
  items: ReadonlyArray<FooterLink>;
};

// Same groups and names as the top menu (SiteHeader.tsx, NAV). Change one,
// change the other. No Home link: the logo does that job. Resources is a
// short pick, not the full menu list: every radar sits under "Press trend
// radars", JournoCollabIQ and the rest under "All tools". (26 Dec 2026)
const COLS: ReadonlyArray<FooterCol> = [
  {
    head: "Clients & Results",
    items: [
      { label: "Case Studies ↗", href: "https://dmr.agency/case-studies/", external: true },
      { label: "Testimonials",   href: "/testimonials" },
      { label: "Clients",        href: "/clients" },
    ],
  },
  {
    head: "Work With Me",
    wide: true,
    items: [
      { label: "Fractional CMO",  href: "/fractional-cmo" },
      { label: "EMOS Residency",  href: "/emos-residency" },
      { label: "EMOS Academy",    href: "/emos-academy" },
      { label: "EMOS Curriculum", href: "/resources/emoscurriculum" },
      { label: "Team Workshops",  href: "/speaking" },
      { label: "DMR.agency ↗",    href: "https://dmr.agency", external: true },
      { label: "EMOS Platform",   href: "/emos-platform" },
      { label: "Compare all options →", href: "/work-with-me" },
      { label: "Tour EMOS HQ →",  href: "/emoshq" },
    ],
  },
  {
    head: "Speaking",
    items: [
      { label: "Keynotes & Workshops", href: "/speaking" },
      { label: "AI Visibility",    href: "/speaking/ai-visibility" },
      { label: "AI Visibility for Travel", href: "/speaking/ai-visibility/travel" },
      { label: "What Hosts Say",   href: "/speaking#testimonials" },
      { label: "On Stage",         href: "/gallery" },
      { label: "Press Kit & PDFs", href: "/press-kit" },
    ],
  },
  {
    head: "Resources",
    items: [
      { label: "SignalIQ:",        note: "find a story",     href: "/tools/signaliq" },
      { label: "PressIQ:",         note: "score your pitch", href: "/tools/pressiq" },
      { label: "PartnerCollabIQ:", note: "find allies",      href: "/tools/partnercollabiq" },
      { label: "All tools →",            href: "/tools" },
      { label: "Press trend radars →",   href: "/radars" },
    ],
  },
  {
    head: "About",
    items: [
      { label: "About Irfan", href: "/about" },
      { label: "Podcast",     href: "/podcast" },
      { label: "Ventures",    href: "/ventures" },
      { label: "Newsletter",  href: "/newsletter" },
      { label: "Contact",     href: "/contact" },
    ],
  },
];

// YouTube has its own labelled button above these icons.
const YOUTUBE = "https://www.youtube.com/@syedirfanajmal/";
const SOCIAL: ReadonlyArray<FooterLink> = [
  { label: "LinkedIn",       href: "https://www.linkedin.com/in/syedirfanajmal/" },
  { label: "X",              href: "https://x.com/syedirfanajmal" },
  { label: "Apple Podcasts", href: "https://podcasts.apple.com/us/podcast/syed-irfan-ajmal/id1347540466" },
  { label: "Spotify",        href: "https://open.spotify.com/show/4ZUfaOaYVckXQ7Q9JnMS92" },
];

const LEGAL = [
  { label: "PRIVACY POLICY", href: "/privacy" },
  { label: "TERMS",          href: "/terms" },
  { label: "REFUND POLICY",  href: "/refund-policy" },
];

const S = {
  footer: {
    background: "#f5f0e8",
    borderTop: "4px solid #f5b81f", // separates the black band from the black newsletter section above it
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif",
  } as React.CSSProperties,
  grid: {
    paddingBottom: 40,
    borderBottom: "2px solid #0e0d0a",
  } as React.CSSProperties,
  wordmark: {
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif",
    fontStyle: "italic",
    fontWeight: 900,
    fontSize: 56,
    color: "#f5b81f",
    lineHeight: 1,
    letterSpacing: "-0.02em",
  } as React.CSSProperties,
  about: {
    marginTop: 14,
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif",
    fontSize: 15,
    color: "rgba(241,235,222,.86)",
    lineHeight: 1.5,
    maxWidth: 620,
    marginBottom: 0,
  } as React.CSSProperties,
  colHead: {
    fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,monospace",
    fontSize: 11,
    color: "#0e0d0a",
    letterSpacing: "0.18em",
    fontWeight: 700,
    borderTop: "4px solid #f5b81f",
    paddingTop: 12,
    marginBottom: 16,
    textTransform: "uppercase",
  } as React.CSSProperties,
  linkList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: 0, // was 10; the 10px now lives in the links' padding (same look, bigger tap area)
  } as React.CSSProperties,
  link: {
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif",
    fontSize: 14,
    color: "#0e0d0a",
    fontWeight: 600,
    textDecoration: "none",
    display: "block",
    padding: "5px 0",
  } as React.CSSProperties,
  note: {
    color: "#6b5a3a", // warm brown, 5.9:1 on the footer cream
    fontWeight: 400,
  } as React.CSSProperties,
  bottom: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 22,
    gap: 32,
    flexWrap: "wrap",
  } as React.CSSProperties,
  mono: {
    fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,monospace",
    fontSize: 11,
    color: "rgba(14,13,10,.72)",
    letterSpacing: "0.12em",
  } as React.CSSProperties,
  monoFlex: {
    fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,monospace",
    fontSize: 11,
    color: "rgba(14,13,10,.72)",
    letterSpacing: "0.04em",
    display: "flex",
    gap: 24,
    flexWrap: "wrap",
  } as React.CSSProperties,
  open: {
    color: "#1f6f99", // was #2e90c3 (3.1:1 on the footer cream); 4.9:1 now
    fontWeight: 700,
    textDecoration: "none",
    display: "inline-block",
    padding: "8px 0", // lifts the 11px link to a 24px+ tap target
    fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,monospace",
    fontSize: 11,
    letterSpacing: "0.04em",
  } as React.CSSProperties,
  legalLink: {
    fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,monospace",
    fontSize: 11,
    color: "rgba(14,13,10,.72)",
    letterSpacing: "0.12em",
    textDecoration: "none",
  } as React.CSSProperties,
};

export const Colophon = () => (
  <footer className="colophon-footer" style={S.footer}>
    {/* Black band: name and bio, with the booking button and social icons to the right (under it below 1024px) */}
    <div className="colophon-brand">
      <div>
        <div style={S.wordmark}>Syed Irfan Ajmal</div>
        <p style={S.about}>
          Syed Irfan Ajmal is a fractional CMO, author and international speaker who helps companies earn press coverage and get found in AI answers. CEO of <strong>DMR.agency</strong> and founder of <strong>EMOS HQ</strong>.
        </p>
      </div>
      <div className="colophon-side">
        <Link href={CALENDLY} className="colophon-book">Book a strategy call →</Link>
        <a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="colophon-yt" aria-label="Watch on YouTube: talks, podcast and tool videos (opens in a new tab)">
          <YouTubeIcon w={38} />
          <span><b>Watch on YouTube</b>Talks, podcast and tool videos</span>
          <span aria-hidden="true">↗</span>
        </a>
        <ul className="colophon-social" aria-label="Social and podcast links">
          {SOCIAL.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="colophon-soc" aria-label={`${l.label} (opens in a new tab)`} title={l.label}>
                <svg viewBox={SOCIAL_ICONS[l.label].viewBox} width="24" height="24" fill="currentColor" aria-hidden="true"><path d={SOCIAL_ICONS[l.label].d} /></svg>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="grid-colophon" style={S.grid}>

      {/* Link columns */}
      {COLS.map(({ head, wide, items }) => (
        <div key={head} className={wide ? "colophon-wide" : undefined}>
          <div style={S.colHead}>{head}</div>
          <ul className={wide ? "colophon-split" : undefined} style={wide ? { ...S.linkList, display: undefined } : S.linkList}>
            {items.map((item) =>
              item.external ? (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="colophon-link" style={S.link}>
                    {item.label}
                  </a>
                </li>
              ) : (
                <li key={item.label}>
                  {/* Section links use a plain <a>, as in SiteHeader.tsx */}
                  {item.href.includes("#") ? <a href={item.href} className="colophon-link" style={S.link}>
                    {item.label}
                    {item.note && <span style={S.note}> {item.note}</span>}
                  </a> : <Link href={item.href} className="colophon-link" style={S.link}>
                    {item.label}
                    {item.note && <span style={S.note}> {item.note}</span>}
                  </Link>}
                </li>
              )
            )}
          </ul>
        </div>
      ))}
    </div>

    {/* Bottom bar. data-nosnippet keeps Google from using the copyright / CTA
        line as the search snippet for the homepage. */}
    <div className="colophon-bottom" style={S.bottom} data-nosnippet>
      <div style={S.mono}>
        <span style={{ whiteSpace: "nowrap" }}>© 2026 SYED IRFAN AJMAL</span>
        {" · "}
        <span style={{ whiteSpace: "nowrap" }}>SIA ENTERPRISES (PK SOLE PROP.)</span>
        {" · "}
        <span style={{ whiteSpace: "nowrap" }}>SIA ENTERPRISES INC (WY C-CORP)</span>
      </div>

      <div className="colophon-bottom-group" style={S.monoFlex}>
        <a href="mailto:sia@syedirfanajmal.com" className="tap-pad" style={{ color: "inherit", textDecoration: "none", padding: "8px 0" }}>SIA@SYEDIRFANAJMAL.COM</a>
        <a href="/fractional-cmo" style={S.open}>● <Availability /></a>
        <a href="/emos-academy" style={S.open}>● EMOS ACADEMY FOUNDING CLASS · APPLY NOW</a>
      </div>

      <div className="colophon-legal" style={{ ...S.monoFlex, gap: 20 }}>
        {LEGAL.map((l) => (
          <Link key={l.label} href={l.href} className="tap-pad" style={S.legalLink}>{l.label}</Link>
        ))}
        <a href="/ar" hrefLang="ar" lang="ar" className="tap-pad" style={S.legalLink}>العربية</a>
      </div>
    </div>
  </footer>
);
