"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/bureau/primitives";
import { YouTubeIcon } from "@/components/bureau/YouTubeIcon";
import { CALENDLY, GROT, INK, SERIF, YEL, YEL2 } from "@/lib/tokens";

/* ─── Token aliases matching homepage design ──────────────────────────────── */
const CREAM   = "#FAFAFA";
const CREAM50 = "rgba(250,250,250,.50)";
const CREAM45 = "rgba(250,250,250,.70)"; // was .45 (4.37:1 at 8.5px); raised 2026-10-14 for AA
const CREAM12 = "rgba(250,250,250,.12)";
const CREAM70 = "rgba(250,250,250,.70)";

type NavLeaf = { label: string; href: string; tag?: string; tagOutline?: boolean; external?: boolean; note?: string;
  /** Small region flags after the label; decorative, the note names the regions. */
  flags?: ReadonlyArray<"US" | "EU" | "AE">;
  /** Red YouTube icon before the label. */
  yt?: boolean;
  /** Belongs to another menu item too: never highlights this one. */
  crossLink?: boolean };
type NavNode = {
  label: string;
  href?: string; // dropdown parents with an href are clickable (navigate to their hub page)
  children?: ReadonlyArray<NavLeaf>;
  groups?: ReadonlyArray<NavGroup>; // headed columns
  /** Links in a full-width row under the columns. On phones the first one leads the list. */
  footer?: ReadonlyArray<NavLeaf>;
};
type NavGroup = {
  head: string;
  /** Plain-words line under the heading. */
  sub?: string;
  /** Sits under the previous group, in the same column. */
  stacked?: boolean;
  items: ReadonlyArray<NavLeaf>;
};

/**
 * Six items (26 Dec 2026). The logo is the Home link, so there is no Home item.
 * Work With Me uses the same three groups and short lines as /work-with-me
 * (src/data/work-with-me.ts): change both together. Case studies, testimonials
 * and clients come first, as their own item, so visitors see them without
 * opening Work With Me. Radars, tools and guides share one grouped menu. `note` is the plain-words line under a link.
 */
