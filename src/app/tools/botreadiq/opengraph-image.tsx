import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "BotReadIQ · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "PDF CONVERTER",
    title: "BotReadIQ\nPDFs, AI-ready",
    subtitle: "Turn a folder of PDFs into clean text for AI.",
    variant: "dark",
  });
}
