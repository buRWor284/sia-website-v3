"use client";

/**
 * SiteHeaderConditional — renders SiteHeader + CredibilityTicker only on
 * public site pages. Hidden on /emos-platform/* (now includes the moved sign-in / sign-up) and every page under
 * /clients/resourcex (private client workspace — has its own compact
 * masthead, doesn't need the main-site nav/personal branding).
 *
 * Also hidden on /ar/*: the Arabic pages ship their own Arabic, RTL header and
 * footer, so the English nav would stack on top of them and put English chrome
 * on an Arabic page. The trailing slash in the prefix matters, it keeps this
 * from matching routes like /articles.
 *
 * Also hidden on /emos-academy/apply and /emos-academy/pay: each ships its own standalone
 * `emos-nav` ("EMOS · Back to overview"), so the global header would stack on
 * top of it. The main /emos-academy landing has NO nav of its own and DOES need the
 * global header, so it is intentionally not hidden here.
 */

import { usePathname } from "next/navigation";
import { SiteHeader, CredibilityTicker } from "@/components/bureau";
import { SiteScrollButtons } from "@/components/ScrollButtons";

const HIDDEN_PREFIXES = ["/emos-platform", "/clients/resourcex", "/emos-academy/apply", "/emos-academy/pay", "/ar/", "/card/"];
// Exact matches: /card (the business-card QR landing) is a one-job page with
// no site chrome. Exact, so it can't swallow a future /cards or /card-x route.
// /emoshq (the EMOS hub that emoshq.com lands on) ships its own EMOS masthead
// and footer so it can move to the real emoshq.com site unchanged.
const HIDDEN_EXACT = ["/card", "/emoshq", "/ar"];

export function SiteHeaderConditional() {
  const pathname = usePathname();
  const hide = HIDDEN_EXACT.includes(pathname) || HIDDEN_PREFIXES.some(prefix => pathname.startsWith(prefix));
  // The arrows keep their own list of pages to skip, so they still show on /ar and /emoshq.
  if (hide) return <SiteScrollButtons />;
  return (
    <>
      <SiteHeader />
      <CredibilityTicker />
      <SiteScrollButtons />
    </>
  );
}
