// Pages for the tools Irfan built for his own work: /tools/seeniq, /tools/showiq
// and /tools/botreadiq. The cards on /tools use OWN_TOOLS in resources-content.ts.
// Every line here was checked against the apps on 26 Dec 2026. Only add what a
// tool really does. The films are made from Irfan's GIFs (sample data).

export type OwnTool = {
  /** Matches the id in OWN_TOOLS. */
  id: string;
  slug: "seeniq" | "showiq" | "botreadiq";
  name: string;
  status: string;
  /** The words in `em` are the yellow ones. */
  title: { text: string; em: string };
  intro: string;
  /** Page title and description for Google and shared links. */
  seo: { title: string; description: string };
  /** Says what the film shows, for people who cannot see it. */
  film: string;
  steps: ReadonlyArray<{ title: string; text: string }>;
  gets: { title: string; items: ReadonlyArray<{ title: string; text: string }> };
  know: ReadonlyArray<{ title: string; text: string }>;
  ask: { title: string; em: string; text: string; cta: string };
};

export const OWN_TOOL_PAGES: ReadonlyArray<OwnTool> = [
  {
    id: "own-seeniq", slug: "seeniq", name: "SeenIQ", status: "Available with client projects",
    title: { text: "See if AI recommends you", em: "or a rival." },
    intro: "Buyers now ask AI who to hire. SeenIQ asks the same questions, counts who gets named, and shows you what to fix first.",
    seo: { title: "SeenIQ · See if AI Recommends You or a Rival", description: "SeenIQ asks ChatGPT, Gemini and Google AI Mode the questions your buyers ask, in English or Arabic, and records who gets named. Available with client projects." },
    film: "SeenIQ in four scenes: a buyer's question is typed, three AI assistants answer, the brands they name are counted, and the next steps are ranked. Sample data.",
    steps: [
      { title: "List the questions", text: "What buyers ask when they learn, compare and choose. In English or Arabic." },
      { title: "Ask the AIs", text: "ChatGPT, Gemini and Google AI Mode each get every question, more than once." },
      { title: "Count the names", text: "How often each AI names you, and how often it names your rivals." },
      { title: "Fix what matters", text: "The next steps, in order, starting with the one likely to help most." },
    ],
    gets: { title: "What you get", items: [
      { title: "Your share, next to rivals", text: "The share of answers that name you, beside each rival." },
      { title: "Every question, one by one", text: "Which AI named whom, and where you were left out." },
      { title: "The websites AI trusts", text: "The sites behind the answers, sorted by type, with what you can do about each one." },
      { title: "What AI says about you", text: "The answers people get when they ask about you by name." },
      { title: "Change over time", text: "Results by day and by week, so you can see if the work is paying off." },
      { title: "A report", text: "The findings and next steps in one place, ready to share with your team." },
    ] },
    know: [
      { title: "AI answers change", text: "Ask twice and you may get two different lists. That is why each question is asked more than once." },
      { title: "It measures, it doesn't promise", text: "No tool can make an AI name you. SeenIQ shows where you stand and what to work on." },
    ],
    ask: { title: "Want to know who AI names", em: "in your market?", text: "I run SeenIQ as part of client projects. Tell me what you sell and who you compete with.", cta: "Ask about SeenIQ" },
  },
  {
    id: "own-showiq", slug: "showiq", name: "ShowIQ", status: "Available with client projects",
    title: { text: "Turn a written post", em: "into a video." },
    intro: "Write a short brief. ShowIQ turns it into a 24-second animated video for LinkedIn, in your brand's colours.",
    seo: { title: "ShowIQ · Turn a Written Post Into a Video", description: "ShowIQ turns a short written brief into a 24-second animated LinkedIn video in your brand's colours, in English or Arabic. Available with client projects." },
    film: "ShowIQ at work: a short brief is typed, then the same brief plays as a video in five styles: Kinetic, Editorial, Whiteboard, Chart and HUD. Sample brief.",
    steps: [
      { title: "Write a brief", text: "A title and a few short lines, taken from a post you already have." },
      { title: "Pick a style", text: "Kinetic, Editorial, Whiteboard, Chart or HUD. Switch and see it change." },
      { title: "Check the fit", text: "It checks every line and tells you how much to cut if the text is too long." },
      { title: "Export", text: "Save the video as an MP4 file, ready to post." },
    ],
    gets: { title: "What it can make", items: [
      { title: "One big number", text: "The number, where it comes from, what it means and what to do about it." },
      { title: "A list", text: "Three to seven tips, checks or mistakes, one at a time." },
      { title: "A scorecard", text: "A few things tested, each with a mark, and the total at the end." },
      { title: "Your brand", text: "Your logo and colours on every video." },
      { title: "English or Arabic", text: "Arabic runs right to left, with its own fonts." },
      { title: "Two sizes", text: "Portrait or square. In portrait there can be a free corner for you on camera." },
    ] },
    know: [
      { title: "It uses your words", text: "ShowIQ animates what you wrote. It doesn't write or rewrite it." },
      { title: "It doesn't check facts", text: "Check your numbers and sources before you make the video." },
    ],
    ask: { title: "Have posts that deserve", em: "a second life?", text: "I make ShowIQ videos as part of client projects. Send me a post you like and I'll tell you if it would work as a video.", cta: "Ask about ShowIQ" },
  },
  {
    id: "own-botreadiq", slug: "botreadiq", name: "BotReadIQ", status: "Coming soon",
    title: { text: "Save your AI limits", em: "for real work." },
    intro: "Long PDFs use up your ChatGPT and Claude limits fast. BotReadIQ turns a whole folder of them into clean text that is quicker for AI to read.",
    seo: { title: "BotReadIQ · Make Your PDFs AI-Ready", description: "BotReadIQ turns a whole folder of PDFs into clean text for ChatGPT, Claude and Gemini, then checks each file for missed lines. Coming soon." },
    film: "BotReadIQ at work: three PDFs are turned into clean text one by one, each is checked, and a drawing shows that clean text gives an AI less to read than a PDF. Sample files.",
    steps: [
      { title: "Add your PDFs", text: "Drop in a few files, or pick a whole folder." },
      { title: "Get clean text", text: "Headings, columns, boxes and tables stay in the right order." },
      { title: "Let it check", text: "Each file is compared with its PDF, and missed lines are added back." },
      { title: "Use it anywhere", text: "Give the text to ChatGPT, Claude or Gemini." },
    ],
    gets: { title: "Why not just upload the PDF?", items: [
      { title: "Less for your AI to read", text: "With a PDF, an AI like Claude reads a picture of every page as well as the text. Clean text is only the text." },
      { title: "A folder at a time", text: "No uploading files to a chat one by one." },
      { title: "Your limits stay free", text: "The converting happens outside your chats." },
      { title: "Sentences stay whole", text: "Lines cut in two by a page break are joined again." },
      { title: "Hidden text is left out", text: "Some PDFs hide instructions meant for AI. BotReadIQ skips hidden text and warns you about suspicious lines." },
      { title: "No repeat work", text: "Files you have already converted are skipped." },
    ] },
    know: [
      { title: "Scanned PDFs can't be checked", text: "The check compares text with text, so it doesn't work on a scan." },
      { title: "Files leave your computer", text: "An outside service does the converting. Each file is deleted from it when it's done." },
    ],
    ask: { title: "Want to know", em: "when it opens?", text: "I use BotReadIQ for my own research, and it isn't open to others yet. Send me a note and I'll tell you when it is.", cta: "Ask about BotReadIQ" },
  },
];

export const ownToolPage = (slug: OwnTool["slug"]): OwnTool => OWN_TOOL_PAGES.find((t) => t.slug === slug)!;
