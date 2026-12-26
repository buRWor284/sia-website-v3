// Resource library data — types + CONTENT + RESOURCE_COUNT.
// Extracted from ResourcesClientShell.tsx (2026-08-10) so light consumers
// (e.g. the homepage's "N TOTAL IN THE LIBRARY" link) can import the count
// without pulling the whole client shell into their bundle.

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export type ContentType =
  | "kit"
  | "tool"
  | "radar"
  | "quiz"
  | "playbook"
  | "guide"
  | "infographic"
  | "video";

export type TopicKey =
  | "pr"
  | "seo"
  | "backlinks"
  | "content-marketing"
  | "personal-branding"
  | "writing"
  | "strategy"
  | "neuromarketing"
  | "saudi-arabia";

export interface ContentBase {
  id: string;
  type: ContentType;
  /** A second type this item is also listed and counted under. The total still
   *  counts it once. */
  alsoType?: ContentType;
  badge: string;
  topics: TopicKey[];
  title: string;
  y: string;
  updated?: string;
  private?: boolean;
  beta?: boolean;
  underReview?: boolean;
  /** Older work: listed in the Archive at the bottom of /resources. */
  archive?: boolean;
  /** Listed, but the tool itself cannot be used yet, so it is left out of every count. */
  notOpenYet?: boolean;
  /** Small status tag on the card. The item stays clickable. */
  note?: string;
  hook: string;
}

export interface InteractiveContent extends ContentBase {
  type: "kit" | "tool" | "radar" | "quiz";
  sub: string;
  blurb: string;
  href: string;
  comingSoon?: boolean;
  newsHeadline: string;
  newsDeck: string;
  cta: string;
}

export interface PlaybookContent extends ContentBase {
  type: "playbook";
  no: string;
  sub: string;
  blurb: string;
  slug: string;
  wc: string;
  read: string;
  newsHeadline: string;
  newsDeck: string;
}

export interface GuideContent extends ContentBase {
  type: "guide";
  slug?: string;
  cat?: string;
  external?: boolean;
  href?: string;
  newsHeadline: string;
  newsDeck: string;
}

export interface InfographicContent extends ContentBase {
  type: "infographic";
  blurb: string;
  href: string;
  newsHeadline: string;
  newsDeck: string;
}

export interface VideoContent extends ContentBase {
  type: "video";
  blurb: string;
  youtubeId: string;
  /** Overrides the single-video link, e.g. for a playlist. */
  href?: string;
  newsHeadline: string;
  newsDeck: string;
}

export type ContentItem =
  | InteractiveContent
  | PlaybookContent
  | GuideContent
  | InfographicContent
  | VideoContent;

// ─────────────────────────────────────────────────────────────────────────────
// CONTENT DATA
// ─────────────────────────────────────────────────────────────────────────────

