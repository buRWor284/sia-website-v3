import { VideoDialog } from "@/components/VideoDialog";
import { toolVideo, type PlayableToolVideo, type ToolVideo } from "@/data/tool-videos";

const meta = (v: PlayableToolVideo) => `${v.length}${v.silent ? " · no sound" : ""}`;
const title = (v: PlayableToolVideo) => `How ${v.name} works`;

/** Cards, one per tool. */
export function ToolVideoGrid({ videos }: { videos: ReadonlyArray<PlayableToolVideo> }) {
  return (
    <div className="tv-grid" data-n={videos.length}>
      {videos.map((v) => (
        <figure key={v.key} className="tv-card">
          <VideoDialog id={v.id} title={title(v)} length={v.length} />
          <figcaption><b>{v.name}</b>{v.line}<small>{meta(v)}</small></figcaption>
        </figure>
      ))}
    </div>
  );
}

/** One video with a line beside it, for a tool's own page. Draws nothing until
 *  that tool has a video in tool-videos.ts. */
export function ToolVideoStrip({ tool, style }: { tool: ToolVideo["key"]; style?: React.CSSProperties }) {
  const v = toolVideo(tool);
  if (!v) return null;
  return (
    <div style={style}>
      <div className="tv-strip">
        <VideoDialog id={v.id} title={title(v)} length={v.length} />
        <div className="tv-strip-text"><b>Watch how it works</b>{v.line}<small>{meta(v)}</small></div>
      </div>
    </div>
  );
}
