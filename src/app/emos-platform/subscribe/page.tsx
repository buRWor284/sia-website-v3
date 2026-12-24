"use client";

/**
 * /emos-platform/subscribe
 *
 * Public subscribe page — shown BEFORE sign-up (user pays first, then gets invited).
 * Lives under /emos-platform/subscribe but is EXEMPTED in middleware (isSubscribeRoute),
 * so Clerk does not gate it: new buyers reach checkout before they have an account.
 *
 * Flow: user clicks "Subscribe" → POST /api/emos-checkout → redirect to Stripe →
 *       payment complete → Stripe webhook fires → Clerk invite sent → /emos-platform/subscribe/success
 */

import { useEffect, useState } from "react";
import { useUser, SignOutButton } from "@clerk/nextjs";
import { PLATFORM_ACTION_ORDER, PLATFORM_MONTHLY_LIMITS } from "@/lib/gate/quota-limits";

const PAPER = "#f1ebde";
const INK   = "#1a1410";
const INK55 = "rgba(26,20,16,.72)";
const YEL   = "#f5b81f";
const GREEN  = "#3e6b45";
// Site fonts (were Arial and Georgia: the only public pages off the three site fonts).
const GROT  = "var(--font-grot)";
const SERIF = "var(--font-serif)";

const TOOLS = [
  { icon: "◎", name: "SignalIQ",       desc: "Spots the signals worth pitching — before the story dies." },
  { icon: "◈", name: "AssetIQ",        desc: "Builds the linkable assets journalists actually want to cite." },
  { icon: "◇", name: "JournoCollabIQ", desc: "Finds journalists on your beat and personalises outreach." },
  { icon: "◆", name: "PressIQ",        desc: "Scores your pitch before you send it." },
  { icon: "▣", name: "CoverageIQ",     desc: "Tracks pitches and turns coverage into AI citations." },
];

