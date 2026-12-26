/**
 * Client roster · ported from design_handoff/client-data.jsx.
 * Three tiers: pre-agency profile cards, featured tier-1 with results,
 * tier-2 logo grid. Single source of truth — consumed by Homepage strip,
 * Clients page, Speaking page strip.
 */

export type ClientCountry = "DE" | "EU" | "DK" | "UK" | "US" | "PK" | "CA";

export type Client = {
  key: string;
  name: string;
  short?: string;
  fullName?: string;
  sector?: string;
  country: ClientCountry;
  countryLabel?: string;
  /** City or country as printed on the roster grid. */
  location?: string;
  role?: string;
  when?: string;
  blurb?: string;
  wordmark?: string;
  /** Image URL. `null` means render the wordmark fallback. */
  logo: string | null;
  stat?: string;
  statLabel?: string;
  caseStudy?: string | null;
  services?: ReadonlyArray<string>;
};

export const CLIENTS_PRE: ReadonlyArray<Client> = [
  {
    key: "giz",
    name: "GIZ",
    fullName: "Deutsche Gesellschaft für Internationale Zusammenarbeit",
    country: "DE",
    countryLabel: "Germany",
    role: "Marketing / programme contributor",
    when: "2012",
    blurb:
      "Germany's official agency for international development cooperation. " +
      "One of the world's largest such agencies — operates in 120+ countries " +
      "with €3B+ annual volume, fully backed by the German federal government.",
    wordmark: "GIZ",
    logo: null,
  },
  {
    key: "marcus-evans",
    name: "Marcus Evans",
    fullName: "Marcus Evans Group",
    country: "EU",
    countryLabel: "London, UK · operates in 60+ countries",
    role: "Conference producer · Sweden office",
    when: "2007",
    blurb:
      "Premier global business intelligence & events company. Known for " +
      "high-value senior-executive conferences and summits across major " +
      "industries worldwide; the C-suite side of B2B media.",
    wordmark: "Marcus Evans",
    logo: null,
  },
  {
    key: "infoshare",
    name: "InfoShare",
    fullName: "InfoShare · Copenhagen",
    country: "DK",
    countryLabel: "Brønshøj, Copenhagen",
    role: "Digital / marketing",
    when: "2009",
    blurb:
      "Danish digital organisation based in Copenhagen. An early-career " +
      "engagement in the Scandinavian tech scene before the move into " +
      "international consulting.",
    wordmark: "InfoShare",
    logo: "/assets/clients/infoshare.jpeg",
  },
];

