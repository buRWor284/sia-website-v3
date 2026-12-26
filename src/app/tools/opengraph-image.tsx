import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Free earned media tools · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "FREE TOOLS · SYEDIRFANAJMAL.COM",
    title: "Get press\ncoverage.",
    subtitle: "Find a story, pitch the right journalist and track the result.",
    variant: "white",
    role: "FRACTIONAL CMO · EARNED MEDIA STRATEGIST",
  });
}
