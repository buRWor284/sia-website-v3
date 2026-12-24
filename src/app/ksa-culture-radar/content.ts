/**
 * Saudi sport and entertainment in the English and Arabic press.
 * Data and copy for /ksa-culture-radar (was /decoding-saudi). Dated snapshot, refreshed 2026-12-24.
 *
 * SOURCE. Every press count comes from ONE place: the nightly SignalIQ scan,
 * Supabase table `signaliq_daily_counts` (matcher webngrams_v2), which counts
 * COUNT(DISTINCT url) per topic per day.
 *
 * DO NOT mix in audits/culture-scan-60d-en-ar.csv (the September page). That
 * query used COUNT(*), so it counted every MENTION of a phrase, several per
 * article. That is why its figures are higher for the same dates.
 *
 * TO REFRESH: change WINDOW, then re-run for each topic key in `keys`:
 *   select topic, sum(article_count) from signaliq_daily_counts
 *   where day between '<from>' and '<to>' group by topic;
 * The Grand Prix English key is 'saudi arabian grand prix', the official name
 * English papers use. 'saudi grand prix' (the first version of this page) finds
 * about 1 in 19 of those articles and wrongly put Arabic ahead.
 * Every ratio, total, percentage and chart is calculated from these numbers.
 * The prose is a judgement about them, so re-read it after each refresh.
 *
 * House rules: no em or en dashes in copy, no invented figures, every
 * outside fact linked to its source.
 */

export interface SourceLink {
  t: string;
  u: string;
}
const S = (t: string, u: string): SourceLink => ({ t, u });

/** The public name, in one place so a rename is one edit. */
export const PAGE_NAME = "KSA Culture Radar";

export const WINDOW = { from: "2026-09-23", to: "2026-12-23", days: 92, label: "23 Sep to 23 Dec 2026" };
export const TRENDS_END = "23 Dec 2026";
export const TRENDS_LABEL = `Search data ends ${TRENDS_END}`;

export const fmt = (n: number): string => n.toLocaleString("en-US");
/** "2.4" for 828 against 350: the bigger count over the smaller one. */
export const times = (a: number, b: number): string => (Math.max(a, b) / Math.min(a, b)).toFixed(1);
export const pct = (part: number, whole: number): number => Math.round((part / whole) * 100);

export type SignalGroup = "sport" | "entertainment";

export interface Press {
  en: number;
  /** Omitted where no Arabic phrase is tracked. */
  ar?: number;
  /** true once a sample of the Arabic matches was read by hand. */
  arChecked: boolean;
}

/** Articles, both languages, WINDOW.from to WINDOW.to. Pulled 2026-12-24. */
export const PRESS = {
  league: { en: 848, ar: 2337, arChecked: true },
  season: { en: 350, ar: 828, arChecked: true },
  nationalDay: { en: 82, ar: 507, arChecked: true },
  football: { en: 42, ar: 176, arChecked: true },
  esportsWorldCup: { en: 155, ar: 15, arChecked: true },
  cinema: { en: 30, ar: 124, arChecked: true },
  film: { en: 13, ar: 12, arChecked: false },
  motorsport: { en: 22, arChecked: false },
  grandPrix: { en: 96, ar: 10, arChecked: true },
  esports: { en: 12, ar: 5, arChecked: false },
} satisfies Record<string, Press>;

/** Parts of the window quoted in the copy. Same table, same pull. */
const PART = {
  /** Saudi National Day, Arabic, 23 to 30 Sep 2026. */
  nationalDayFirst8: 410,
  /** Saudi football, Arabic, 7 to 13 Dec 2026. */
  footballBusiestWeek: 61,
  /** Arabic phrase "Saudi films" (ar:الأفلام السعودية), whole window. */
  saudiFilmsArabic: 120,
};

