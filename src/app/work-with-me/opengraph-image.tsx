import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Work with me · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "WORK WITH ME · SYEDIRFANAJMAL.COM",
    title: "Four ways to work,\nplainly stated",
    subtitle: "Fractional CMO, speaking and workshops, a done-for-you agency, or the EMOS system.",
    variant: "dark",
  });
}