/** Strongest results first. /about reads the first three by position, so keep them in place. */
export const CLIENTS_TIER1: ReadonlyArray<Client> = [
  {
    key: "nta",
    name: "National Tyres & Autocare",
    short: "NTA",
    sector: "E-commerce · Autocare",
    country: "UK",
    stat: "$160K → $1.2M / mo",
    statLabel: "monthly revenue, post-engagement",
    blurb:
      "Major UK autocare e-commerce. Multi-quarter digital PR + SEO programme; " +
      "the result was published as a SEMrush case study.",
    role: "Lead · digital PR + organic strategy",
    caseStudy: "https://dmr.agency/case-studies/auto-retailer-seo/",
    logo: "/assets/clients/nta.jpg",
    services: ["EMOS", "Fractional CMO"],
  },
  {
    key: "ridester",
    name: "Ridester",
    sector: "Media · Ridesharing",
    country: "US",
    stat: "0 → 1.5M / mo",
    statLabel: "monthly unique visitors",
    blurb:
      "US-based ridesharing media property. Built editorial authority and " +
      "earned-media programme from scratch to 1.5M monthly uniques.",
    role: "Strategy + outreach",
    caseStudy: "https://dmr.agency/case-studies/ridester-seo/",
    logo: "/assets/clients/ridester.png",
    services: ["EMOS", "Fractional CMO"],
  },
  {
    key: "centriq",
    name: "Centriq",
    sector: "SaaS · Home management",
    country: "US",
    stat: "6×",
    statLabel: "average daily sign-ups · later raised $11M in funding",
    blurb:
      "San Francisco SaaS for household-item management. Worked across " +
      "acquisition, content, and PR; the company subsequently raised $11M.",
    role: "Growth + earned media",
    caseStudy: "https://dmr.agency/case-studies/centriq-digital-pr-growth/",
    logo: "/assets/clients/centriq.png",
    services: ["Fractional CMO", "EMOS"],
  },
  {
    key: "curednation",
    name: "Curednation",
    sector: "Healthcare · Telemedicine",
    country: "US",
    stat: "+709%",
    statLabel: "organic traffic",
    blurb:
      "Online addiction-treatment provider. Programme combined technical SEO, " +
      "content, and digital PR; published case study details a 7× traffic lift.",
    role: "Strategy + execution",
    caseStudy: "https://dmr.agency/case-studies/addiction-treatment-center-seo/",
    logo: "/assets/clients/curednation.png",
    services: ["EMOS"],
  },
  {
    key: "physician-thrive",
    name: "Physicians Thrive",
    sector: "Financial services",
    country: "US",
    stat: "734 → 29K / mo",
    statLabel: "organic visitors, Oct 2020 to Mar 2024",
    blurb:
      "Financial-planning practice serving US physicians. Multi-year " +
      "earned-media programme produced backlinks from MSN, Bankrate, and " +
      "Business Insider.",
    role: "Long-running outreach partner",
    caseStudy: "https://dmr.agency/case-studies/physicians-thrive/",
    logo: "/assets/clients/physicians_thrive.png",
    services: ["EMOS"],
  },
  {
    key: "tyreshopper",
    name: "TyreShopper",
    sector: "E-commerce · Automotive",
    country: "UK",
    stat: "$535K",
    statLabel: "revenue from SEO in 5 weeks",
    blurb:
      "UK online tyre retailer and sister company of National Tyres & Autocare. " +
      "Technical SEO, infographics and guest posts ranked it for some of the " +
      "hardest one and two word tyre keywords in the UK.",
    role: "SEO + content + link building",
    caseStudy: "https://dmr.agency/case-studies/tyres-ecommerce-seo/",
    logo: "/assets/clients/tyreshopper.png",
    services: ["EMOS"],
  },
  {
    key: "alrug",
    name: "ALRUG",
    sector: "E-commerce · Rugs",
    country: "US",
    stat: "+300%",
    statLabel: "revenue lift · ~$250K added",
    blurb:
      "US rug e-commerce sourcing from Pakistan. Earned-media + SEO programme " +
      "tripled revenue inside the engagement window.",
    role: "Strategy + outreach",
    caseStudy: "https://dmr.agency/case-studies/rugs-retailer-seo/",
    logo: "/assets/clients/alrug.png",
    services: ["EMOS"],
  },
  {
    key: "efani",
    name: "Efani",
    sector: "SaaS · Cybersecurity",
    country: "US",
    stat: "+364%",
    statLabel: "organic traffic in 3 months",
    blurb:
      "San Francisco mobile service that protects high-risk people from SIM " +
      "swaps. Pay-for-performance digital PR: Efani paid only for the " +
      "placements that went live.",
    role: "Digital PR",
    caseStudy: "https://dmr.agency/case-studies/efani-haro-case-study/",
    logo: "/assets/clients/efani.png",
    services: ["EMOS"],
  },
  {
    key: "dinar-standard",
    name: "Dinar Standard",
    sector: "Financial research",
    country: "US",
    stat: "MSN · RD",
    statLabel: "high-authority citations earned",
    blurb:
      "Collaborated with NYC and Dubai teams on a Gulf government portal. " +
      "Earned citations from MSN, Reader's Digest, and other top-tier outlets.",
    role: "Outreach + media strategy",
    caseStudy: "https://dmr.agency/case-studies/government-portal-seo/",
    logo: "/assets/clients/dinar_standard.png",
    services: ["EMOS"],
  },
  {
    key: "gigworker",
    name: "Gigworker",
    sector: "Media · Gig economy",
    country: "US",
    stat: "30K / mo",
    statLabel: "organic visitors",
    blurb:
      "US media property covering the gig economy. Earned-media + editorial " +
      "programme grew organic visitors to 30K/month.",
    role: "Strategy + outreach",
    caseStudy: "https://dmr.agency/case-studies/gigworker-dr-0-to-63/",
    logo: "/assets/clients/gigworker.png",
    services: ["EMOS"],
  },
  {
    key: "intl-insurance",
    name: "International Insurance",
    sector: "Insurance · Expats",
    country: "US",
    stat: "47K → 62.7K / mo",
    statLabel: "organic visitors in about 3 months",
    blurb:
      "Global medical and travel insurance for expats. Cold email outreach and " +
      "digital PR earned editorial placements on sites rated DR 51 to 72.",
    role: "Outreach + digital PR",
    caseStudy: "https://dmr.agency/case-studies/international-insurance/",
    logo: "/assets/clients/international_insurance.png",
    services: ["EMOS"],
  },
  {
    key: "digitech",
    name: "DigiTech",
    sector: "Web design agency",
    country: "US",
    stat: "DR 8 → 43",
    statLabel: "domain rating in 6 months, for their client",
    blurb:
      "Web design agency in Austin, Texas. We ran white-label digital PR for " +
      "one of their consumer goods clients, with links from MSN and Yahoo.",
    role: "White-label digital PR partner",
    caseStudy: "https://dmr.agency/case-studies/boosting-authority-with-haro-seo/",
    logo: "/assets/clients/digitech.png",
    services: ["EMOS"],
  },
];