export interface CultureSignal {
  id: string;
  name: string;
  ar: string;
  group: SignalGroup;
  /** Too few articles in either language to compare: one row, no card. */
  thin?: boolean;
  press: Press;
  /** What a brand should do with this. The bold lead on the card. */
  forBrands: string;
  /** The sourced facts behind it. */
  facts: string;
  sources: SourceLink[];
  /** A limit the reader needs in order to read the count correctly. */
  note?: string;
}

export const SIGNALS: CultureSignal[] = [
  {
    id: "saudi-pro-league",
    name: "Saudi Pro League",
    ar: "الدوري السعودي",
    group: "sport",
    press: PRESS.league,
    forBrands: `The steadiest story here, and ${pct(PRESS.league.ar, PRESS.league.ar + PRESS.league.en)} percent of it is in Arabic. Treat the league as a weekly Arabic channel built around fixtures and the table, with English as the second edition.`,
    facts:
      "The league is shown by 45 international broadcasters in more than 180 territories. ROSHN shows what a long presence looks like: four seasons as title sponsor, 306 matches in 2025-26 and more than 30 fan activations.",
    sources: [
      S("Saudi Pro League, 16 Sep 2026", "https://www.spl.com.sa/en/news/spl-opens-new-route-to-international-fans-with-innovative-distribution-model"),
      S("ROSHN Group, 21 May 2026", "https://www.roshn.sa/news-and-events/press-releases/article-10"),
    ],
  },
  {
    id: "saudi-football",
    name: "Saudi football",
    ar: "كرة القدم السعودية",
    group: "sport",
    press: PRESS.football,
    forBrands:
      "Club money now has a ceiling. Ask what a partnership does across a full season, not which signing it is attached to, and tell that story in Arabic first.",
    facts:
      "From 2026-27, first-team spending is limited to 75 percent of a club's revenue. Clubs still paid about €497 million in transfer fees last summer, and Al-Hilal alone paid €206 million of it.",
    sources: [
      S("Arab News, Aug 2026", "https://www.arabnews.com/saudi-football/saudi-pro-league-sets-limits-on-clubs-spending-for-season-2654352"),
      S("FootyCap, from Transfermarkt data", "https://footycap.com/blog/saudi-pro-league-spending-summer-2026/"),
    ],
    note: `Small numbers. ${PART.footballBusiestWeek} of the ${PRESS.football.ar} Arabic articles came in one week, 7 to 13 December.`,
  },
  {
    id: "riyadh-season",
    name: "Riyadh Season",
    ar: "موسم الرياض",
    group: "entertainment",
    press: PRESS.season,
    forBrands:
      "This is a home crowd, so meet it in Arabic. In our search data the top Arabic queries are about tickets, booking and opening dates. Be visible there before the gates open.",
    facts:
      "The seventh edition opened on 21 October 2026 and drew more than 1.2 million visitors over the autumn break alone. The sixth closed at 17 million. The fifth holds the record, at 20 million.",
    sources: [
      S("Saudi Gazette, 30 Nov 2026", "https://saudigazette.com.sa/article/666643/saudi-arabia/riyadh-season-draws-over-12-million-visitors-during-autumn-break"),
      S("SPA, 16 Feb 2026", "https://www.spa.gov.sa/en/N2513982"),
      S("SPA, 18 Feb 2025", "https://www.spa.gov.sa/en/N2265408"),
      S("Destination KSA, opening dates", "https://destinationksa.com/en/riyadh-season-2026-guide/"),
    ],
  },
  {
    id: "saudi-national-day",
    name: "Saudi National Day",
    ar: "اليوم الوطني السعودي",
    group: "entertainment",
    press: PRESS.nationalDay,
    forBrands:
      "The widest Arabic lead on this page, and the coverage fades within about a week. Have the Arabic work finished before 23 September.",
    facts:
      "The 96th National Day brought air, sea and land shows across the country, and a five-day programme at Ithra. Al-Baik's remake of its own 1980s National Day advert shows how well a purely local story can work.",
    sources: [
      S("SPA, 19 Sep 2026", "https://www.spa.gov.sa/en/N2680395"),
      S("SPA, 16 Sep 2026", "https://www.spa.gov.sa/en/N2677882"),
      S("Campaign Middle East", "https://campaignme.com/brands-weave-nostalgia-into-saudi-national-day-campaigns/"),
    ],
    note: `Our count starts on National Day itself, which lifts this topic and leaves out the build-up. ${pct(PART.nationalDayFirst8, PRESS.nationalDay.ar)} percent of the Arabic articles came in the first eight days.`,
  },
  {
    id: "esports-world-cup",
    name: "Esports World Cup",
    ar: "كأس العالم للرياضات الإلكترونية",
    group: "entertainment",
    press: PRESS.esportsWorldCup,
    forBrands:
      "Once the event is over, this is an English story. Use it to reach the world. If you need a Saudi audience, plan around the weeks the event is in Riyadh, and confirm the host city before you commit.",
    facts:
      "The 2026 edition moved from Riyadh to Paris, its first outside Saudi Arabia, with a $75 million prize pool. AG.AL won the club title and ended Team Falcons' two-year run. Riyadh is still due to host in 2027.",
    sources: [
      S("The National, 22 May 2026", "https://www.thenationalnews.com/arts-culture/pop-culture/2026/05/22/esports-world-cup-2026-to-move-from-riyadh-to-paris-with-75-million-prize-pool-still-up-for-grabs/"),
      S("Dot Esports, Aug 2026", "https://dotesports.com/general/news/esports-world-cup-2026-championship"),
      S("The Esports Advocate, 10 Dec 2026", "https://esportsadvocate.net/2026/12/esl-pro-league-season-25-saudi-arabia-stockholm/"),
    ],
    note: "This is the quiet part of the year. The event ran in July and August; section 04 compares those months.",
  },
  {
    id: "saudi-cinema",
    name: "Saudi cinemas",
    ar: "السينما السعودية",
    group: "entertainment",
    press: PRESS.cinema,
    forBrands:
      "The Arabic coverage is mostly about cinemas as places, not about Saudi film-making. That points to on-screen advertising and premiere tie-ins, including around Egyptian releases.",
    facts:
      "The Saudi box office passed SAR 1 billion in a year for the first time in 2026. The country now has 70 cinemas and 647 screens across 20 cities, up from none before 2018.",
    sources: [S("Deadline, Dec 2026", "https://deadline.com/2026/12/saudi-box-office-1b-riyals-2026-milestone-1237244097/")],
    note: "In a sample we read in September, most of the Arabic articles were Egyptian outlets reporting how Egyptian films did in Saudi cinemas.",
  },
  {
    id: "saudi-grand-prix",
    name: "Saudi Arabian Grand Prix",
    ar: "جائزة السعودية الكبرى",
    group: "sport",
    press: PRESS.grandPrix,
    forBrands:
      "A global story that happens to be held in Jeddah. English led by a wide margin in both race months we could compare, so use it to reach the world. Do not count on it to reach Saudi readers in Arabic.",
    facts: "The 2026 race was cancelled. Jeddah is due to return on 19 to 21 March 2027.",
    sources: [S("List Magazine, Sep 2026", "https://www.listmag.com/en/see-do/events-entertainment/saudi-arabian-grand-prix-jeddah-corniche-details")],
    note: "Out of season, and Arabic is only ten articles here. Section 04 compares the race months. We count \"Saudi Arabian Grand Prix\", the name English papers use.",
  },
  {
    id: "saudi-film-industry",
    name: "Saudi film industry",
    ar: "صناعة السينما السعودية",
    group: "entertainment",
    thin: true,
    press: PRESS.film,
    forBrands: `Real money, little English coverage. Saudi films took more than SAR 100 million at the 2026 box office. Arabic writers mostly use another phrase, "Saudi films", which appears in ${PART.saudiFilmsArabic} articles over the same dates.`,
    facts: "",
    sources: [S("Deadline, Dec 2026", "https://deadline.com/2026/12/saudi-box-office-1b-riyals-2026-milestone-1237244097/")],
  },
  {
    id: "saudi-motorsport",
    name: "Saudi motorsport",
    ar: "",
    group: "sport",
    thin: true,
    press: PRESS.motorsport,
    forBrands: "The Extreme H World Cup at Qiddiya, planned for October 2026, was postponed to 2027. Watch it for now.",
    facts: "",
    sources: [S("RACER, 26 Oct 2026", "https://racer.com/2026/10/26/extreme-h-postpones-second-world-cup-event")],
  },
  {
    id: "saudi-esports",
    name: "Saudi esports",
    ar: "الرياضات الإلكترونية السعودية",
    group: "entertainment",
    thin: true,
    press: PRESS.esports,
    forBrands: "Almost no coverage outside the World Cup itself. Fold it into that plan.",
    facts: "",
    sources: [],
  },
];