export const CONTENT: ContentItem[] = [
  // ── VIDEOS ───────────────────────────────────────────────────────────────
  {
    id: "video-pressiq-explainer",
    type: "video",
    badge: "Video",
    topics: ["pr", "personal-branding", "neuromarketing"],
    title: "How PressIQ Works",
    blurb:
      "A 4-minute walkthrough of PressIQ — how the 32-point scoring engine works, what the 7 dimensions measure, and how to use the Top Fixes tab to rewrite before you send.",
    youtubeId: "HaXSuks2l54",
    y: "2026",
    newsHeadline: "PressIQ Explainer",
    newsDeck: "A 4-minute walkthrough of how PressIQ scores a pitch",
    hook: "Watch it score a pitch in real time",
  },
  {
    id: "video-emos-tools",
    type: "video",
    badge: "Video Playlist",
    topics: ["pr", "strategy"],
    title: "EMOS Tools Explained",
    blurb:
      "Six videos, one for each tool: SignalIQ, AssetIQ, FactCheckIQ, JournoCollabIQ, PressIQ and CoverageIQ.",
    youtubeId: "",
    href: "https://www.youtube.com/playlist?list=PLG2yuHGf_ZNY",
    y: "2026",
    newsHeadline: "Tool Explainers",
    newsDeck: "Six videos, one for each EMOS tool, from finding the story to tracking the coverage",
    hook: "See how each tool works",
  },
  {
    id: "video-inbound-course-urdu",
    type: "video",
    badge: "Free Course · In Urdu",
    topics: ["content-marketing", "seo", "strategy"],
    title: "Inbound Marketing Course (in Urdu)",
    blurb:
      "Five live sessions, ten hours in all, taught in Urdu to the students of IDM Pakistan in 2018. Free on YouTube.",
    youtubeId: "",
    href: "https://www.youtube.com/playlist?list=PLY3hQIOPokOPlMnsJ_GqCIsAlaipM5j7j",
    y: "2018",
    newsHeadline: "Ten Hours, in Urdu",
    newsDeck: "Ten hours of live inbound marketing classes, in Urdu, from 2018",
    hook: "A full course, free, in Urdu",
  },
  // ── TOOLS ────────────────────────────────────────────────────────────────
  {
    id: "tool-pressiq",
    type: "tool",
    badge: "Interactive Tool",
    beta: true,
    topics: ["pr", "personal-branding", "neuromarketing"],
    title: "PressIQ: Journalist Pitch Score",
    sub: "Will a journalist actually paste your pitch in?",
    blurb:
      "Paste a HARO, Qwoted, or Featured pitch and score it against a 32-point system and the EMOS framework — storytelling, neuromarketing, and authority — with the three fixes that move it most. Backed by published journalist research.",
    href: "/tools/pressiq",
    y: "2026",
    newsHeadline: "The Pitch Desk",
    newsDeck: "Score your media pitch on a 32-point system and see the three fixes that matter most",
    cta: "Score a Pitch",
    hook: "Score your pitch in under 60 seconds",
  },
  {
    id: "tool-signaliq",
    type: "tool",
    badge: "Interactive Tool",
    beta: true,
    topics: ["pr", "strategy", "neuromarketing"],
    title: "SignalIQ: Proactive PR Radar",
    sub: "See the story before it breaks, then pitch it first.",
    blurb:
      "Scans open, primary-source signals — SEC filings, research preprints, and search, forum, and news-coverage data — and ranks the stories rising fastest before the press catches up, then drafts the brief, the pitch angle, and who to send it to.",
    href: "/tools/signaliq",
    y: "2026",
    newsHeadline: "The Foresight Desk",
    newsDeck: "Find the story before the press does. Built on press data in 13 languages; the tool covers English topics for now",
    cta: "Find a Story",
    hook: "Find the story the press hasn't filed yet",
  },

  {
    id: "tool-journocollabiq",
    type: "tool",
    badge: "Interactive Tool",
    beta: true,
    topics: ["pr", "strategy"],
    title: "JournoCollabIQ: Journalist Beat Matcher",
    sub: "Find the reporters most likely to cover your story.",
    blurb:
      "Enter your business, beat, and story angle — JournoCollabIQ surfaces the journalists who actively cover your topic, scores their fit, and drafts a tailored pitch angle for each. Built on the same EMOS logic as PressIQ.",
    href: "/tools/journocollabiq",
    y: "2026",
    newsHeadline: "The Media List",
    newsDeck: "Find the journalists who cover your topic, with a pitch angle for each one",
    cta: "Find Journalists",
    hook: "Find the reporter before your rivals do",
  },

  {
    id: "tool-earned-media-radar",
    type: "radar",
    badge: "Live Radar",
    beta: true,
    topics: ["pr", "seo", "strategy"],
    title: "Earned Media Radar: Live Coverage Map",
    sub: "See which PR, earned-media, SEO, and GEO beats are heating up right now.",
    blurb:
      "A live radar of press-coverage momentum across the beats that matter, built on the same SignalIQ data that powers the pipeline. Filter by lens to see what's saturated and what's still ownable.",
    href: "/earned-media-radar",
    y: "2026",
    newsHeadline: "The Coverage Radar",
    newsDeck: "See which PR, SEO and AI search topics are gaining or losing press coverage",
    cta: "Open the Radar",
    hook: "See what's heating up before it saturates",
  },

  {
    id: "tool-founder-movers",
    type: "radar",
    badge: "Live Radar",
    beta: true,
    topics: ["pr", "strategy", "personal-branding"],
    title: "Founder Movers: Weekly Topic Rankings",
    sub: "Which founder and Series-A topics are gaining press momentum this week.",
    blurb:
      "Weekly rankings of founder and Series-A topics by press-coverage change, powered by SignalIQ. See what's heating up, what's cooling down, and what's spiking today versus normal, so you pitch into rising attention instead of a saturated narrative.",
    href: "/founder-movers",
    y: "2026",
    newsHeadline: "The Founder Leaderboard",
    newsDeck: "Which founder topics gained or lost press coverage this week",
    cta: "See This Week's Movers",
    hook: "Founders who compound attention are early, not louder",
  },

  {
    id: "radar-ksa-tourism",
    type: "radar",
    badge: "Live Radar",
    topics: ["pr", "strategy", "saudi-arabia"],
    title: "KSA Tourism & Hospitality Radar",
    sub: "What is moving in Saudi tourism now, and which narratives are still under-claimed.",
    blurb:
      "28 sourced signals on Saudi tourism: giga-projects, mega-events, hospitality and aviation, and faith travel. Curated from official statistics and named industry reports, wired to live press-coverage data via SignalIQ.",
    href: "/ksa-tourism-radar",
    y: "2026",
    newsHeadline: "The Saudi Desk",
    newsDeck: "28 sourced signals on Saudi tourism, matched with live press coverage",
    cta: "Open the Radar",
    hook: "The 2030 story, tracked before it saturates",
  },

  {
    id: "radar-ksa-retail",
    type: "radar",
    badge: "Live Radar",
    topics: ["pr", "strategy", "saudi-arabia"],
    title: "KSA Retail & Consumer Radar",
    sub: "A consumer economy approaching $294B, and where English coverage stays thin.",
    blurb:
      "25 sourced signals on Saudi Arabia's consumer economy: e-commerce and delivery, retail groups and brands, lifestyle retail, and the macro picture. Curated from official statistics and named reports, wired to live press-coverage data via SignalIQ.",
    href: "/ksa-retail-radar",
    y: "2026",
    newsHeadline: "The Consumer Desk",
    newsDeck: "25 sourced signals on Saudi shopping, brands and delivery, matched with live press coverage",
    cta: "Open the Radar",
    hook: "The whitespace market, mapped before the desks arrive",
  },

  {
    id: "radar-ksa-culture",
    type: "radar",
    badge: "Radar",
    topics: ["pr", "strategy", "saudi-arabia"],
    title: "KSA Culture Radar",
    sub: "Saudi sport and entertainment, in the English and Arabic press.",
    blurb:
      "Ten Saudi sport and entertainment topics compared in the English and Arabic press, with sourced facts, search interest and what each one means for a brand. A dated snapshot, September to December 2026.",
    href: "/ksa-culture-radar",
    y: "2026",
    newsHeadline: "The Culture Desk",
    newsDeck: "Saudi sport and entertainment compared in the English and Arabic press. Football is an Arabic story; Formula 1 is an English one",
    cta: "Open the Radar",
    hook: "The home story and the export story, side by side",
  },

  {
    id: "radar-ksa-arabic",
    type: "radar",
    badge: "Radars in Arabic",
    topics: ["pr", "strategy", "saudi-arabia"],
    title: "The Saudi Radars in Arabic",
    sub: "The tourism and retail radars, in Arabic.",
    blurb: "Arabic editions of the KSA Tourism and KSA Retail radars.",
    href: "/ar",
    y: "2026",
    newsHeadline: "The Arabic Desk",
    newsDeck: "The tourism and retail radars, in Arabic",
    cta: "Open in Arabic",
    hook: "رادارات السوق السعودية",
  },

  {
    id: "tool-coverageiq",
    type: "tool",
    badge: "Interactive Tool",
    topics: ["pr"],
    title: "CoverageIQ: Pitch Tracker",
    sub: "Every pitch, reply and placement in one place.",
    blurb: "Log every pitch, follow-up and outcome, and see what turns into coverage.",
    href: "/tools/coverageiq",
    y: "2026",
    newsHeadline: "The Results Desk",
    newsDeck: "Log every pitch, follow-up and result, and see what turns into coverage",
    cta: "Track Your Pitches",
    hook: "Know which pitches turned into coverage",
  },

  {
    id: "tool-assetiq",
    type: "tool",
    badge: "Platform Tool",
    note: "Part of the paid EMOS Platform",
    topics: ["pr", "content-marketing"],
    title: "AssetIQ: Content Asset Builder",
    sub: "Turn a story into something worth citing.",
    blurb: "Turns a SignalIQ story into a content asset pack: a report, calculator or quiz.",
    href: "/tools/assetiq",
    y: "2026",
    newsHeadline: "The Asset Desk",
    newsDeck: "Turn a SignalIQ story into a report, calculator or quiz worth citing",
    cta: "See How It Works",
    hook: "Give journalists something to cite",
  },

  {
    id: "tool-factcheckiq",
    type: "tool",
    badge: "Platform Tool",
    note: "Coming soon",
    notOpenYet: true,
    topics: ["pr", "content-marketing"],
    title: "FactCheckIQ: Claim Checker",
    sub: "Check every claim before a journalist does.",
    blurb: "Runs the claims in a draft through ten checks and grades each one. Not open yet; the page shows how it works.",
    href: "/tools/factcheckiq",
    y: "2026",
    newsHeadline: "The Fact Desk",
    newsDeck: "Check every claim in a draft before a journalist does",
    cta: "See How It Works",
    hook: "Catch the made up statistic before your reader does",
  },

  {
    id: "tool-ai-visibility-checker",
    type: "tool",
    badge: "Chrome Extension",
    note: "Coming soon · early access open",
    notOpenYet: true,
    topics: ["seo", "pr"],
    title: "AI Visibility Checker",
    sub: "Can AI see your website?",
    blurb: "A Chrome extension that checks whether ChatGPT, Claude, Perplexity and Gemini can see a website. Not in the Chrome Web Store yet.",
    href: "/ai-visibility",
    y: "2026",
    newsHeadline: "The AI Desk",
    newsDeck: "Check whether ChatGPT, Claude, Perplexity and Gemini can see your website",
    cta: "Get Early Access",
    hook: "Can AI see your website?",
  },

  // ── CALCULATORS ─────────────────────────────────────────────────────────
  {
    id: "calc-authority",
    type: "tool",
    badge: "Calculator",
    beta: true,
    topics: ["pr", "strategy"],
    title: "SIA Authority ROI Calculator",
    sub: "Renting credibility vs. owning it. The real numbers.",
    blurb:
      "What do agency retainers, bought links, and sponsored placements actually cost over a year? Calculate your ROI versus owning authority through earned media.",
    href: "/tools/authority-calculator",
    y: "2025",
    newsHeadline: "Renting vs. Owning",
    newsDeck: "Compare a year of agency retainers, bought links and sponsored posts with earning coverage yourself",
    cta: "Run the Calculator",
    hook: "Renting credibility costs more than you think",
  },

  // ── KITS ────────────────────────────────────────────────────────────────
  {
    id: "kit-journo",
    type: "infographic",
    badge: "Interactive Kit",
    beta: true,
    topics: ["pr", "seo"],
    title: "The Journo Outreach Checklist",
    blurb:
      "The SIA system for HARO, Qwoted, Source of Sources, Featured, and Help a B2B Writer — with copy-clip snippets, a progress meter, and print mode.",
    href: "/infographics/journo-outreach-checklist",
    y: "2026",
    newsHeadline: "Pitch Perfect",
    newsDeck: "Seven steps for answering journalist requests on HARO, Qwoted and similar sites",
    hook: "Seven steps most founders quietly skip",
  },

  {
    id: "tool-collabiq",
    type: "tool",
    badge: "Interactive Tool",
    beta: true,
    topics: ["backlinks", "seo", "strategy"],
    title: "PartnerCollabIQ: Partnership Intelligence Tool",
    sub: "Find co-marketing and distribution opportunities by industry.",
    blurb:
      "Surface co-marketing allies, content collaborators, referral networks, and distribution partners — with qualification scoring and outreach templates. 15+ industries mapped.",
    href: "/tools/partnercollabiq",
    y: "2026",
    newsHeadline: "The Partnership Desk",
    newsDeck: "Find co-marketing, distribution and link partners in your industry",
    cta: "Use the Tool",
    hook: "Your best partner hasn't heard of you yet",
  },

  // ── QUIZZES ─────────────────────────────────────────────────────────────
  {
    id: "quiz-founder-press",
    type: "quiz",
    badge: "Score Quiz",
    private: true,
    topics: ["pr", "personal-branding"],
    title: "Founder Press Readiness Score",
    sub: "How press-ready is your personal brand?",
    blurb:
      "Eight dimensions. Five minutes. Coverage volume, media relationships, narrative clarity, spokesperson readiness — scored with prescriptions for each gap.",
    href: "/tools/founder-press-score",
    comingSoon: true,
    y: "2026",
    newsHeadline: "Your Press Score",
    newsDeck: "Eight dimensions of founder media readiness, scored and prescribed",
    cta: "Take the Quiz",
    hook: "How press-ready is your brand, really",
  },
  {
    id: "kit-writing",
    archive: true,
    type: "infographic",
    badge: "Interactive Kit",
    topics: ["writing", "content-marketing"],
    title: "Top 11 Scientific Benefits of Writing",
    blurb:
      "Reduced anxiety, stronger memory, sharper thinking — the science of writing as a daily practice. Each finding paired with a study and something you can do this week.",
    href: "/infographics/writing-benefits",
    y: "2019",
    updated: "2026",
    newsHeadline: "Writing Is Medicine",
    newsDeck: "Eleven benefits of a writing habit, each paired with a study",
    hook: "Science says writing rewires the brain",
  },
  {
    id: "quiz-personal-brand",
    type: "quiz",
    badge: "Brand Quiz",
    private: true,
    topics: ["personal-branding", "content-marketing"],
    title: "Personal Brand Strength Quiz",
    sub: "The five-pillar brand assessment.",
    blurb:
      "Niche clarity, content consistency, audience trust, online visibility, storytelling — assess across five pillars and receive a personalised prescription.",
    href: "/tools/personal-brand-quiz",
    comingSoon: true,
    y: "2026",
    newsHeadline: "Who Are You, Really?",
    newsDeck: "A five-pillar personal brand assessment for founders and builders",
    cta: "Take the Quiz",
    hook: "Five pillars. Which one is your weak spot",
  },

  // ── PLAYBOOKS ────────────────────────────────────────────────────────────
  {
    id: "play-personal-branding",
    type: "playbook",
    badge: "101 Series",
    no: "01",
    topics: ["personal-branding", "content-marketing"],
    title: "Personal Branding 101",
    sub: "How to brand yourself for success.",
    blurb:
      "Five pillars: clarity, consistency, content, community, credibility. A complete guide to building a personal brand that opens doors. Updated for 2021.",
    slug: "personal-branding",
    wc: "~6,000 words",
    read: "24 min",
    y: "2021",
    newsHeadline: "The Authority Playbook",
    newsDeck: "The five parts of a personal brand: clarity, consistency, content, community and credibility",
    hook: "Most founders get this completely wrong",
  },
  {
    id: "play-storytelling",
    type: "playbook",
    badge: "101 Series",
    no: "02",
    topics: ["content-marketing", "strategy"],
    title: "Storytelling 101",
    sub: "Elevate your brand through narrative.",
    blurb:
      "The neurological case for stories, the hero's journey applied to brand narrative, and practical frameworks for content, decks, and pitches.",
    slug: "storytelling",
    wc: "~5,500 words",
    read: "21 min",
    y: "2020",
    newsHeadline: "The Narrative Framework",
    newsDeck: "How to use story structure in your content, decks and pitches",
    hook: "The structure that makes every message stick",
  },
  {
    id: "play-neuromarketing",
    type: "playbook",
    badge: "101 Series",
    no: "03",
    topics: ["neuromarketing", "strategy"],
    title: "Neuromarketing 101",
    sub: "What it is and how it actually works.",
    blurb:
      "Anchoring, the power of free, loss aversion, social proof, the decoy effect. Red Bull, Porsche, Coke vs. Pepsi. Real research, practical applications.",
    slug: "neuromarketing",
    wc: "~3,200 words",
    read: "13 min",
    y: "2020",
    newsHeadline: "The Persuasion Code",
    newsDeck: "How anchoring, loss aversion and social proof shape what people buy",
    hook: "Your brain decides long before you do",
  },

  // ── GUIDES ───────────────────────────────────────────────────────────────
  {
    id: "art-writing-tips",
    archive: true,
    type: "guide",
    badge: "Guide",
    topics: ["writing", "content-marketing"],
    title: "100+ Writing Tips to Become a Great Writer",
    slug: "writing-tips",
    cat: "Craft",
    y: "2016",
    updated: "2022",
    newsHeadline: "The Writer's Rulebook",
    newsDeck: "More than 100 practical writing tips, in one place",
    hook: "100 tips. One place. No filler",
  },
  {
    id: "art-digital-tools",
    type: "guide",
    badge: "Guide",
    topics: ["writing", "content-marketing"],
    title: "6 Must-Have Digital Tools for Writers",
    slug: "digital-tools-writers-editors",
    cat: "Tools",
    y: "2020",
    external: true,
    private: true,
    newsHeadline: "Tools of the Trade",
    newsDeck: "Six digital tools that make writing faster and sharper",
    hook: "Six tools that make sharper writers faster",
  },
  {
    id: "art-analytics",
    type: "guide",
    badge: "Guide",
    topics: ["seo", "content-marketing"],
    title: "5 Google Analytics Metrics for Content Marketers",
    slug: "google-analytics-content-marketing",
    cat: "Measurement",
    y: "2020",
    external: true,
    private: true,
    newsHeadline: "Read the Numbers",
    newsDeck: "The five analytics signals that tell you if your content is working",
    hook: "Five numbers that reveal if content is working",
  },
  {
    id: "art-ecommerce",
    type: "guide",
    badge: "Guide",
    topics: ["strategy", "content-marketing"],
    title: "How To Maximize eCommerce Conversions",
    slug: "maximize-ecommerce-conversions-using-product-discovery",
    cat: "Strategy",
    y: "—",
    external: true,
    private: true,
    newsHeadline: "The Conversion Code",
    newsDeck: "How product discovery turns browsers into buyers",
    hook: "The product discovery trick that converts browsers",
  },
  {
    id: "guide-bing-seo-2026",
    type: "guide",
    alsoType: "infographic",
    badge: "Guide + Infographic",
    topics: ["seo", "pr", "strategy"],
    title: "How to Win on Bing and the AI Answer Engines It Feeds",
    href: "/infographics/bing-seo",
    y: "2026",
    newsHeadline: "The Bing Desk",
    newsDeck: "The 2026 field guide to Bing SEO and AI search visibility",
    hook: "The search engine quietly running AI answers",
  },
  {
    id: "guide-bing-seo-2015",
    archive: true,
    type: "infographic",
    badge: "Archive · Infographic",
    topics: ["seo"],
    title: "Bing SEO Infographic: The 2015 Original",
    blurb: "The original 2015 Bing SEO infographic, with the guide it came from.",
    href: "/infographics/bing-seo-2015",
    y: "2015",
    updated: "2021",
    newsHeadline: "The Archive",
    newsDeck: "The original 2015 Bing SEO infographic, faithfully restored",
    hook: "The 2015 rules that still hold today",
  },

  // ── INFOGRAPHICS ─────────────────────────────────────────────────────────
  {
    id: "ig-authority-flywheel",
    type: "infographic",
    badge: "Interactive Infographic",
    topics: ["pr", "strategy", "personal-branding"],
    title: "The Authority Flywheel",
    blurb:
      "Six compounding returns of earned media in one interactive model: reputation, visibility, conversions, brand equity, magnetism, and liberty, and why each turn of the wheel makes the next one easier.",
    href: "/resources/authority-flywheel",
    y: "2026",
    newsHeadline: "The Compounding Machine",
    newsDeck: "Why earned media keeps paying long after the story runs",
    hook: "Press begets press. Here is the mechanism",
  },
  {
    id: "ve-hubstaff",
    type: "infographic",
    badge: "Infographic",
    topics: ["strategy"],
    underReview: true,
    title: "Managing Remote Teams with HubStaff",
    blurb:
      "Time tracking, trust, and async communication across distributed teams. Originally produced in partnership with HubStaff.",
    href: "https://syedirfanajmal.com/managing-remote-teams-with-hubstaff-time-tracking/",
    y: "2016",
    updated: "2021",
    newsHeadline: "The Great Dispersal",
    newsDeck: "Data on where work went and what it cost everyone",
    hook: "Data on where work went and what it cost",
  },
  {
    id: "ve-writing-habits",
    type: "infographic",
    badge: "Infographic",
    topics: ["writing"],
    title: "How to Form Writing Habits for Success",
    blurb:
      "The science of habit formation applied to a daily writing practice — cues, routines, rewards, and the research behind each.",
    href: "https://syedirfanajmal.com/form-writing-habits-success-infographic/",
    y: "—",
    underReview: true,
    newsHeadline: "Rituals of the Masters",
    newsDeck: "The daily habits that made Hemingway, King, and Didion",
    hook: "Habits that made Hemingway, King, and Didion",
  },
  {
    id: "ve-content-ideas",
    type: "infographic",
    badge: "Infographic",
    topics: ["content-marketing", "strategy"],
    underReview: true,
    title: "Getting Content Ideas from Your Customers",
    blurb:
      "Listening systems, surveys, and social mining — how to extract an endless editorial calendar from the people already talking to your business.",
    href: "https://syedirfanajmal.com/content-ideas-from-customers-infographic/",
    y: "—",
    newsHeadline: "The Voice in the Reviews",
    newsDeck: "Mining your audience for content angles that convert",
    hook: "Your audience is writing your editorial calendar",
  },
];

