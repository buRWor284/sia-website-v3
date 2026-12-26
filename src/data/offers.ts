// The four ways to work with Irfan (decided 26 Dec 2026). One source for the
// homepage section 04 and /work-with-me, so the two never list different offers.
// Prices are only the ones already public on each offer's own page: change them
// there and here together.
// DMR: Earned Media Booster, $449 per live placement, 10 minimum
// (dmr.agency/earned-media-booster, checked 26 Dec 2026).

export type OfferLine = { label: string; text: string; href?: string };

export type Offer = {
  id: string;
  /** Short chip: "Hire me", "Book me", ... */
  way: string;
  title: string;
  /** Who it is for. */
  body: string;
  lines: ReadonlyArray<OfferLine>;
  price: string;
  cta: string;
  href: string;
  external?: boolean;
  /** Logo image, or a short text mark. */
  mark: { img: string; alt: string } | { text: string };
};

export const OFFERS: ReadonlyArray<Offer> = [
  {
    id: "fractional-cmo",
    way: "Hire me",
    title: "Fractional CMO",
    body: "For founders without a marketing leader. You get a senior brain without the full-time price tag.",
    lines: [
      { label: "Rhythm:", text: "weekly cadence." },
      { label: "Strategy:", text: "full ownership." },
      { label: "Execution:", text: "agency-level, through DMR." },
    ],
    price: "From $5,000 a month",
    cta: "See the CMO role",
    href: "/fractional-cmo",
    mark: { text: "SIA" },
  },
  {
    id: "speaking",
    way: "Book me",
    title: "Speaking & Workshops",
    body: "For event organisers, and for marketing and PR teams that want to learn by doing.",
    lines: [
      { label: "Keynotes:", text: "45 to 60 minutes." },
      { label: "Workshops:", text: "half a day to 3 days, hands-on." },
      { label: "Panels and firesides:", text: "30 to 45 minutes." },
    ],
    price: "Price on request",
    cta: "See talks and formats",
    href: "/speaking",
    mark: { text: "SIA" },
  },
  {
    id: "dmr-agency",
    way: "Hire my team",
    title: "Done-For-You Agency",
    body: "Projects handled end-to-end by the team at DMR.agency: strategy, execution and reporting.",
    lines: [
      { label: "GEO:", text: "get found in AI answers." },
      { label: "SEO-PR:", text: "earn coverage and links." },
      { label: "Content marketing:", text: "planned, written and published." },
    ],
    price: "From $4,490 (10 placements)",
    cta: "Visit DMR.agency",
    href: "https://dmr.agency",
    external: true,
    mark: { img: "/assets/brands/dmr-knot.png", alt: "DMR.agency logo" },
  },
  {
    id: "emos-hq",
    way: "Use my system",
    title: "EMOS HQ",
    body: "The home of EMOS, my Earned Media Operating System. Pick how you want to run it:",
    lines: [
      { label: "Academy →", text: "Learn it with me in a 4 to 8 week group. From $2,000.", href: "/emos-academy" },
      { label: "Platform →", text: "Run it yourself with the software. $149 a month.", href: "/emos-platform" },
      { label: "Residency →", text: "I build it inside your company. From $10,000.", href: "/emos-residency" },
    ],
    price: "From $149 a month",
    cta: "Tour EMOS HQ",
    href: "/emoshq",
    mark: { img: "/assets/brands/emos-monogram.svg", alt: "EMOS logo" },
  },
];
