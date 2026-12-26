import { VideoDialog } from "@/components/VideoDialog";
import { ResourceDrawing } from "@/components/resources/ResourceDrawing";
import { SOON_VIDEOS, toolVideo, type PlayableToolVideo, type ToolVideo } from "@/data/tool-videos";

// The covers are drawn here instead of using YouTube's thumbnails: those are
// screenshots of whole pages, too small and too busy to read at card size.

const meta = (v: PlayableToolVideo) => `${v.length}${v.silent ? " · no sound" : ""}`;
const title = (v: PlayableToolVideo) => `How ${v.name} works`;
const Drawing = ({ v, size }: { v: PlayableToolVideo; size: number }) => <ResourceDrawing id={`tool-${v.key}`} type="tool" size={size} />;

function Cover({ v }: { v: PlayableToolVideo }) {
  return (
    <VideoDialog id={v.id} title={title(v)} length={v.length} className="vd-thumb tv-cover">
      <Drawing v={v} size={64} />
      <span className="vd-play" aria-hidden="true">▶</span>
      <span className="vd-len" aria-hidden="true">{v.length}</span>
    </VideoDialog>
  );
}

/** /tools: one big video on the left, a plain list of the others on the right,
 *  then the ones that are not ready yet. */
export function ToolVideoStage({ videos }: { videos: ReadonlyArray<PlayableToolVideo> }) {
  const lead = videos.find((v) => !v.silent) ?? videos[0];
  if (!lead) return null;
  return (
    <div className="tv-stage">
      <VideoDialog id={lead.id} title={title(lead)} length={lead.length} className="tv-lead">
        <span className="tv-lead-top"><span className="tv-chip">Start here</span><Drawing v={lead} size={120} /></span>
        <span className="tv-lead-name">How {lead.name} works</span>
        <span className="tv-lead-line">{lead.line}</span>
        <span className="tv-lead-cta"><span aria-hidden="true">▶</span>Watch the video <small>{meta(lead)}</small></span>
      </VideoDialog>
      <ul className="tv-list">
        {videos.filter((v) => v !== lead).map((v) => (
          <li key={v.key}>
            <VideoDialog id={v.id} title={title(v)} length={v.length} className="tv-row">
              <Drawing v={v} size={44} />
              <span className="tv-row-text"><b>{v.name}</b>{v.line}</span>
              <span className="tv-row-play"><span aria-hidden="true">▶</span>{v.length}</span>
            </VideoDialog>
          </li>
        ))}
        {SOON_VIDEOS.map((v) => (
          <li key={v.name}>
            <div className="tv-row tv-row--soon">
              <ResourceDrawing id={v.drawing} type="tool" size={44} />
              <span className="tv-row-text"><b>{v.name}</b>{v.line}</span>
              <span className="tv-soon">Coming soon</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cards, one per tool. */
export function ToolVideoGrid({ videos }: { videos: ReadonlyArray<PlayableToolVideo> }) {
  return (
    <div className="tv-grid" data-n={videos.length}>
      {videos.map((v) => (
        <figure key={v.key} className="tv-card">
          <Cover v={v} />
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
        <Cover v={v} />
        <div className="tv-strip-text"><b>Watch how it works</b>{v.line}<small>{meta(v)}</small></div>
      </div>
    </div>
  );
}
