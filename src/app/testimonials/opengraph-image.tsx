import { ogCard, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const alt = "Testimonials · Syed Irfan Ajmal";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return ogCard({
    eyebrow: "TESTIMONIALS · SYEDIRFANAJMAL.COM",
    title: "What people say,\nword for word",
    subtitle: "Clients, event hosts and people I have worked with, in writing and on video.",
    variant: "dark",
  });
}