// What visitors can actually open. Items marked private or underReview stay in
// CONTENT for later, but are not listed or counted anywhere on the site.
export const LIVE_CONTENT: ContentItem[] = CONTENT.filter((c) => !c.private && !c.underReview);

/** True for an item's main type and for its second one, if it has one. */
export const isOfType = (c: ContentItem, type: ContentType): boolean => c.type === type || c.alsoType === type;

// Single source of truth for the count on /resources and the homepage.
export const countOpen = (items: ContentItem[]): number => items.filter((c) => !c.notOpenYet).length;
export const RESOURCE_COUNT = countOpen(LIVE_CONTENT);

// Order of the "Built in 2026" cards on /resources. A new 2026 tool, radar or
// video that is not named here still shows, after these.
export const BUILT_ORDER = [
  "radar-ksa-tourism", "radar-ksa-retail", "radar-ksa-culture", "radar-ksa-arabic",
  "tool-signaliq", "tool-pressiq", "tool-journocollabiq",
  "tool-earned-media-radar", "tool-founder-movers", "video-emos-tools",
  "tool-coverageiq", "tool-assetiq", "tool-factcheckiq", "tool-ai-visibility-checker",
  "tool-collabiq", "video-pressiq-explainer",
];

// "Start here" row at the top of the unfiltered /resources view: one item of
// each type, chosen by hand. These are not repeated further down the page.
export const START_HERE: { type: ContentType; id: string }[] = [
  { type: "radar", id: "radar-ksa-culture" },
  { type: "tool", id: "tool-pressiq" },
  { type: "guide", id: "guide-bing-seo-2026" },
  { type: "infographic", id: "ig-authority-flywheel" },
  { type: "playbook", id: "play-personal-branding" },
  { type: "video", id: "video-emos-tools" },
];

