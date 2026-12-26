import { OwnToolPage, ownToolMetadata } from "@/components/own-tools/OwnToolPage";
import { ownToolPage } from "@/data/own-tools";

const TOOL = ownToolPage("seeniq");

export const metadata = ownToolMetadata(TOOL);

export default function SeenIQPage() {
  return <OwnToolPage t={TOOL} />;
}
