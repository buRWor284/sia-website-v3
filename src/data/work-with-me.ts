// Content for /work-with-me (rebuilt 26 Dec 2026): the six needs at the top, the
// three groups (Done For You, Done With You, Do It Yourself) and the small table.
// Prices are only the ones already public on each offer's own page. The home page
// shows the same prices from src/data/offers.ts: change both files together.

export type Need = {
  need: string;
  name: string;
  price: string;
  body: string;
  /** Which group it belongs to. */
  way: string;
  time: string;
  cta: string;
  href: string;
  /** Drawing id in src/components/OfferDrawing.tsx. */
  icon: string;
  /** No picture: the panel shows the Ridester result instead. */
  img?: { src: string; alt: string; cap: string; pos: string };
};

export const NEEDS: ReadonlyArray<Need> = [
  {
    need: "Someone senior to lead our marketing",
    name: "Fractional CMO", price: "From $5,000 a month",
    body: "I own the strategy, meet you every week, and bring my agency team to carry it out.",
    way: "Done With You", time: "monthly, with a 6 month minimum",
    cta: "See the CMO role", href: "/fractional-cmo", icon: "fractional-cmo",
    img: { src: "/assets/gallery/astrolabs-2.jpg", alt: "Syed Irfan Ajmal explaining a point at a screen at AstroLabs", cap: "AstroLabs, Dubai", pos: "42% 50%" },
  },
  {
    need: "A speaker, or a workshop for our team",
    name: "Speaking & Workshops", price: "Price on request",
    body: "Keynotes, panels and hands-on workshops on AI visibility and earned media.",
    way: "I come to your stage or your team", time: "30 minutes to 3 days",
    cta: "See talks and formats", href: "/speaking", icon: "speaking",
    img: { src: "/assets/gallery/atm-dubai-panel.jpg", alt: "Syed Irfan Ajmal on a panel on the main stage at Arabian Travel Market", cap: "Arabian Travel Market, Dubai, 2018", pos: "88% 50%" },
  },
  {
    need: "The work done for us, start to finish",
    name: "DMR.agency", price: "From $4,490",
    body: "My team earns press coverage and links for you. The starting price covers 10 live placements.",
    way: "Done For You", time: "project by project",
    cta: "Visit DMR.agency", href: "https://dmr.agency", icon: "dmr-agency",
  },
  {
    need: "To learn how to earn press ourselves",
    name: "EMOS Academy", price: "From $2,000",
    body: "A small group program. You run your own campaign, with my help on live calls each week.",
    way: "Done With You", time: "4 to 8 weeks",
    cta: "See the Academy", href: "/emos-academy", icon: "emos-hq",
    img: { src: "/assets/speaking/nic-islamabad.jpg", alt: "Syed Irfan Ajmal teaching attendees seated at tables at NIC Islamabad", cap: "NIC Islamabad, 2017", pos: "78% 50%" },
  },
  {
    need: "Software to run our own media outreach",
    name: "EMOS Platform", price: "$149 a month",
    body: "Six connected tools that find the story, match the journalist, and draft and score the pitch.",
    way: "Do It Yourself", time: "start today, cancel any time",
    cta: "See the Platform", href: "/emos-platform", icon: "emos-hq",
    img: { src: "/assets/emos-platform/S1c-score-73-strongest-line.webp", alt: "A media pitch scored 73 out of 100 in PressIQ", cap: "A pitch scored in PressIQ", pos: "6% 0%" },
  },
  {
    need: "A press system built inside our company",
    name: "EMOS Residency", price: "From $10,000",
    body: "I join your team, run the system on your real stories, then hand it over to your people.",
    way: "Done With You", time: "weeks, set with you after one call",
    cta: "See the Residency", href: "/emos-residency", icon: "emos-hq",
    img: { src: "/assets/emos-platform/S6-coverageiq-pipeline.webp", alt: "The CoverageIQ board tracking pitches from draft to placement", cap: "The placement board in CoverageIQ", pos: "0% 0%" },
  },
];

export type GroupOffer = {
  name: string;
  price: string;
  unit: string;
  body: string;
  time: string;
  cta: string;
  href: string;
  points?: ReadonlyArray<[string, string]>;
};

export const GROUPS: ReadonlyArray<{ title: string; sub: string; icon: string; offers: ReadonlyArray<GroupOffer> }> = [
  {
    title: "Done For You", sub: "My team does the work", icon: "dmr-agency",
    offers: [
      {
        name: "DMR.agency", price: "$4,490", unit: "and up, for 10 live placements",
        body: "My agency handles the project from start to finish: strategy, execution and reporting.",
        points: [["GEO", "Get found in AI answers"], ["SEO-PR", "Earn coverage and links"], ["Content marketing", "Planned, written and published"]],
        time: "project by project", cta: "Visit DMR.agency", href: "https://dmr.agency",
      },
    ],
  },
  {
    title: "Done With You", sub: "You and I do it together", icon: "fractional-cmo",
    offers: [
      { name: "Fractional CMO", price: "$5,000", unit: "a month and up", body: "I own your marketing strategy, meet you every week, and bring my agency team to carry it out.", time: "monthly, 6 months minimum", cta: "See the CMO role", href: "/fractional-cmo" },
      { name: "EMOS Residency", price: "$10,000", unit: "and up", body: "I join your team, run the system on your real stories, then hand it over to your people.", time: "weeks, set after one call", cta: "See the Residency", href: "/emos-residency" },
      { name: "EMOS Academy", price: "$2,000", unit: "and up", body: "A small group program. You run your own campaign, with my help on live calls each week.", time: "4 to 8 weeks", cta: "See the Academy", href: "/emos-academy" },
      { name: "Team workshops", price: "On request", unit: "", body: "Hands-on training for your marketing or PR team, in your room or online.", time: "half a day to 3 days", cta: "See workshop formats", href: "/speaking" },
    ],
  },
  {
    title: "Do It Yourself", sub: "You run it with my tools", icon: "emos-hq",
    offers: [
      { name: "EMOS Platform", price: "$149", unit: "a month", body: "Six connected tools that find the story, match the journalist, and draft and score the pitch.", time: "start today, cancel any time", cta: "See the Platform", href: "/emos-platform" },
      { name: "Free tools", price: "$0", unit: "", body: "Find a story, score a pitch or look up journalists, right on this site.", time: "a few minutes each", cta: "Try the free tools", href: "/tools" },
    ],
  },
];

export const COMPARE_HEAD = ["Fractional CMO", "EMOS Residency", "EMOS Academy", "Team workshops"] as const;
export const COMPARE_ROWS: ReadonlyArray<{ label: string; cells: ReadonlyArray<string> }> = [
  { label: "Best for", cells: ["Companies with no marketing leader yet", "Building a press system inside your company", "Learning by running your own campaign", "Training one team"] },
  { label: "What I do", cells: ["Lead all of your marketing", "Build it, then hand it over to your team", "Coach you on live calls each week", "Teach a hands-on session"] },
  { label: "How long", cells: ["Monthly, 6 months minimum", "Weeks, set after one call", "4 to 8 weeks", "Half a day to 3 days"] },
  { label: "Price", cells: ["From $5,000 a month", "From $10,000", "From $2,000", "On request"] },
];
