"use client";

import { useEffect, useRef } from "react";
import { SITE, openQuarter } from "@/lib/site-config";

const { seatsOpen } = SITE.availability;

const TEXT = {
  /** "Q1 2027" */
  quarter: (q: string) => q,
  /** "2 FRACTIONAL CMO SPOTS · Q1 2027" */
  cmoSpots: (q: string) => `${seatsOpen} FRACTIONAL CMO SPOTS · ${q}`,
  /** "Open for projects, Q1 2027" */
  projects: (q: string) => `Open for projects, ${q}`,
} as const;

/**
 * Availability label that keeps itself current. Most pages are static, so the
 * HTML holds the quarter from build time; the effect corrects it in the
 * visitor's browser if the quarter has changed since the last deploy.
 */
export function Availability({ show = "cmoSpots" }: { show?: keyof typeof TEXT }) {
  const ref = useRef<HTMLSpanElement>(null);
  const label = TEXT[show](openQuarter());

  useEffect(() => {
    if (ref.current && ref.current.textContent !== label) ref.current.textContent = label;
  }, [label]);

  return <span ref={ref} suppressHydrationWarning>{label}</span>;
}