const NAV: ReadonlyArray<NavNode> = [
  { label: "Clients & Results", href: "/clients", children: [
    { label: "Case Studies", href: "https://dmr.agency/case-studies/", note: "The numbers, client by client", external: true },
    { label: "Testimonials", href: "/testimonials", note: "What clients and event hosts say" },
    // Same regions as the home page hero ("Clients across").
    { label: "Clients", href: "/clients", note: "North America · Europe · MENA", flags: ["US", "EU", "AE"] },
  ]},
  { label: "Work With Me", href: "/work-with-me", groups: [
    { head: "Done With You", sub: "You and I do it together", items: [
      { label: "Fractional CMO", href: "/fractional-cmo", note: "I lead your marketing" },
      { label: "EMOS Residency", href: "/emos-residency", note: "I build your press system in-house" },
      { label: "EMOS Academy", href: "/emos-academy", note: "Learn to earn press, 4 to 8 weeks" },
      { label: "Team Workshops", href: "/speaking", note: "Half a day to 3 days", crossLink: true },
    ]},
    { head: "Done For You", sub: "My team does the work", items: [
      { label: "DMR.agency", href: "https://dmr.agency", note: "Press coverage, links and content", external: true },
    ]},
    { head: "Do It Yourself", sub: "You run it with my tools", stacked: true, items: [
      { label: "EMOS Platform", href: "/emos-platform", note: "Software to run your own outreach" },
    ]},
  ], footer: [
    { label: "Compare all options →", href: "/work-with-me" },
    { label: "Tour EMOS HQ →", href: "/emoshq" },
  ]},
  { label: "Speaking", href: "/speaking", children: [
    { label: "Keynotes & Workshops", href: "/speaking", note: "Panels and fireside chats too" },
    { label: "AI Visibility", href: "/speaking/ai-visibility", tag: "In demand", note: "My main talk: get found in AI answers" },
    { label: "AI Visibility for Travel", href: "/speaking/ai-visibility/travel", note: "The same talk, for travel and tourism" },
    { label: "What Hosts Say", href: "/speaking#testimonials", note: "Quotes from organisers and attendees" },
    { label: "On Stage", href: "/gallery", note: "Photos and videos of my talks" },
    { label: "Press Kit & PDFs", href: "/press-kit", note: "Bio, headshots and one-pagers" },
  ]},
  { label: "Resources", href: "/resources", groups: [
    { head: "Press trend radars", items: [
      { label: "Earned Media Radar", href: "/earned-media-radar", note: "PR, SEO and AI search topics" },
      { label: "KSA Tourism Radar", href: "/ksa-tourism-radar", note: "Saudi travel" },
      { label: "KSA Retail Radar", href: "/ksa-retail-radar", note: "Saudi shopping" },
      { label: "KSA Culture Radar", href: "/ksa-culture-radar", note: "Saudi sport and entertainment" },
      { label: "All radars →", href: "/radars" },
    ]},
    { head: "Free tools", items: [
      { label: "SignalIQ", href: "/tools/signaliq", note: "Find a story" },
      { label: "JournoCollabIQ", href: "/tools/journocollabiq", note: "Find the right journalists" },
      { label: "PressIQ", href: "/tools/pressiq", note: "Score your pitch" },
      { label: "PartnerCollabIQ", href: "/tools/partnercollabiq", note: "Find allies" },
      { label: "All tools →", href: "/tools" },
    ]},
    { head: "Guides & course", items: [
      { label: "Bing & AI Search Guide", href: "/infographics/bing-seo", note: "Get found in AI answers" },
      { label: "Authority Flywheel", href: "/resources/authority-flywheel", note: "How authority builds up" },
      { label: "Playbooks", href: "/resources#playbooks", note: "Branding, storytelling and more" },
      { label: "Marketing Course", href: "https://www.youtube.com/playlist?list=PLY3hQIOPokOPlMnsJ_GqCIsAlaipM5j7j", note: "Free, 10 hours, in Urdu", external: true, yt: true },
      { label: "All resources →", href: "/resources" },
    ]},
  ]},
  { label: "About", href: "/about", children: [
    { label: "About Irfan", href: "/about" }, { label: "Podcast", href: "/podcast" },
    { label: "YouTube", href: "https://www.youtube.com/@syedirfanajmal/", note: "Talks, podcast and tool videos", external: true, yt: true },
    { label: "Ventures", href: "/ventures" }, { label: "Newsletter", href: "/newsletter" },
  ]},
  { label: "Contact", href: "/contact" },
];

/** Every link under a menu item, grouped or not. */
function leavesOf(node: NavNode): ReadonlyArray<NavLeaf> {
  return node.groups ? [...node.groups.flatMap((g) => g.items), ...(node.footer ?? [])] : node.children ?? [];
}

/** Desktop columns: a stacked group joins the column before it. */
function columnsOf(groups: ReadonlyArray<NavGroup>): NavGroup[][] {
  const cols: NavGroup[][] = [];
  for (const g of groups) {
    if (g.stacked && cols.length) cols[cols.length - 1].push(g);
    else cols.push([g]);
  }
  return cols;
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
  fontFamily: GROT, fontSize: 12, fontWeight: 700,
  letterSpacing: ".1em", textTransform: "uppercase",
  color: active ? YEL : "rgba(250,250,250,.88)",
  textDecoration: "none",
  transition: "color .12s",
});

const groupHeadStyle: CSSProperties = {
  padding: "10px 16px 6px",
  fontFamily: GROT, fontSize: 9.5, fontWeight: 800,
  letterSpacing: ".18em", textTransform: "uppercase",
  color: YEL,
};

const groupSubStyle: CSSProperties = {
  padding: "0 16px 6px",
  fontFamily: GROT, fontSize: 12.5, fontWeight: 500, color: CREAM70,
};

