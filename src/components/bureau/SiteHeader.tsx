"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CALENDLY, GROT, INK, SERIF, YEL, YEL2 } from "@/lib/tokens";

/* ─── Token aliases matching homepage design ──────────────────────────────── */
const CREAM   = "#FAFAFA";
const CREAM50 = "rgba(250,250,250,.50)";
const CREAM45 = "rgba(250,250,250,.70)"; // was .45 (4.37:1 at 8.5px); raised 2026-10-14 for AA
const CREAM12 = "rgba(250,250,250,.12)";
const CREAM70 = "rgba(250,250,250,.70)";

type NavLeaf = { label: string; href: string; tag?: string; tagOutline?: boolean; external?: boolean; live?: boolean;
  /** Belongs to another menu item too: never highlights this one. */
  crossLink?: boolean };
type NavNode = {
  label: string;
  href?: string; // dropdown parents with an href are clickable (navigate to their hub page)
  children?: ReadonlyArray<NavLeaf>;
  groups?: ReadonlyArray<{ head: string; items: ReadonlyArray<NavLeaf> }>; // headed columns
};

/**
 * Five items (26 Dec 2026). The logo is the Home link, so there is no Home item.
 * Everything that can be bought sits under Work With Me; radars, tools and
 * guides share one grouped menu.
 */
const NAV: ReadonlyArray<NavNode> = [
  {
    label: "Work With Me",
    href: "/work-with-me",
    children: [
      { label: "All Ways to Work",     href: "/work-with-me" },
      { label: "Fractional CMO",       href: "/fractional-cmo",     tag: "Hire me" },
      { label: "Speaking & Workshops", href: "/speaking",           tag: "Book me", crossLink: true },
      { label: "DMR.agency",           href: "https://dmr.agency",  tag: "Done-for-you", external: true },
      { label: "EMOS HQ",              href: "/emoshq",             tag: "My system" },
      { label: "EMOS Academy",         href: "/emos-academy",       tag: "Done-with-you" },
      { label: "EMOS Platform",        href: "/emos-platform",      tag: "Do-it-yourself" },
      { label: "EMOS Residency",       href: "/emos-residency",     tag: "In your company" },
      { label: "Case Studies",         href: "https://dmr.agency/case-studies/", external: true },
    ],
  },
  {
    label: "Speaking",
    href: "/speaking",
    children: [
      { label: "Speaking Overview",  href: "/speaking"  },
      { label: "AI Visibility Through Earned Media", href: "/speaking/ai-visibility", tag: "New" },
      { label: "Press Kit",          href: "/press-kit" },
      { label: "Media Kit",          href: "/press-kit/assets/Syed-Irfan-Ajmal-Speaker-Media-Kit-Jun-2026.pdf",  external: true, tag: "PDF", tagOutline: true },
      { label: "Speaker One-Sheet",  href: "/press-kit/assets/Syed-Irfan-Ajmal-Speaker-One-Sheet-Oct-2026.pdf", external: true, tag: "PDF", tagOutline: true },
      { label: "Gallery",            href: "/gallery"   },
    ],
  },
  {
    label: "Tools & Resources",
    href: "/resources",
    groups: [
      {
        head: "Radars",
        items: [
          { label: "Earned Media Radar", href: "/earned-media-radar", tag: "Live", live: true },
          { label: "KSA Tourism Radar",  href: "/ksa-tourism-radar",  tag: "Live", live: true },
          { label: "KSA Retail Radar",   href: "/ksa-retail-radar",   tag: "Live", live: true },
          { label: "KSA Culture Radar",  href: "/ksa-culture-radar",  tag: "New" },
          { label: "Founder Movers",     href: "/founder-movers",     tag: "New" },
          { label: "Saudi Radars in Arabic", href: "/ar" },
        ],
      },
      {
        head: "Free tools",
        items: [
          { label: "SignalIQ",        href: "/tools/signaliq"        },
          { label: "JournoCollabIQ",  href: "/tools/journocollabiq"  },
          { label: "PressIQ",         href: "/tools/pressiq"         },
          { label: "CoverageIQ",      href: "/tools/coverageiq"      },
          { label: "PartnerCollabIQ", href: "/tools/partnercollabiq" },
          { label: "Authority ROI Calculator", href: "/tools/authority-calculator" },
          { label: "All tools →",     href: "/tools"                 },
        ],
      },
      {
        head: "Guides & videos",
        items: [
          { label: "Bing & AI Search Guide", href: "/infographics/bing-seo" },
          { label: "Authority Flywheel",     href: "/resources/authority-flywheel" },
          { label: "Playbooks",              href: "/resources#playbooks" },
          { label: "Infographics",           href: "/infographics" },
          { label: "Tool Videos",            href: "https://www.youtube.com/playlist?list=PLG2yuHGf_ZNY", external: true },
          { label: "EMOS Curriculum",        href: "/resources/emoscurriculum" },
          { label: "All resources →",        href: "/resources" },
        ],
      },
    ],
  },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About Overview", href: "/about"      },
      { label: "Podcast",        href: "/podcast"    },
      { label: "Ventures",       href: "/ventures"   },
      { label: "Newsletter",     href: "/newsletter" },
    ],
  },
  { label: "Contact",        href: "/contact"       },
];

