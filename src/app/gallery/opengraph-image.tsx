import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "On Stage · Speaking Photos & Videos";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "ON STAGE · SYEDIRFANAJMAL.COM",
    title: "Speaking photos\n& videos",
    subtitle: "Talks, panels and workshops in Dubai, Bali, Cyberjaya and Peshawar.",
    variant: "dark",
  });
}