export default function SubscribePage() {
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState<string | null>(null);

  const [returning, setReturning] = useState(false);
  const { isSignedIn, user } = useUser();
  const signedInEmail = user?.primaryEmailAddress?.emailAddress ?? "";

  useEffect(() => {
    try {
      setReturning(new URLSearchParams(window.location.search).get("returning") === "1");
    } catch {
      /* ignore */
    }
  }, []);

  async function handleSubscribe() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/emos-checkout", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({}),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error ?? "Something went wrong. Please try again.");
        setLoading(false);
      }
    } catch {
      setError("Network error — please try again.");
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: PAPER, fontFamily: SERIF, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 20px" }}>
      <div style={{ width: "100%", maxWidth: 560 }}>

        {/* Wordmark: amber square E + ink text (accessible on paper, matches /success) */}
        <a href="/emos-platform" aria-label="EMOS Platform: back to the overview" style={{ display: "inline-block", marginBottom: 32, textDecoration: "none" }}>
          <span style={{ display: "inline-block", background: YEL, color: INK, fontFamily: SERIF, fontWeight: 700, fontSize: 14, width: 28, height: 28, lineHeight: "28px", textAlign: "center" as const, verticalAlign: "middle" }}>
            E
          </span>
          <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 12, letterSpacing: ".18em", textTransform: "uppercase" as const, color: INK, verticalAlign: "middle", marginLeft: 9 }}>
            EMOS Platform
          </span>
        </a>

        {returning && (
          <div style={{ marginBottom: 20, padding: "14px 18px", background: "#e8e0cc", borderLeft: `3px solid ${GREEN}`, fontFamily: SERIF, fontSize: 14, lineHeight: 1.55, color: INK }}>
            <span style={{ display: "block", fontFamily: GROT, fontWeight: 800, fontSize: 10, letterSpacing: ".12em", textTransform: "uppercase", marginBottom: 5 }}>
              Welcome back
            </span>
            Your EMOS subscription has ended. Re-subscribe below to pick up right where you left off. Your account and saved work are still here.
          </div>
        )}

        {/* Card */}
        <div style={{ background: INK, color: PAPER }}>

          {/* Hero */}
          <div style={{ padding: "40px 40px 32px", borderBottom: "1px solid rgba(241,235,222,.1)" }}>
            <p style={{ fontFamily: GROT, fontWeight: 900, fontSize: 9, letterSpacing: ".18em", textTransform: "uppercase" as const, color: "rgba(241,235,222,.4)", margin: "0 0 14px" }}>
              Full platform access
            </p>
            <h1 style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, lineHeight: 1.15, letterSpacing: "-.025em", margin: "0 0 18px" }}>
              The earned media pipeline,<br /><em>in one platform.</em>
            </h1>
            <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
              <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 38, letterSpacing: "-.02em", color: YEL }}>$149</span>
              <span style={{ fontFamily: GROT, fontWeight: 600, fontSize: 14, color: "rgba(241,235,222,.45)" }}>/month · cancel any time</span>
            </div>
          </div>

          {/* Tools list */}
          <div style={{ padding: "24px 40px 20px", borderBottom: "1px solid rgba(241,235,222,.1)" }}>
            {TOOLS.map(({ icon, name, desc }) => (
              <div key={name} style={{ display: "flex", gap: 14, marginBottom: 14 }}>
                <span style={{ fontFamily: SERIF, fontSize: 16, color: YEL, flexShrink: 0, lineHeight: 1.5 }}>{icon}</span>
                <div>
                  <span style={{ fontFamily: GROT, fontWeight: 800, fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase" as const }}>{name}</span>
                  <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 13, color: "rgba(241,235,222,.55)", marginLeft: 8 }}>{desc}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Monthly allowance (2026-09-10): what $149 includes, in plain units. */}
          <div style={{ padding: "20px 40px 22px", borderBottom: "1px solid rgba(241,235,222,.1)" }}>
            <p style={{ fontFamily: GROT, fontWeight: 900, fontSize: 9, letterSpacing: ".14em", textTransform: "uppercase" as const, color: "rgba(241,235,222,.35)", margin: "0 0 12px" }}>
              Included every month
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "6px 18px" }}>
              {PLATFORM_ACTION_ORDER.map((a) => (
                <div key={a} style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                  <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 12, color: YEL, minWidth: 30 }}>{PLATFORM_MONTHLY_LIMITS[a].limit}</span>
                  <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 13, color: "rgba(241,235,222,.6)" }}>{PLATFORM_MONTHLY_LIMITS[a].many}</span>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 12, color: "rgba(241,235,222,.4)", margin: "12px 0 0" }}>
              Resets on the 1st of each month. Your dashboard shows what is left.
            </p>
          </div>

          {/* How it works */}
          <div style={{ padding: "20px 40px 24px", borderBottom: "1px solid rgba(241,235,222,.1)" }}>
            <p style={{ fontFamily: GROT, fontWeight: 900, fontSize: 9, letterSpacing: ".14em", textTransform: "uppercase" as const, color: "rgba(241,235,222,.35)", margin: "0 0 12px" }}>
              What happens next
            </p>
            {(returning
              ? [
                  "Pay via Stripe (card). Takes 30 seconds.",
                  "Your access switches back on right away. No new account or invite needed.",
                  "Head straight back to your dashboard and pick up where you left off.",
                ]
              : [
                  "Pay via Stripe (card). Takes 30 seconds.",
                  "Check your inbox for an invite link to create your account.",
                  "Sign in and start building your earned media system.",
                ]
            ).map((step, i) => (
              <div key={i} style={{ display: "flex", gap: 12, marginBottom: 8 }}>
                <span style={{ fontFamily: GROT, fontWeight: 900, fontSize: 10, color: YEL, flexShrink: 0, minWidth: 16 }}>{i + 1}.</span>
                <span style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 13, color: "rgba(241,235,222,.6)", lineHeight: 1.5 }}>{step}</span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ padding: "28px 40px 36px" }}>
            {error && (
              <p style={{ fontFamily: GROT, fontSize: 11, color: "#e57373", marginBottom: 14, letterSpacing: ".04em" }}>
                {error}
              </p>
            )}
            <button
              onClick={handleSubscribe}
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? "rgba(245,184,31,.55)" : YEL,
                color: INK,
                fontFamily: GROT,
                fontWeight: 900,
                fontSize: 11,
                letterSpacing: ".14em",
                textTransform: "uppercase" as const,
                border: "none",
                padding: "16px 32px",
                cursor: loading ? "wait" : "pointer",
                transition: "background .15s ease",
              }}
            >
              {loading ? "Redirecting to Stripe…" : "Subscribe — $149 / month →"}
            </button>
            <p style={{ fontFamily: SERIF, fontStyle: "italic", fontSize: 12, color: "rgba(241,235,222,.3)", textAlign: "center" as const, marginTop: 12, marginBottom: 0, lineHeight: 1.5 }}>
              Secure payment via Stripe. Cancel any time from Manage billing in your dashboard, or the link in your Stripe receipt.
            </p>
          </div>
        </div>

        {/* Footer */}
        <p style={{ fontFamily: GROT, fontSize: 10, color: INK55, letterSpacing: ".08em", textTransform: "uppercase" as const, textAlign: "center" as const, marginTop: 24 }}>
          <a href="/emos-platform" style={{ color: "inherit", display: "inline-block", padding: "12px 0" }}>← Back to EMOS Platform</a>
          {" · "}
          <a href="/" style={{ color: "inherit", display: "inline-block", padding: "12px 0" }}>syedirfanajmal.com</a>
        </p>

        {/* Account affordance: sign-in for new visitors, sign-out context for a signed-in (returning) user */}
        {isSignedIn ? (
          <p style={{ textAlign: "center" as const, marginTop: 8, fontFamily: SERIF, fontSize: 13, color: INK55 }}>
            Signed in as {signedInEmail || "your account"}.{" "}
            <SignOutButton>
              <button style={{ background: "none", border: "none", padding: 0, cursor: "pointer", fontFamily: SERIF, fontStyle: "italic", fontSize: 13, color: INK, textDecoration: "underline" }}>
                Not you? Sign out
              </button>
            </SignOutButton>
          </p>
        ) : (
          <p style={{ textAlign: "center" as const, marginTop: 8, fontFamily: SERIF, fontSize: 13 }}>
            <span style={{ color: INK55 }}>Already have an account? </span>
            <a href="/emos-platform/signin" style={{ fontFamily: SERIF, fontStyle: "italic", color: INK, textDecoration: "underline" }}>
              Sign in &rarr;
            </a>
          </p>
        )}

      </div>
    </div>
  );
}
