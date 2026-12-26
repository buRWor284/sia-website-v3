'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { INK, MONO, YEL } from '@/lib/tokens';

// Up and down arrows for the whole site (Irfan, 26 Dec 2026). Mounted once, in
// SiteHeaderConditional, so a new page gets them without doing anything.

// App screens, private client pages and one-job pages.
const HIDDEN_PREFIXES = ['/emos-platform/', '/clients/', '/workspace/', '/notes/', '/writer', '/card'];
// These tools pin their own bar with a Next or Scan button to the bottom edge.
const HIDDEN_EXACT = ['/tools/signaliq', '/tools/journocollabiq', '/tools/partnercollabiq'];

const go = (top: number) =>
  window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

const BTN = {
  width: 44, height: 44, background: INK, color: YEL, border: '1px solid rgba(245,184,31,.55)', cursor: 'pointer',
  fontFamily: MONO, fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'opacity .2s', boxShadow: '0 2px 8px rgba(0,0,0,.25)',
} as const;

export function SiteScrollButtons() {
  const pathname = usePathname();
  const hidden = HIDDEN_EXACT.includes(pathname) || HIDDEN_PREFIXES.some((p) => pathname.startsWith(p));
  const [atBottom, setAtBottom] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [long, setLong] = useState(false);

  useEffect(() => {
    if (hidden) return;
    const read = () => {
      const total = document.documentElement.scrollHeight;
      setLong(total > window.innerHeight * 2); // no arrows on short pages
      setAtBottom(window.scrollY + window.innerHeight >= total - 80);
      setScrolled(window.scrollY > 600);
    };
    const size = new ResizeObserver(read); // also reports once on start
    size.observe(document.body);
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => { size.disconnect(); window.removeEventListener('scroll', read); window.removeEventListener('resize', read); };
  }, [hidden, pathname]);

  if (hidden || !long) return null;
  return (
    <div className="scroll-btns" data-scrolled={scrolled ? 'true' : 'false'} style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 80, display: 'flex', flexDirection: 'column', gap: 6 }}>
      <button type="button" className="scroll-btn scroll-btn--top" aria-label="Back to top" title="Back to top" onClick={() => go(0)} style={BTN}>↑</button>
      <button type="button" className="scroll-btn scroll-btn--bottom" aria-label="Jump to bottom" title="Jump to bottom" onClick={() => go(document.documentElement.scrollHeight)} style={{ ...BTN, opacity: atBottom ? 0.4 : 1 }}>↓</button>
    </div>
  );
}

// Older pages still place this themselves. It draws nothing now, so they do not
// get two sets. Remove the tag from a page whenever you next edit that page.
export function ScrollButtons() {
  return null;
}
