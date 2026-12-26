// Pictures by id in resources-content.ts. TOOL_MEDIA: the cards on /tools and the
// picker on /resources. `loop` is an animated picture that plays only while a card
// is pointed at. An item with no entry here shows its drawing instead.
// EMOS_COVERS: the six EMOS tools on /tools, drawn to match the SeenIQ, ShowIQ and
// BotReadIQ covers. Sample data, no movement.
export type ToolMedia = { still: string; loop?: string; alt: string; /** A designed cover: on phones it goes on top, full width. */ cover?: boolean };

const pic = (key: string, alt: string): ToolMedia => ({ still: `/assets/tools/${key}-still.webp`, loop: `/assets/tools/${key}.webp`, alt });
const cover = (key: string, alt: string): ToolMedia => ({ still: `/assets/tools/${key}-cover.webp`, alt, cover: true });

export const EMOS_COVERS: Record<string, ToolMedia> = {
  "tool-signaliq": cover("signaliq", "SignalIQ: find the story first"),
  "tool-assetiq": cover("assetiq", "AssetIQ: one story, worth linking to"),
  "tool-factcheckiq": cover("factcheckiq", "FactCheckIQ: catch the error before they do"),
  "tool-journocollabiq": cover("journocollabiq", "JournoCollabIQ: the right journalist, not a long list"),
  "tool-pressiq": cover("pressiq", "PressIQ: score the pitch, then send it"),
  "tool-coverageiq": cover("coverageiq", "CoverageIQ: every pitch, every result"),
};

export const TOOL_MEDIA: Record<string, ToolMedia> = {
  "tool-signaliq": pic("signaliq", "SignalIQ results: two story leads scored 88 and 64 out of 100"),
  "tool-assetiq": pic("assetiq", "AssetIQ turning a story lead into an idea for a report"),
  "tool-factcheckiq": pic("factcheckiq", "The list of ten checks in FactCheckIQ"),
  "tool-journocollabiq": pic("journocollabiq", "A sample journalist card in JournoCollabIQ, marked Tier A"),
  "tool-pressiq": pic("pressiq", "A pitch scored 73 out of 100 in PressIQ"),
  "tool-coverageiq": pic("coverageiq", "The CoverageIQ board with five sample pitches"),
  "tool-collabiq": pic("partnercollabiq", "Three sample partner matches with scores in PartnerCollabIQ"),
  "tool-ai-visibility-checker": { still: "/assets/tools/aivis-still.webp", alt: "The AI Visibility Checker showing a score of 100 for syedirfanajmal.com" },
  "own-seeniq": cover("seeniq", "SeenIQ: AI has a shortlist. Are you on it?"),
  "own-showiq": cover("showiq", "ShowIQ: a brief in, a video out"),
  "own-botreadiq": cover("botreadiq", "BotReadIQ: make PDFs AI-ready, save your limits"),
};
