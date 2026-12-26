import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "ShowIQ · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "VIDEO MAKER",
    title: "ShowIQ\nPost to video",
    subtitle: "Turn a written post into an animated LinkedIn video.",
    variant: "dark",
  });
}
