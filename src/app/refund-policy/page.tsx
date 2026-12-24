import type { Metadata } from "next";
import { Colophon, Subscriptions } from "@/components/bureau";
import { ScrollButtons } from "@/components/ScrollButtons";
import { DoubleRule, Pill, SCaps } from "@/components/bureau/primitives";
import { GROT, INK, INK15, INK55, INK70, PAPER, SERIF, YEL } from "@/lib/tokens";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "EMOS refund terms: EMOS Academy refunds and extra sessions, how to request either, and cancellation terms for the EMOS Platform subscription.",
  alternates: { canonical: "/refund-policy" },
};

const LAST_UPDATED = "December 24, 2026";

const sections: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "EMOS Academy: refunds",
    body: (
      <>
        <p>
          <strong>Before the cohort starts:</strong> payment is due after the fit call and before day one, invoiced in USD by SIA Enterprises Inc. If you withdraw before day one you get a full refund, no questions.
        </p>
        <p style={{ marginTop: 14 }}>
          <strong>After the cohort starts:</strong> the fee is not refundable, except where we did not deliver the sessions or support included in your track. If that happens, email us and we will agree a fair refund for what was not delivered.
        </p>
      </>
    ),
  },
  {
    heading: "EMOS Academy: extra sessions",
    body: (
      <>
        <p>
          Editors decide what gets published, so we set placement targets and do not guarantee placements. The targets are:
        </p>
        <ul style={{ paddingLeft: 20, lineHeight: 1.8, marginTop: 12 }}>
          <li><strong>Foundation ($2,000):</strong> 1 verified media placement within 60 days of cohort end.</li>
          <li style={{ marginTop: 8 }}><strong>Accelerate ($3,500):</strong> 2 verified media placements within 90 days of cohort end.</li>
        </ul>
        <p style={{ marginTop: 14 }}>
          If you do your part and the target is missed, you get extra live online sessions at no extra cost: up to 2 on Foundation, or up to 4 on Accelerate. We agree the dates with you.
        </p>
        <p style={{ marginTop: 14 }}>To qualify, you must:</p>
        <ul style={{ paddingLeft: 20, lineHeight: 1.8, marginTop: 12 }}>
          <li>complete all cohort sessions (Foundation: all 4 weekly sessions; Accelerate: all 8), live or by reviewing recordings within 7 days;</li>
          <li style={{ marginTop: 8 }}>submit at least 15 pitches (Foundation) or 30 pitches (Accelerate) within the cohort timeline, using the EMOS system; and</li>
          <li style={{ marginTop: 8 }}>keep and share your tracking spreadsheet as evidence of completed outreach activity.</li>
        </ul>
        <p style={{ marginTop: 14 }}>
          A &quot;verified media placement&quot; means any earned coverage in a recognized outlet that names you as a source or subject, obtained using the EMOS system during your cohort. All earned forms count: a published article or feature, an expert quote, a podcast interview, or an inclusion in a roundup. It does not need to be a Tier 1 outlet.
        </p>
      </>
    ),
  },
  {
    heading: "How to ask for a refund or extra sessions",
    body: (
      <p>
        Email <a href="mailto:sia@syedirfanajmal.com" style={{ color: INK, textDecoration: "underline" }}>sia[@]syedirfanajmal[dot]com</a> from the email address used at checkout. Include your order number and a short summary of what happened. We review requests within <strong>5 business days</strong> and confirm by email.
      </p>
    ),
  },
  {
    heading: "How refunds are issued",
    body: (
      <p>
        Approved refunds are returned to your original payment method through our payment processor (typically Stripe; Wise or Payoneer where a bank transfer was arranged). Depending on your bank or card issuer, it may take several business days for the refund to appear.
      </p>
    ),
  },
  {
    // 2026-09-10: the monthly Platform had no written terms. Access-until-period-end
    // assumes Stripe cancels at the end of the billing period (the customer
    // portal's default); if the portal is ever set to cancel immediately, change
    // the second bullet.
    heading: "EMOS Platform subscription",
    body: (
      <>
        <p>
          The EMOS Platform is a monthly subscription, billed at the price shown at checkout. The Academy terms above do not apply to it, and it does not include a placement guarantee.
        </p>
        <ul style={{ paddingLeft: 20, lineHeight: 1.8, marginTop: 12 }}>
          <li><strong>Cancel any time.</strong> Cancelling stops the next charge.</li>
          <li style={{ marginTop: 8 }}>You keep access until the end of the billing period you have already paid for.</li>
          <li style={{ marginTop: 8 }}>We do not refund partial months or unused time.</li>
          <li style={{ marginTop: 8 }}>
            Charged in error, or charged after you cancelled? Email <a href="mailto:sia@syedirfanajmal.com" style={{ color: INK, textDecoration: "underline" }}>sia[@]syedirfanajmal[dot]com</a> from your account email. We review it within <strong>5 business days</strong> and refund any charge made in error.
          </li>
        </ul>
      </>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions about a refund? Email <a href="mailto:sia@syedirfanajmal.com" style={{ color: INK, textDecoration: "underline" }}>sia[@]syedirfanajmal[dot]com</a>.
      </p>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="sx"
        style={{ background: PAPER, paddingTop: 80, paddingBottom: 56, borderBottom: `1px solid ${INK15}` }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <Pill size={11} ls="0.22em">Legal</Pill>
          <h1
            style={{
              marginTop: 20,
              fontFamily: SERIF,
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.05,
              letterSpacing: "-0.028em",
              color: INK,
            }}
          >
            Refund Policy
          </h1>
          <p
            style={{
              marginTop: 12,
              fontFamily: GROT,
              fontWeight: 700,
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: INK55,
            }}
          >
            Last updated: {LAST_UPDATED}
          </p>
          <p style={{ marginTop: 20, fontFamily: SERIF, fontSize: 17, color: INK70, lineHeight: 1.65, maxWidth: 600 }}>
            We want you to get results. This policy explains EMOS Academy refunds, the extra sessions you get if placements take longer, and how cancellation works for the EMOS Platform subscription.
          </p>
        </div>
      </section>

      {/* Extra sessions banner */}
      <section className="sx" style={{ background: INK, paddingTop: 40, paddingBottom: 40 }}>
        <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: SERIF, fontWeight: 700, fontSize: "clamp(17px, 2.2vw, 22px)", color: PAPER, lineHeight: 1.5 }}>
            🛡 <strong style={{ color: YEL }}>Did the work and no placement in time?</strong> You get up to 4 extra live sessions, free.
            <br />
            <span style={{ fontWeight: 400, fontSize: "0.85em", color: "rgba(250,250,250,0.75)" }}>EMOS Academy. See how to qualify below.</span>
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="sx" style={{ background: PAPER, paddingTop: 64, paddingBottom: 80 }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          {sections.map((s, i) => (
            <div key={i} style={{ marginBottom: 48 }}>
              <SCaps style={{ color: INK55, marginBottom: 12 }}>{s.heading}</SCaps>
              <DoubleRule style={{ marginBottom: 20 }} />
              <div style={{ fontFamily: SERIF, fontSize: 16, color: INK70, lineHeight: 1.72 }}>
                {s.body}
              </div>
            </div>
          ))}

          <DoubleRule style={{ marginTop: 64, marginBottom: 24 }} />
          <p style={{ fontFamily: GROT, fontWeight: 700, fontSize: 10, letterSpacing: "0.16em", textTransform: "uppercase", color: INK55 }}>
            Questions? &nbsp;
            <a href="/contact" style={{ color: INK, textDecoration: "underline" }}>Get in touch</a>
          </p>
        </div>
      </section>

      <Subscriptions />
      <Colophon />
      <ScrollButtons />
    </>
  );
}
