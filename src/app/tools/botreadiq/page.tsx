import { OwnToolPage, ownToolMetadata } from "@/components/own-tools/OwnToolPage";
import { ownToolPage } from "@/data/own-tools";

const TOOL = ownToolPage("botreadiq");

export const metadata = ownToolMetadata(TOOL);

export default function BotReadIQPage() {
  return <OwnToolPage t={TOOL} />;
}