function NavTag({ label, outline }: { label: string; outline?: boolean }) {
  return (
    <span style={{
      marginLeft: 8, flexShrink: 0,
      fontFamily: GROT, fontWeight: 800, fontSize: 10.5,
      letterSpacing: ".06em", textTransform: "uppercase",
      padding: "2px 6px",
      background: outline ? "transparent" : YEL,
      color: outline ? CREAM50 : INK,
      border: outline ? `1px solid ${CREAM12}` : "none",
      whiteSpace: "nowrap",
    }}>
      {label}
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
        fontFamily: GROT, fontSize: 14, fontWeight: 700,
        color: active ? YEL : CREAM, textDecoration: "none", whiteSpace: "nowrap",
      }
    : {
        display: "flex", alignItems: "center", gap: 8,
        padding: "14px 0",
        borderBottom: `1px solid rgba(250,250,250,.07)`,
        fontFamily: GROT, fontSize: 13.5, fontWeight: 600,
        color: CREAM, textDecoration: "none",
      };
  const inner = (
    <>
      <span style={{ display: "block" }}>
        {c.yt && <span style={{ marginRight: 8 }}><YouTubeIcon /></span>}{c.label}{c.external ? " ↗" : ""}{c.tag && <NavTag label={c.tag} outline={c.tagOutline} />}
        {c.flags && (
          <span aria-hidden="true" style={{ marginLeft: 10, whiteSpace: "nowrap" }}>
            {c.flags.map((f) => <Flag key={f} c={f} w={18} />)}
          </span>
        )}
        {c.note && <span style={{ display: "block", marginTop: 3, fontSize: 12.5, fontWeight: 500, color: CREAM70 }}>{c.note}</span>}
      </span>
    </>
  );
  // Section links (/resources#playbooks) use a plain <a>: next/link changes the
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
                        <>
                          <div style={{ display: "flex" }}>
                            {columnsOf(node.groups).map((col, ci) => (
                              <div key={col[0].head} style={{ minWidth: 216, borderLeft: ci ? `1px solid ${CREAM12}` : "none" }}>
                                {col.map((g, gi) => (
                                  <div key={g.head} style={gi ? { marginTop: 8, paddingTop: 6, borderTop: `1px solid ${CREAM12}` } : undefined}>
                                    <div style={groupHeadStyle}>{g.head}</div>
                                    {g.sub && <div style={groupSubStyle}>{g.sub}</div>}
                                    {g.items.map((c) => (
                                      <DropdownLink
                                        key={c.href}
                                        c={c}
                                        variant="desktop"
                                        active={!c.crossLink && isActive(c.href, pathname)}
                                        onNavigate={() => setOpenMenu(null)}
                                      />
                                    ))}
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                          {node.footer && (
                            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, paddingTop: 6, borderTop: `1px solid ${CREAM12}` }}>
                              {node.footer.map((c) => (
                                <DropdownLink
                                  key={c.href}
                                  c={c}
                                  variant="desktop"
                                  active={isActive(c.href, pathname)}
                                  onNavigate={() => setOpenMenu(null)}
                                />
                              ))}
                            </div>
                          )}
                        </>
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
          Book a strategy call &rarr;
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
                  {node.footer?.slice(0, 1).map((c) => (
                    <DropdownLink key={c.href} c={c} variant="mobile" active={isActive(c.href, pathname)} onNavigate={() => setMenuOpen(false)} />
                  ))}
                  {(node.groups ?? ([{ head: "", items: leavesOf(node) }] as NavGroup[])).map((g) => (
                    <div key={g.head || node.label} style={{ display: "flex", flexDirection: "column" }}>
                      {g.head && <div style={{ ...groupHeadStyle, padding: "18px 0 4px" }}>{g.head}</div>}
                      {g.sub && <div style={{ ...groupSubStyle, padding: "0 0 4px" }}>{g.sub}</div>}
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
                  {node.footer?.slice(1).map((c) => (
                    <DropdownLink key={c.href} c={c} variant="mobile" active={isActive(c.href, pathname)} onNavigate={() => setMenuOpen(false)} />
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
          Book a strategy call →
        </a>
      </nav>
    </header>
    </>
  );
};