/* ---- The two boxes under the hero ---- */
export const ANCHOR_STAT = {
  label: "Entertainment visitors, 2025",
  val: "89M+",
  sub: "Across 1,690 licensed events, from the General Entertainment Authority's annual report. The audience is large, whatever the press writes.",
  src: [S("SPA, 2 Apr 2026", "https://spa.gov.sa/en/N2551734")],
};

export const CALENDAR = {
  label: "Check the date before you plan",
  lead: "Conflict in the region moved several major events.",
  items: [
    { b: "Esports World Cup:", t: "moved from Riyadh to Paris." },
    { b: "Jeddah Grand Prix:", t: "2026 race cancelled, due back in March 2027." },
    { b: "AFC Asian Cup:", t: "moved from January to December 2027." },
    { b: "Extreme H, Qiddiya:", t: "moved to 2027. Organisers cited logistics." },
  ],
  src: [
    S("The National", "https://www.thenationalnews.com/arts-culture/pop-culture/2026/05/22/esports-world-cup-2026-to-move-from-riyadh-to-paris-with-75-million-prize-pool-still-up-for-grabs/"),
    S("List Magazine", "https://www.listmag.com/en/see-do/events-entertainment/saudi-arabian-grand-prix-jeddah-corniche-details"),
    S("Al Jazeera", "https://www.aljazeera.com/sports/2026/11/3/afc-reschedules-asian-cup-2027-in-saudi-arabia-amid-regional-conflict"),
    S("RACER", "https://racer.com/2026/10/26/extreme-h-postpones-second-world-cup-event"),
  ],
};

