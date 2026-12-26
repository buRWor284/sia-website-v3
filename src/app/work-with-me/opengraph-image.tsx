import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Work with me · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "WORK WITH ME · SYEDIRFANAJMAL.COM",
    title: "What do you need\nhelp with?",
    subtitle: "Done for you, done with you, or do it yourself. Plus speaking for your event.",
    variant: "dark",
  });
}