/** Every link under a menu item, grouped or not. */
function leavesOf(node: NavNode): ReadonlyArray<NavLeaf> {
  return node.groups ? node.groups.flatMap((g) => g.items) : node.children ?? [];
}

function isActive(href: string, pathname: string): boolean {
  if (!href.startsWith("/")) return false; // external
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function isNodeActive(node: NavNode, pathname: string): boolean {
  if (leavesOf(node).some((c) => !c.crossLink && isActive(c.href, pathname))) return true;
  return node.href ? isActive(node.href, pathname) : false;
}

const navItemStyle = (active: boolean): CSSProperties => ({
  fontFamily: GROT, fontSize: 10, fontWeight: 700,
  letterSpacing: ".16em", textTransform: "uppercase",
  color: active ? CREAM : CREAM50,
  textDecoration: "none",
  transition: "color .12s",
});

const groupHeadStyle: CSSProperties = {
  padding: "10px 16px 6px",
  fontFamily: GROT, fontSize: 9.5, fontWeight: 800,
  letterSpacing: ".18em", textTransform: "uppercase",
  color: YEL,
};

function NavTag({ label, outline }: { label: string; outline?: boolean }) {
  return (
    <span style={{
      marginLeft: 8, flexShrink: 0,
      fontFamily: GROT, fontWeight: 800, fontSize: 7.5,
      letterSpacing: ".10em", textTransform: "uppercase",
      padding: "2px 5px",
      background: outline ? "transparent" : YEL,
      color: outline ? CREAM50 : INK,
      border: outline ? `1px solid ${CREAM12}` : "none",
      whiteSpace: "nowrap",
    }}>
      {label}
    </span>
  );
}

/**
 * LiveIndicator — a small ring-with-dot glyph (plus a soft pulsing halo)
 * that marks a nav item as a live, always-updating dashboard rather than a
 * static page. Purely decorative (aria-hidden); the "Live" text tag still
 * carries the meaning for screen readers.
 */
function LiveIndicator() {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center",
        width: 12, height: 12, marginRight: 8, flexShrink: 0,
      }}
    >
      <span className="site-header__live-ping" style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        background: YEL, opacity: 0.55,
      }} />
      <span style={{
        position: "absolute", inset: 0, borderRadius: "50%",
        border: `1.5px solid ${YEL}`,
      }} />
      <span style={{
        position: "relative", width: 4, height: 4, borderRadius: "50%", background: YEL,
      }} />
    </span>
  );
}

function DropdownLink({ c, variant, active, onNavigate }: {
  c: NavLeaf; variant: "desktop" | "mobile"; active: boolean; onNavigate: () => void;
}) {
  const style: CSSProperties = variant === "desktop"
    ? {
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
        padding: "9px 16px",
        fontFamily: GROT, fontSize: 10.5, fontWeight: 700,
        letterSpacing: ".10em", textTransform: "uppercase",
        color: active ? CREAM : CREAM70, textDecoration: "none", whiteSpace: "nowrap",
      }
    : {
        display: "flex", alignItems: "center", gap: 8,
        padding: "14px 0",
        borderBottom: `1px solid rgba(250,250,250,.07)`,
        fontFamily: GROT, fontSize: 13.5, fontWeight: 600,
        color: "rgba(250,250,250,.65)", textDecoration: "none",
      };
  const inner = (
    <>
      <span style={{ display: "flex", alignItems: "center" }}>
        {c.live && <LiveIndicator />}
        {c.label}{c.external ? (c.href.endsWith(".pdf") ? " ↓" : " ↗") : ""}
      </span>
      {c.tag && <NavTag label={c.tag} outline={c.tagOutline} />}
    </>
  );
  // Section links (/resources#radars) use a plain <a>: next/link changes the
  // hash without a hashchange event, so /resources would not switch tabs.
  if (!c.external && c.href.includes("#")) {
    return <a href={c.href} onClick={onNavigate} style={style}>{inner}</a>;
  }
  return c.external ? (
    <a href={c.href} target="_blank" rel="noopener noreferrer" onClick={onNavigate} style={style}>
      {inner}
    </a>
  ) : (
    <Link href={c.href} onClick={onNavigate} style={style}>
      {inner}
    </Link>
  );
}

