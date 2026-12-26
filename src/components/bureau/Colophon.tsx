import Link from "next/link";
import { Availability } from "@/components/Availability";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

type FooterCol = {
  head: string;
  items: ReadonlyArray<FooterLink>;
};

const COLS: ReadonlyArray<FooterCol> = [
  {
    head: "EMOS HQ",
    items: [
      { label: "EMOS HQ Overview", href: "/emoshq" },
      { label: "EMOS Platform",   href: "/emos-platform" },
      { label: "EMOS Academy",    href: "/emos-academy" },
      { label: "EMOS Residency",  href: "/emos-residency" },
      { label: "EMOS Curriculum", href: "/resources/emoscurriculum" },
      { label: "Free Tools",      href: "/tools" },
      { label: "Subscribe to Platform", href: "/emos-platform/subscribe" },
    ],
  },
  {
    head: "Radars",
    items: [
      { label: "Earned Media Radar", href: "/earned-media-radar" },
      { label: "KSA Tourism Radar",  href: "/ksa-tourism-radar" },
      { label: "KSA Retail Radar",   href: "/ksa-retail-radar" },
      { label: "KSA Culture Radar",  href: "/ksa-culture-radar" },
      { label: "Founder Movers",     href: "/founder-movers" },
      { label: "Tourism Radar (Arabic)", href: "/ar/ksa-tourism-radar" },
      { label: "Retail Radar (Arabic)",  href: "/ar/ksa-retail-radar" },
    ],
  },
  {
    head: "Work With Me",
    items: [
      { label: "All Ways to Work",     href: "/work-with-me" },
      { label: "Fractional CMO",       href: "/fractional-cmo" },
      { label: "Speaking & Workshops", href: "/speaking" },
      { label: "DMR.agency ↗",         href: "https://dmr.agency", external: true },
      { label: "EMOS HQ",              href: "/emoshq" },
      { label: "Case Studies ↗",       href: "https://dmr.agency/case-studies/", external: true },
    ],
  },
  {
    head: "Navigate",
    items: [
      { label: "Home",       href: "/" },
      { label: "About",      href: "/about" },
      { label: "Resources",  href: "/resources" },
      { label: "Podcast",    href: "/podcast" },
      { label: "On Stage",   href: "/gallery" },
      { label: "Press Kit",  href: "/press-kit" },
      { label: "Ventures",   href: "/ventures" },
      { label: "Clients",    href: "/clients" },
      { label: "Testimonials", href: "/testimonials" },
    ],
  },
  {
    head: "Connect",
    items: [
      { label: "Contact",           href: "/contact" },
      { label: "Newsletter",       href: "/newsletter" },
      { label: "Twitter / X ↗",    href: "https://x.com/syedirfanajmal",                                    external: true },
      { label: "LinkedIn ↗",       href: "https://www.linkedin.com/in/syedirfanajmal/",                     external: true },
      { label: "YouTube ↗",        href: "https://youtube.com/@syedirfanajmal/",                             external: true },
      { label: "Apple Podcasts ↗", href: "https://podcasts.apple.com/us/podcast/syed-irfan-ajmal/id1347540466", external: true },
      { label: "Spotify ↗",        href: "https://open.spotify.com/show/4ZUfaOaYVckXQ7Q9JnMS92",   external: true },
    ],
  },
];

const LEGAL = [
  { label: "PRIVACY POLICY", href: "/privacy" },
  { label: "TERMS",          href: "/terms" },
  { label: "REFUND POLICY",  href: "/refund-policy" },
];

const S = {
  footer: {
    background: "#f5f0e8",
    borderTop: "2px solid #0e0d0a",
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
    color: "#0e0d0a",
    lineHeight: 1,
    letterSpacing: "-0.02em",
  } as React.CSSProperties,
  about: {
    marginTop: 14,
    fontFamily: "'Archivo', 'Helvetica Neue', Arial, sans-serif",
    fontSize: 15,
    color: "rgba(14,13,10,.72)",
    lineHeight: 1.5,
    maxWidth: 320,
  } as React.CSSProperties,
  colHead: {
    fontFamily: "'JetBrains Mono','IBM Plex Mono',ui-monospace,monospace",
    fontSize: 11,
    color: "rgba(14,13,10,.72)",
    letterSpacing: "0.18em",
    fontWeight: 700,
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
    {/* Grid */}
    <div className="grid-colophon" style={S.grid}>
      {/* Brand block */}
      <div>
        <div style={S.wordmark}>Syed Irfan Ajmal</div>
        <p style={S.about}>
          Syed Irfan Ajmal is a fractional CMO, author and international speaker who helps companies earn press coverage and get found in AI answers. CEO of <strong>DMR.agency</strong> and founder of <strong>EMOS HQ</strong>.
        </p>
      </div>

      {/* Link columns */}
      {COLS.map(({ head, items }) => (
        <div key={head}>
          <div style={S.colHead}>{head}</div>
          <ul style={S.linkList}>
            {items.map((item) =>
              item.external ? (
                <li key={item.label}>
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="colophon-link" style={S.link}>
                    {item.label}
                  </a>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href} className="colophon-link" style={S.link}>{item.label}</Link>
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
        <span>SIA[@]SYEDIRFANAJMAL[DOT]COM</span>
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
