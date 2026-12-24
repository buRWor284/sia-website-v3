import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "KSA Culture Radar · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "KSA CULTURE RADAR",
    title: "Saudi culture,\nin two languages",
    subtitle: "Ten sport and entertainment topics compared in the English and Arabic press, with what each one means for a brand.",
    variant: "white",
  });
}