export const SiteHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);

  // Publish the header's height as --site-header-h so sticky bars further down
  // the page (e.g. the /resources filter bar) can sit below it instead of under it.
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const root = document.documentElement;
    const set = () => root.style.setProperty("--site-header-h", `${Math.round(el.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => { ro.disconnect(); root.style.removeProperty("--site-header-h"); };
  }, [pathname]);

  // Tools get their own chrome — suppress site header
  if (pathname.startsWith("/tools/")) return null;

  return (
    <>
      <style>{`
        @keyframes siteHeaderLivePing {
          0% { transform: scale(0.4); opacity: .7; }
          100% { transform: scale(1.7); opacity: 0; }
        }
        .site-header__live-ping { animation: siteHeaderLivePing 1.8s cubic-bezier(.2,.6,.4,1) infinite; }
      `}</style>
    <header ref={headerRef} style={{
      background: INK,
      color: CREAM,
      position: "sticky",
      top: 0,
      zIndex: 100,
    }}>
      {/* ── Top row: logo | wire | status ──────────────────────────── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        alignItems: "center",
        gap: 24,
        padding: "16px 56px 14px",
        borderBottom: `1px solid ${CREAM12}`,
      }} className="site-header__top">
        {/* Logo + wordmark + Est. */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Link href="/" style={{ textDecoration: "none" }}>
            <div style={{
              width: 30, height: 30, background: YEL,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: GROT, fontWeight: 900, fontSize: 13,
              color: INK, flexShrink: 0,
            }}>
              SIA
            </div>
          </Link>
          <div>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div style={{
                fontFamily: SERIF, fontWeight: 700, fontSize: 17,
                color: CREAM, letterSpacing: "-0.01em", lineHeight: 1,
              }}>
                Syed Irfan Ajmal
              </div>
            </Link>
            <div className="site-header__tagline" style={{
              fontFamily: GROT, fontWeight: 700, fontSize: 8.5,
              letterSpacing: ".22em", textTransform: "uppercase",
              color: CREAM45, marginTop: 3,
            }}>
              Est. 2004 &nbsp;·&nbsp; GEO &nbsp;·&nbsp; SEO-PR &nbsp;·&nbsp; Content Marketing
            </div>
          </div>
        </div>

        {/* Mobile hamburger (hidden on desktop; sits on the logo row) */}
        <button
          className="site-header__hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="site-header-mobile-menu"
          style={{
            display: "none", background: "none", border: "none", cursor: "pointer",
            padding: "0 0 0 16px", color: CREAM,
            fontFamily: GROT, fontSize: 11, fontWeight: 700,
            letterSpacing: ".16em", textTransform: "uppercase",
            alignItems: "center", justifyContent: "flex-end", gap: 10,
            minHeight: 44, minWidth: 44,
          }}
        >
          {menuOpen ? "✕" : "☰"}&nbsp;&nbsp;{menuOpen ? "CLOSE" : "MENU"}
        </button>
      </div>

      {/* ── Desktop nav row ─────────────────────────────────────────── */}
      <div className="site-header__bar" style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "11px 56px",
      }}>
        <nav
          style={{ display: "flex", alignItems: "center", gap: 22, flexWrap: "wrap" }}
          onKeyDown={(e) => { if (e.key === "Escape") setOpenMenu(null); }}
        >
          {NAV.map((node) => {
            const active = isNodeActive(node, pathname);
            if (!node.children && !node.groups) {
              return node.href ? (
                <Link key={node.label} href={node.href} style={navItemStyle(active)}>
                  {node.label}
                </Link>
              ) : null;
            }
            const open = openMenu === node.label;
            const caret = (
              <span style={{
                fontSize: 7, lineHeight: 1,
                transform: open ? "rotate(180deg)" : "none",
                transition: "transform .12s",
              }}>▾</span>
            );
            const triggerStyle: CSSProperties = {
              ...navItemStyle(active),
              display: "inline-flex", alignItems: "center", gap: 5, padding: 0,
            };
            return (
              <div
                key={node.label}
                style={{ position: "relative", display: "flex", alignItems: "center" }}
                onMouseEnter={() => setOpenMenu(node.label)}
                onMouseLeave={() => setOpenMenu(null)}
                onFocus={() => setOpenMenu(node.label)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenMenu(null);
                }}
              >
                {node.href ? (
                  <Link
                    href={node.href}
                    aria-haspopup="true"
                    aria-expanded={open}
                    onClick={() => setOpenMenu(null)}
                    style={triggerStyle}
                  >
                    {node.label}
                    {caret}
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={open}
                    onClick={() => setOpenMenu(open ? null : node.label)}
                    style={{ ...triggerStyle, background: "none", border: "none", cursor: "pointer" }}
                  >
                    {node.label}
                    {caret}
                  </button>
                )}
                {open && (
                  <div style={{ position: "absolute", top: "100%", left: 0, paddingTop: 12, zIndex: 200 }}>
                    <div style={{
                      minWidth: 208,
                      background: INK,
                      border: `1px solid ${CREAM12}`,
                      boxShadow: "0 14px 34px rgba(0,0,0,.4)",
                      padding: "6px 0",
                      display: "flex", flexDirection: "column",
                    }}>
                      {node.groups ? (
                        <div style={{ display: "flex" }}>
                          {node.groups.map((g, gi) => (
                            <div key={g.head} style={{ minWidth: 216, borderLeft: gi ? `1px solid ${CREAM12}` : "none" }}>
                              <div style={groupHeadStyle}>{g.head}</div>
                              {g.items.map((c) => (
                                <DropdownLink
                                  key={c.href}
                                  c={c}
                                  variant="desktop"
                                  active={isActive(c.href, pathname)}
                                  onNavigate={() => setOpenMenu(null)}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      ) : leavesOf(node).map((c) => (
                        <DropdownLink
                          key={c.href}
                          c={c}
                          variant="desktop"
                          active={isActive(c.href, pathname)}
                          onNavigate={() => setOpenMenu(null)}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <a
          href="/strategy-call"
          style={{
            fontFamily: GROT, fontWeight: 800, fontSize: 10,
            letterSpacing: ".12em", textTransform: "uppercase",
            background: YEL, color: INK,
            padding: "8px 15px", whiteSpace: "nowrap",
            textDecoration: "none",
          }}
        >
          Book a discovery call &rarr;
        </a>
      </div>

      {/* ── Mobile dropdown ──────────────────────────────────────────── */}
      <nav
        id="site-header-mobile-menu"
        className="site-header__mobile-menu"
        style={{
          display: menuOpen ? "flex" : "none",
          flexDirection: "column",
          borderTop: `1px solid ${CREAM12}`,
          padding: "8px 20px 16px",
        }}
      >
        {NAV.map((node) => {
          if (!node.children && !node.groups) {
            if (!node.href) return null;
            return (
              <Link
                key={node.label}
                href={node.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: "15px 0",
                  borderBottom: `1px solid rgba(250,250,250,.10)`,
                  fontFamily: GROT, fontSize: 15, fontWeight: 600,
                  color: "rgba(250,250,250,.8)",
                  textDecoration: "none",
                }}
              >
                {node.label}
              </Link>
            );
          }
          const expanded = mobileExpanded === node.label;
          return (
            <div key={node.label}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setMobileExpanded(expanded ? null : node.label)}
                style={{
                  width: "100%", textAlign: "left", cursor: "pointer",
                  background: "none", border: "none",
                  borderBottom: `1px solid rgba(250,250,250,.10)`,
                  padding: "15px 0",
                  fontFamily: GROT, fontSize: 15, fontWeight: 600,
                  color: "rgba(250,250,250,.8)",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                }}
              >
                {node.label}
                <span style={{ fontSize: 18, lineHeight: 1, opacity: 0.6 }}>{expanded ? "–" : "+"}</span>
              </button>
              {expanded && (
                <div style={{ display: "flex", flexDirection: "column", paddingLeft: 14 }}>
                  {(node.groups ?? [{ head: "", items: leavesOf(node) }]).map((g) => (
                    <div key={g.head || node.label} style={{ display: "flex", flexDirection: "column" }}>
                      {g.head && <div style={{ ...groupHeadStyle, padding: "18px 0 4px" }}>{g.head}</div>}
                      {g.items.map((c) => (
                        <DropdownLink
                          key={c.href}
                          c={c}
                          variant="mobile"
                          active={isActive(c.href, pathname)}
                          onNavigate={() => setMenuOpen(false)}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <a
          href="/strategy-call"
          onClick={() => setMenuOpen(false)}
          style={{
            marginTop: 14, padding: "17px 20px",
            background: YEL, color: INK,
            textAlign: "center",
            fontFamily: GROT, fontWeight: 800,
            fontSize: 11, letterSpacing: ".12em", textTransform: "uppercase",
            textDecoration: "none", display: "block",
          }}
        >
          Book a discovery call →
        </a>
      </nav>
    </header>
    </>
  );
};
