// Words on the /tools cards, by id in resources-content.ts: first why someone
// would want it, then how it works. An item with no entry here still shows,
// with its own title and description.
export const CARD_COPY: Record<string, { name?: string; benefit: string; how: string }> = {
  "tool-signaliq": { benefit: "Spot a story before the press does.", how: "Ranks the topics rising fastest in news coverage, company filings and new research." },
  "tool-assetiq": { benefit: "Give journalists something worth linking to.", how: "Turns your story into a report, calculator or quiz." },
  "tool-factcheckiq": { benefit: "Catch a wrong number before a journalist does.", how: "Runs every claim in your draft through ten checks." },
  "tool-journocollabiq": { benefit: "Pitch the right journalists, not a random list.", how: "Finds who covers your topic, scores the fit and suggests an angle for each." },
  "tool-pressiq": { benefit: "Fix a weak pitch before you send it.", how: "Scores it on a 32-point system and shows the three fixes that matter most." },
  "tool-coverageiq": { benefit: "Never lose track of a pitch.", how: "Logs every pitch, follow-up and result in one place." },
  "tool-collabiq": { name: "PartnerCollabIQ", benefit: "Find partners you hadn\u2019t thought of.", how: "Suggests co-marketing, distribution and link partners in your industry." },
  "calc-authority": { name: "Authority ROI Calculator", benefit: "See what renting attention really costs.", how: "Compares a year of agency retainers, bought links and sponsored posts with earning coverage yourself." },
  "tool-ai-visibility-checker": { benefit: "Find out if AI tools can see your website.", how: "Checks ChatGPT, Claude, Perplexity and Gemini." },
  "radar-ksa-tourism": { benefit: "Find a Saudi tourism story with data behind it.", how: "28 sourced signals, matched with live press coverage." },
  "radar-ksa-retail": { benefit: "Find a Saudi retail story with data behind it.", how: "25 sourced signals on shopping, brands and delivery, matched with live press coverage." },
  "radar-ksa-culture": { benefit: "See what the Saudi press covers, in two languages.", how: "Saudi sport and entertainment compared in the English and Arabic press." },
  "radar-ksa-arabic": { benefit: "Share the data with Arabic-speaking teams.", how: "The tourism and retail radars, in Arabic." },
  "tool-earned-media-radar": { name: "Earned Media Radar", benefit: "See which marketing topics are heating up.", how: "Tracks press coverage of PR, SEO and AI search." },
  "tool-founder-movers": { name: "Founder Movers", benefit: "Pitch founder topics while they\u2019re rising.", how: "A weekly list of what gained or lost press coverage." },
};
