import { OwnToolPage, ownToolMetadata } from "@/components/own-tools/OwnToolPage";
import { ownToolPage } from "@/data/own-tools";

const TOOL = ownToolPage("showiq");

export const metadata = ownToolMetadata(TOOL);

export default function ShowIQPage() {
  return <OwnToolPage t={TOOL} />;
}
