import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Free press radars · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "PRESS RADARS · SYEDIRFANAJMAL.COM",
    title: "What the press\nis covering.",
    subtitle: "Find a topic that is rising, then pitch it while it still matters.",
    variant: "white",
    role: "FRACTIONAL CMO · EARNED MEDIA STRATEGIST",
  });
}