export const CLIENTS_TIER2: ReadonlyArray<Client> = [
  {
    key: "dunlop", name: "Dunlop Tires", sector: "Automotive", country: "UK", location: "United Kingdom",
    logo: "/assets/clients/dunlop.png",
    blurb: "Media outreach.",
  },
  {
    key: "manchester", name: "The Manchester College", sector: "Education", country: "UK", location: "United Kingdom",
    logo: "/assets/clients/manchester_college.png",
    blurb: "Further education college.",
  },
  {
    key: "smith-thompson", name: "Smith Thompson", sector: "Home security", country: "US", location: "Texas, USA",
    logo: "/assets/clients/smith_thompson.png",
    blurb: "High-authority links for a home security company founded in 1979.",
  },
  {
    key: "beebole", name: "BeeBole", sector: "SaaS · Time tracking", country: "EU", location: "Belgium",
    logo: "/assets/clients/beebole.png",
    blurb: "High-authority links in a crowded software category.",
  },
  {
    key: "automizy", name: "Automizy", sector: "SaaS · Email", country: "EU", location: "Hungary",
    logo: "/assets/clients/automizy.png",
    blurb: "Links earned through cold email outreach.",
  },
  {
    key: "quran-academy", name: "Quran Academy", sector: "EdTech", country: "US", location: "Chicago, USA",
    logo: "/assets/clients/quran_academy.png",
    blurb: "SEO strategy, keyword research, content and citations.",
  },
  {
    key: "tbps", name: "The Big Phone Store", sector: "E-commerce", country: "UK", location: "United Kingdom",
    logo: "/assets/clients/tbps.png",
    blurb: "Links earned by answering journalist requests.",
  },
  {
    key: "m3d", name: "M3D", sector: "3D printing", country: "US", location: "Maryland, USA",
    logo: "/assets/clients/m3d.png",
    blurb: "Digital marketing plan.",
  },
  {
    key: "logodesign", name: "LogoDesign", sector: "Design software", country: "US", location: "USA",
    logo: "/assets/clients/logo_design.png",
    blurb: "High-authority links for an online logo maker.",
  },
  {
    key: "canvas-prints", name: "The Canvas Prints", sector: "E-commerce", country: "UK", location: "United Kingdom",
    logo: "/assets/clients/canvas_prints.png",
    blurb: "SEO and link building.",
  },
  {
    key: "qaleen", name: "Qaleen", sector: "Home goods · Rugs", country: "PK", location: "Pakistan",
    logo: "/assets/clients/qaleen.png",
    blurb: "SEO strategy and links for an online rug store.",
  },
  {
    key: "kajal-london", name: "Kajal London", sector: "Fashion · Eyewear", country: "UK", location: "United Kingdom",
    logo: "/assets/clients/kajal_london.png",
    blurb: "Digital marketing plan for a vintage eyewear retailer.",
  },
  {
    key: "openclassified", name: "OpenClassified", sector: "SaaS · Classifieds", country: "EU", location: "Spain",
    logo: "/assets/clients/openclassified.png",
    blurb: "Digital marketing plan for open-source classifieds software.",
  },
  {
    key: "mangoman", name: "Mangoman Nutrition", sector: "Health · Nutrition", country: "US", location: "USA",
    logo: "/assets/clients/mangoman.png",
    blurb: "Nutrition and fitness brand founded by Cyrus Khambatta, PhD.",
  },
  {
    key: "sonburst", name: "SonBurst", sector: "Events", country: "US", location: "Nebraska, USA",
    logo: "/assets/clients/sonburst.png",
    blurb: "Event planning, creative and video production company.",
  },
  {
    key: "avidon", name: "Avidon Marketing Group", sector: "Marketing agency", country: "US", location: "Los Angeles, USA",
    logo: "/assets/clients/amg.png",
    blurb: "Agency partner. Content marketing and organic growth.",
  },
  {
    key: "the-brand-crew", name: "The Brand Crew", sector: "Marketing agency", country: "PK", location: "Pakistan",
    logo: "/assets/clients/TBC.png",
    blurb: "Agency partner. Work for beauty and financial brands.",
  },
  {
    key: "link-caffeine", name: "Link Caffeine", sector: "Marketing agency · SEO", country: "US", location: "Texas, USA",
    logo: "/assets/clients/link_caffeine.png",
    blurb: "Agency partner. SEO and content for one of their clients.",
  },
  {
    key: "precision-brands", name: "Precision Brands", sector: "Marketing agency", country: "US", location: "New York, USA",
    logo: "/assets/clients/precision_brands.png",
    blurb: "Agency partner. Journalist outreach for one of their clients.",
  },
];