/* ---- § 04: does the language follow the event? Same nightly table, full
   calendar months. Only these three topics have history before 23 Sep 2026.
   Riyadh Season = October to February. ---- */
export interface HomeRow {
  event: string;
  when: string;
  where: string;
  home: boolean;
  en: number;
  ar: number;
}
export const HOME_TEST: HomeRow[] = [
  { event: "Esports World Cup", when: "Jul and Aug 2024", where: "Riyadh", home: true, en: 350, ar: 895 },
  { event: "Esports World Cup", when: "Jul and Aug 2025", where: "Riyadh", home: true, en: 392, ar: 623 },
  { event: "Esports World Cup", when: "Jul and Aug 2026", where: "Paris", home: false, en: 360, ar: 285 },
  { event: "Riyadh Season", when: "Oct 2023 to Feb 2024", where: "Riyadh", home: true, en: 1095, ar: 5727 },
  { event: "Riyadh Season", when: "Oct 2024 to Feb 2025", where: "Riyadh", home: true, en: 1867, ar: 3337 },
  { event: "Riyadh Season", when: "Oct 2025 to Feb 2026", where: "Riyadh", home: true, en: 866, ar: 1464 },
  { event: "Riyadh Season", when: "1 Oct to 23 Dec 2026", where: "Riyadh", home: true, en: 327, ar: 786 },
  { event: "Saudi Arabian Grand Prix", when: "Mar 2024", where: "Jeddah", home: true, en: 1666, ar: 168 },
  { event: "Saudi Arabian Grand Prix", when: "Apr 2025", where: "Jeddah", home: true, en: 932, ar: 287 },
];
/** Riyadh Season between editions, March to September. */
const QUIET = { y2024: { en: 1314, ar: 2497 }, y2025: { en: 1045, ar: 863 }, y2026: { en: 376, ar: 395 } };

