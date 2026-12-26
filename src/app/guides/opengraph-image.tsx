import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Free guides and videos · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "FREE GUIDES · SYEDIRFANAJMAL.COM",
    title: "Guides, playbooks\nand videos.",
    subtitle: "On earned media, PR, SEO and AI search.",
    variant: "white",
    role: "FRACTIONAL CMO · EARNED MEDIA STRATEGIST",
  });
}
