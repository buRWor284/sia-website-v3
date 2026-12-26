// Explainer video for each EMOS tool (YouTube playlist "EMOS Tools Explained").
// Used on /tools, the public tool pages and /emos-platform.
//
// SignalIQ has no id on purpose: the YouTube video titled "SignalIQ Explained"
// (7yQkd5jL1KQ) is the AssetIQ recording uploaded twice (checked 26 Dec 2026).
// Once the right file is on YouTube, put its id here and it shows everywhere.
export type ToolVideo = {
  key: "signaliq" | "assetiq" | "factcheckiq" | "journocollabiq" | "pressiq" | "coverageiq";
  /** Name of the tool, as on its page. */
  name: string;
  /** YouTube id. No id = the video is left out everywhere. */
  id?: string;
  line: string;
  length: string;
  /** The short walkthroughs have no narration, so the cards say so. */
  silent?: boolean;
  /** FactCheckIQ is not part of the EMOS Platform yet. */
  notInPlatform?: boolean;
};

const ALL: ReadonlyArray<ToolVideo> = [
  { key: "signaliq", name: "SignalIQ", line: "From open data to a ranked list of stories.", length: "1:15", silent: true },
  { key: "assetiq", name: "AssetIQ", id: "qo7daa03GrM", line: "How a signal becomes a report worth linking to.", length: "1:15", silent: true },
  { key: "factcheckiq", name: "FactCheckIQ", id: "jJW-O83qXsY", line: "How a draft is checked, claim by claim. Not open yet.", length: "1:15", silent: true, notInPlatform: true },
  { key: "journocollabiq", name: "JournoCollabIQ", id: "543bkXyMCv4", line: "How a story is matched with the journalists who fit it.", length: "1:15", silent: true },
  { key: "pressiq", name: "PressIQ", id: "HaXSuks2l54", line: "How a pitch is scored, and how to use the top fixes.", length: "4:36" },
  { key: "coverageiq", name: "CoverageIQ", id: "n6XFzr4aLwY", line: "How one pitch is tracked from draft to coverage.", length: "1:15", silent: true },
];

export type PlayableToolVideo = ToolVideo & { id: string };

/** "Coming soon" rows on /tools. A tool above leaves this list by itself once it
 *  has an id. `drawing` is an id in ResourceDrawing.tsx. */
export const SOON_VIDEOS: ReadonlyArray<{ name: string; line: string; drawing: string }> = [
  ...ALL.filter((v) => !v.id).map((v) => ({ name: v.name, line: v.line, drawing: `tool-${v.key}` })),
  { name: "PartnerCollabIQ", line: "How partner matches are found and scored.", drawing: "tool-collabiq" },
];

/** Only the videos that can be played. */
export const TOOL_VIDEOS: ReadonlyArray<PlayableToolVideo> = ALL.filter((v): v is PlayableToolVideo => !!v.id);
export const toolVideo = (key: ToolVideo["key"]): PlayableToolVideo | undefined => TOOL_VIDEOS.find((v) => v.key === key);
