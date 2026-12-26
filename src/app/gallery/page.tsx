import type { Metadata } from "next";
import { PageSchema } from "@/lib/seo/page-schema";
import { Colophon, Subscriptions } from "@/components/bureau";
import GalleryClient from "./GalleryClient";
import { ScrollButtons } from "@/components/ScrollButtons";

export const metadata: Metadata = {
  title: "On Stage · Speaking Photos & Videos",
  description:
    "Photos and videos of Syed Irfan Ajmal speaking: talks, panels and workshops in Dubai, Bali, Cyberjaya and Peshawar.",
  openGraph: {
    title: "On Stage · Speaking Photos & Videos",
    description: "Talks, panels and workshops in Dubai, Bali, Cyberjaya and Peshawar.",
  },
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageSchema
        type="CollectionPage"
        path="/gallery"
        name="On Stage · Speaking Photos & Videos"
        description={metadata.description as string}
        crumbs={[{ name: "On Stage", path: "/gallery" }]}
      />
      <GalleryClient />
      <Subscriptions sectionNumber="04" />
      <Colophon />
      <ScrollButtons />
    </>
  );
}