const ewc = HOME_TEST.filter((r) => r.event === "Esports World Cup");
const gp = HOME_TEST.filter((r) => r.event === "Saudi Arabian Grand Prix");
/** How far a count fell, in percent. */
const drop = (from: number, to: number): number => Math.round((1 - to / from) * 100);

/** Riyadh Season on the same dates each year, 1 October to 23 December. */
const SEASON_AUTUMN = {
  y2023: { en: 647, ar: 2637 },
  y2024: { en: 1077, ar: 2029 },
  y2025: { en: 587, ar: 964 },
  y2026: { en: 327, ar: 786 },
};
/** All 142 Arabic topics SignalIQ has tracked since 2023, same dates, so a fall
 *  in one topic can be told apart from a smaller database. */
const ALL_ARABIC_AUTUMN = { y2023: 162301, y2026: 168972 };
/** Saudi Pro League, Arabic, all 13 Fridays and all 13 Sundays, 23 Sep to 22 Dec 2026. */
const LEAGUE_DAYS = { friday: 511, sunday: 236 };

/* ---- § 01, what stands out. Every figure is calculated from the counts in
   this file. ---- */
export interface Insight {
  val: string;
  unit: string;
  h: string;
  t: string;
  src?: SourceLink[];
}
export const INSIGHTS: Insight[] = [
  {
    val: `${times(gp[0].en, gp[0].ar)}x`,
    unit: "as many English articles as Arabic, Jeddah race month 2024",
    h: "Held in Saudi Arabia does not mean an Arabic story.",
    t: `Formula 1 in Jeddah had ${fmt(gp[0].en)} English articles and ${gp[0].ar} Arabic in March 2024, then ${gp[1].en} and ${gp[1].ar} in April 2025. Riyadh Season, football and National Day run the other way. Our reading: global brands make English news, and home-grown events make Arabic news.`,
  },
  {
    val: `${drop(ewc[1].ar, ewc[2].ar)}%`,
    unit: "fewer Arabic articles on the Esports World Cup, 2025 to 2026",
    h: "The move to Paris barely touched the English coverage.",
    t: `English went from ${ewc[1].en} articles to ${ewc[2].en}, down ${drop(ewc[1].en, ewc[2].en)} percent. Arabic went from ${ewc[1].ar} to ${ewc[2].ar}. Arabic had already fallen the year before, so the move may not be the only cause.`,
  },
  {
    val: `${drop(SEASON_AUTUMN.y2023.ar, SEASON_AUTUMN.y2026.ar)}%`,
    unit: "fewer Arabic articles on Riyadh Season, autumn 2023 to autumn 2026",
    h: "Press coverage is a poor guide to crowds.",
    t: `From 1 October to 23 December, Riyadh Season had ${fmt(SEASON_AUTUMN.y2023.ar)} Arabic articles in 2023, ${fmt(SEASON_AUTUMN.y2024.ar)} in 2024, ${SEASON_AUTUMN.y2025.ar} in 2025 and ${SEASON_AUTUMN.y2026.ar} in 2026. Yet the 2024-25 edition drew a record 20 million visitors. The database did not shrink: Arabic coverage of everything we track rose ${Math.round((ALL_ARABIC_AUTUMN.y2026 / ALL_ARABIC_AUTUMN.y2023 - 1) * 100)} percent over the same dates.`,
    src: [S("SPA, 18 Feb 2025", "https://www.spa.gov.sa/en/N2265408")],
  },
  {
    val: `${PRESS.cinema.en}`,
    unit: "English articles naming Saudi cinema, in 92 days",
    h: "Cinema is big money and small news in English.",
    t: `The Saudi box office passed SAR 1 billion this year. Over the same 92 days the Saudi Pro League had ${PRESS.league.en} English articles. For a brand that wants to be noticed in English, cinema is the less crowded story.`,
    src: [S("Deadline, Dec 2026", "https://deadline.com/2026/12/saudi-box-office-1b-riyals-2026-milestone-1237244097/")],
  },
  {
    val: "Friday",
    unit: "the busiest day for the league in Arabic",
    h: "Football news in Arabic has a weekly rhythm.",
    t: `Fridays brought ${times(LEAGUE_DAYS.friday, LEAGUE_DAYS.sunday)} times as many Arabic league articles as Sundays. Thursday and Saturday are the next busiest. If you publish around the league, be ready by Thursday.`,
  },
];
export const HOME_READ: { b: string; t: string }[] = [
  {
    b: "The home story.",
    t: "Riyadh Season belongs to Arabic. Arabic led in all four editions we could compare, counting the one running now.",
  },
  {
    b: "The export story.",
    t: `Formula 1 belongs to English, even in Jeddah. English led ${times(gp[0].en, gp[0].ar)} to 1 in 2024 and ${times(gp[1].en, gp[1].ar)} to 1 in 2025.`,
  },
  {
    b: "The one that switched.",
    t: `The Esports World Cup had ${times(ewc[0].en, ewc[0].ar)} Arabic articles for each English one in 2024, and ${times(ewc[1].en, ewc[1].ar)} in 2025. In 2026 it went to Paris and English led, ${times(ewc[2].en, ewc[2].ar)} to 1.`,
  },
  {
    b: "What this does not prove.",
    t: `Three events are a pattern and not a rule, and Paris is only one summer. Between seasons, Riyadh Season is less clear: Arabic led ${times(QUIET.y2024.en, QUIET.y2024.ar)} to 1 in 2024, English led ${times(QUIET.y2025.en, QUIET.y2025.ar)} to 1 in 2025, and 2026 was about level.`,
  },
];