// Tools Irfan built for his own work. Shown on /tools only and left out of
// CONTENT on purpose: visitors cannot open them yet, so they must not add to
// RESOURCE_COUNT. When one opens, give it a page and move it into CONTENT.
export const OWN_TOOLS: { id: string; badge: string; name: string; benefit: string; blurb: string; note: string; ready: boolean }[] = [
  { id: "own-seeniq", badge: "AI answer tracker", name: "SeenIQ", benefit: "See if AI recommends you or a rival.", blurb: "Asks ChatGPT, Gemini and Google AI Mode your buyers\u2019 questions, in English or Arabic, and records who gets named.", note: "Available with client projects", ready: true },
  { id: "own-showiq", badge: "Video maker", name: "ShowIQ", benefit: "Turn a written post into a video.", blurb: "Makes an animated, on-brand LinkedIn video from a short brief, in English or Arabic.", note: "Available with client projects", ready: true },
  { id: "own-botreadiq", badge: "PDF converter", name: "BotReadIQ", benefit: "Save your ChatGPT and Claude limits for real work.", blurb: "Turns a whole folder of PDFs into clean text for AI, then checks each one for missed lines.", note: "Coming soon", ready: false },
  { id: "own-read-receipts", badge: "Gmail extension", name: "SIA Read Receipts", benefit: "Know which emails to follow up.", blurb: "Logs opens and link clicks from Gmail in a Google Sheet.", note: "Coming soon", ready: false },
];
