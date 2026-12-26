import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "SeenIQ · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "AI ANSWER TRACKER",
    title: "SeenIQ\nYou or a rival?",
    subtitle: "See who ChatGPT, Gemini and Google AI Mode recommend.",
    variant: "dark",
  });
}