/* ---- Google Trends, exported 2026-12-24. Region Saudi Arabia, "Search term",
   1 Sep 2023 to 23 Dec 2026, by month (40 rows). One batch per language, each
   scaled 0 to 100 against its own busiest term, so values never compare across
   languages. Google rescales old values on every export: replace the WHOLE
   series each time, never append. Source files, outside the repo:
   audits/trends-en-2026-12-24.csv, trends-ar-2026-12-24.csv and
   trends-top-searches-2026-12-24.csv. ---- */
export interface TrendSeries {
  enTerm: string;
  en: number[];
  arTerm: string;
  ar: number[];
}
export const TRENDS_MONTHS: string[] = [
  "2023-09", "2023-10", "2023-11", "2023-12", "2024-01", "2024-02", "2024-03", "2024-04", "2024-05", "2024-06", "2024-07", "2024-08", "2024-09", "2024-10", "2024-11", "2024-12", "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12",
];

export const TRENDS: Record<string, TrendSeries> = {
  "saudi-pro-league": {
    enTerm: "Saudi Pro League",
    en: [35, 26, 26, 31, 5, 17, 19, 21, 26, 1, 2, 14, 23, 21, 21, 9, 27, 36, 20, 32, 38, 1, 2, 9, 20, 17, 21, 12, 40, 40, 20, 27, 44, 2, 3, 20, 23, 19, 9, 22],
    arTerm: "الدوري السعودي",
    ar: [100, 87, 84, 93, 10, 42, 45, 48, 56, 4, 4, 26, 40, 39, 46, 20, 59, 80, 53, 70, 86, 4, 4, 22, 42, 38, 41, 22, 94, 85, 44, 53, 77, 4, 5, 41, 51, 41, 23, 47],
  },
  "esports-world-cup": {
    enTerm: "Esports World Cup",
    en: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 5, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
    arTerm: "كأس العالم للرياضات الإلكترونية",
    ar: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  "riyadh-season": {
    enTerm: "Riyadh Season",
    en: [4, 8, 14, 9, 7, 5, 2, 3, 2, 2, 2, 5, 4, 8, 6, 4, 3, 3, 2, 1, 1, 1, 1, 4, 3, 7, 8, 6, 3, 3, 3, 2, 2, 1, 1, 3, 3, 3, 2, 2],
    arTerm: "موسم الرياض",
    ar: [2, 4, 8, 5, 5, 5, 7, 2, 1, 1, 1, 1, 2, 4, 3, 2, 2, 1, 1, 1, 0, 0, 1, 1, 1, 3, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
  },
  "saudi-grand-prix": {
    enTerm: "Saudi Grand Prix",
    en: [0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 1, 0],
    arTerm: "جائزة السعودية الكبرى",
    ar: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  "saudi-national-day": {
    enTerm: "Saudi National Day",
    en: [94, 3, 2, 2, 2, 5, 1, 1, 1, 2, 4, 14, 100, 3, 2, 9, 2, 6, 1, 1, 1, 2, 3, 11, 64, 3, 4, 3, 2, 4, 2, 1, 2, 3, 4, 10, 74, 2, 3, 1],
    arTerm: "اليوم الوطني السعودي",
    ar: [31, 1, 1, 1, 1, 1, 0, 1, 1, 1, 2, 9, 22, 1, 1, 1, 1, 1, 0, 1, 1, 1, 2, 8, 17, 1, 1, 1, 1, 1, 0, 1, 1, 1, 2, 7, 14, 1, 0, 1],
  },
};

/** Peak month for a series: the first month at the series maximum. */
export function trendPeak(vals: number[]): { month: string; val: number } {
  let best = 0;
  for (let i = 1; i < vals.length; i++) if (vals[i] > vals[best]) best = i;
  return { month: TRENDS_MONTHS[best], val: vals[best] };
}
export function trendAvg(vals: number[]): number {
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2024-09" to "Sep 2024". */
export function fmtMonth(ym: string): string {
  const [y, m] = ym.split("-");
  return `${MONTH_NAMES[Number(m) - 1]} ${y}`;
}

/* ---- what people actually search: top related queries from the Trends
   export, same region and range. EN batch for Saudi Pro League, AR batch
   for Riyadh Season; quoted verbatim with their relative interest score
   (100 = the top related query). ---- */
export interface TrendQuery {
  q: string;
  n: number;
}
export const TREND_SEARCHES: Record<string, { lang: "EN" | "AR"; lead: string; queries: TrendQuery[] }> = {
  "saudi-pro-league": {
    lang: "EN",
    lead: "Standings, fixtures and two clubs: ",
    queries: [
      { q: "saudi pro league standings", n: 100 },
      { q: "saudi pro league games", n: 47 },
      { q: "al-nassr", n: 32 },
      { q: "saudi pro league table", n: 29 },
      { q: "al hilal", n: 21 },
    ],
  },
  "riyadh-season": {
    lang: "AR",
    lead: "Tickets, booking and when it opens: ",
    queries: [
      { q: "تذاكر موسم الرياض", n: 79 },
      { q: "موسم الرياض تذاكر", n: 79 },
      { q: "متى موسم الرياض", n: 48 },
      { q: "حجز موسم الرياض", n: 42 },
    ],
  },
};

/* ---- § 05, what people search. Ends on TRENDS_END. ---- */
const leagueTrend = TRENDS["saudi-pro-league"];
export const SEARCH_READ = {
  points: [
    {
      b: "National Day is one sharp spike.",
      t: "Searches jump every September in both languages, then fall back to almost nothing. Arabic searches have been lower every September since 2023, while English searches rose again this year.",
    },
    {
      b: "The league is searched almost all year.",
      t: `The Arabic phrase averages ${Math.round(trendAvg(leagueTrend.ar))} out of 100 across the period. It drops sharply in June and July, when there are no fixtures.`,
    },
    {
      b: "Riyadh Season searches are about getting in.",
      t: "The top Arabic queries are tickets, booking and when it opens. So far this season, searches for the name are at their lowest of the four seasons we can compare. The data does not say why.",
    },
  ],
  how: "Each line is scored from 0 to 100 against the busiest term in its own language. Compare the shape of the two lines, never their height. December 2026 is a part month.",
  gap: "The Esports World Cup and Grand Prix show almost no searches in either language. People probably search for them under other names, so read those two as unknown.",
  src: [S("Google Trends, Saudi Arabia, Sep 2023 to 23 Dec 2026", "https://trends.google.com/trends/explore?geo=SA&date=2023-09-01%202026-12-23&q=Saudi%20Pro%20League,Esports%20World%20Cup,Riyadh%20Season,Saudi%20Grand%20Prix,Saudi%20National%20Day")],
};

/* ---- § 06, how to read the numbers ---- */
export const HOW_TO_READ: { h: string; t: string }[] = [
  {
    h: "What is counted",
    t: `News articles that contain the exact topic name, from ${WINDOW.label}, ${WINDOW.days} days. An article counts once a day for each topic it mentions, so one that covers two topics appears under both.`,
  },
  {
    h: "Arabic does not only mean Saudi",
    t: "The Arabic count includes outlets in Egypt and across the region. It shows the language of the story, not the nationality of the reader.",
  },
  {
    h: "English starts with an advantage",
    t: "The database holds far more English text than Arabic, about 16 times as much on the day we measured it in September. Where Arabic still leads, the lead means more.",
  },
  {
    h: "Exact names miss some articles",
    t: "The choice of name matters. English papers write \"Saudi Arabian Grand Prix\", so that is the name we count. A story that says only \"Roshn Saudi League\" is not in the Saudi Pro League count. Treat every figure as a sample of the coverage, not all of it.",
  },
  {
    h: "Two phrases are not checked yet",
    t: "We read samples of the Arabic matches to confirm they are on topic. Saudi film industry and Saudi esports have not had that check. Saudi motorsport has no Arabic phrase.",
  },
  {
    h: "This is a snapshot",
    t: `The figures were taken on 24 December 2026 and do not update by themselves. ${TRENDS_LABEL}.`,
  },
];

/* ---- § 07, what to do with it ---- */
export const CLOSING = {
  label: "What to do with this",
  points: [
    "Ask whose story it is before you pick a language. For home-grown events such as Riyadh Season, National Day and the league, write the Arabic first. For a global brand such as Formula 1, expect the bigger story in English, even when it is in Jeddah.",
    "Work to the moment. National Day coverage fades in about a week, Riyadh Season searches are about tickets and opening dates, and the league gives you a reason to publish every week.",
    "Use English for the export story: global sports, events abroad and international partners. Do not use it to judge what Saudi audiences are reading.",
  ],
};

/* ---- § 08, sources: built from the cards above, so none can be missed ---- */
export const SRC_GROUPS: { h: string; links: SourceLink[] }[] = [
  {
    h: "Facts by topic",
    links: [...SIGNALS.flatMap((s) => s.sources), ...ANCHOR_STAT.src, ...CALENDAR.src].filter(
      (l, i, all) => all.findIndex((x) => x.u === l.u) === i,
    ),
  },
  {
    h: "Press and search data",
    links: [
      S("SignalIQ, the tool behind the press counts", "/tools/signaliq/about"),
      S("GDELT Web News NGrams 3.0, the news database it reads", "https://blog.gdeltproject.org/announcing-the-new-web-news-ngrams-3-0-dataset/"),
      ...SEARCH_READ.src,
    ],
  },
  {
    h: "Related radars",
    links: [S("KSA Tourism Radar", "/ksa-tourism-radar"), S("KSA Retail Radar", "/ksa-retail-radar")],
  },
];
