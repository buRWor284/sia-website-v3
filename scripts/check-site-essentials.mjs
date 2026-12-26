/**
 * Site essentials check. Runs automatically before every `npm run build`
 * ("prebuild" in package.json), on the Mac and on Vercel. If it fails, the
 * build stops, nothing deploys, and the live site stays as it was.
 *
 * Why: on 28 Nov 2026 (3766499) old copies of six core files were committed
 * by accident. Booking calendars, structured data, the mobile stylesheet and
 * 9 podcast episodes were missing for 26 days and the build still passed.
 *
 * Removing something on purpose? Update its line here in the same commit.
 */
import { readFileSync } from "node:fs";

const CHECKS = [
  ["src/app/layout.tsx", [
    ["app.cal.com/embed/embed.js", "Cal.com code (every booking calendar needs it)"],
    ["application/ld+json", "site-wide structured data for Google and AI tools"],
    ["./mobile-optimization.css", "mobile stylesheet"],
    ["<SiteHeaderConditional", "header that hides itself on EMOS and Arabic pages"],
  ]],
  ["src/app/page.tsx", [
    ["<Colophon", "shared footer"],
    ["/ksa-tourism-radar", "Saudi radars card"],
    ["/speaking/ai-visibility", "main talk link"],
    ['href="/radars"', "links to the tools, radars and resources pages"],
    ['href="/strategy-call"', "booking button link"],
  ]],
  ["src/app/about/page.tsx", [["<PageSchema", "page structured data"], ['canonical: "/about"', "canonical URL"]]],
  ["src/app/gallery/page.tsx", [["<PageSchema", "page structured data"], ['canonical: "/gallery"', "canonical URL"]]],
  ["src/app/resources/page.tsx", [["<PageSchema", "page structured data"], ["GUIDE_COUNT", "automatic guide count"]]],
  ["src/app/tools/page.tsx", [["<PageSchema", "page structured data"], ["<ToolsBrowser", "tool cards"]]],
  ["src/app/radars/page.tsx", [["<PageSchema", "page structured data"], ["<RadarsBrowser", "radar cards"]]],
  ["src/app/podcast/page.tsx", [["<EpisodeIndex", "episode list"], ["Season 4", "season 4"], ["open.spotify.com/show/", "Spotify link"]]],
  ["src/app/strategy-call/page.tsx", [['Cal("inline"', "booking calendar"]]],
  ["src/app/speaking/page.tsx", [["<LazyCalInline", "booking calendar"]]],
  ["src/app/fractional-cmo/page.tsx", [["<LazyCalInline", "booking calendar"], ["<Availability", "automatic CMO quarter label"]]],
];

const problems = [];
for (const [file, needs] of CHECKS) {
  let text;
  try {
    text = readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  } catch {
    problems.push(`${file}: file is missing`);
    continue;
  }
  for (const [marker, what] of needs) {
    if (!text.includes(marker)) problems.push(`${file}: missing ${what}`);
  }
}

if (problems.length) {
  console.error("\nBUILD STOPPED: the site is missing things it should have.\n");
  for (const p of problems) console.error(`  - ${p}`);
  console.error("\nAn old copy of a file may have replaced the current one. Compare it with GitHub before committing.");
  console.error("If the removal was deliberate, update scripts/check-site-essentials.mjs.\n");
  process.exit(1);
}
console.log("Site essentials check passed.");
