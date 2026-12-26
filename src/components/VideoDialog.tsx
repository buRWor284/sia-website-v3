"use client";

import { useRef, useState, type ReactNode } from "react";
import "./video-dialog.css";

/**
 * A YouTube thumbnail that opens the video in a large player over the page.
 * The tool videos show whole screens of small text, so playing them inside a
 * card would make them unreadable. Nothing loads from YouTube except the
 * thumbnail until someone presses play. The native <dialog> gives Esc to close
 * and returns focus to the button.
 */
export function VideoDialog({ id, title, length, className, children }: {
  /** YouTube video id. Also takes "ID?playlist=ID,ID" (play these in order) and
   *  "videoseries?list=PLAYLIST"; those need `children`, as they have no thumbnail. */
  id: string;
  title: string;
  length?: string;
  className?: string;
  /** Replaces the thumbnail, e.g. with a text button. */
  children?: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={className ?? "vd-thumb"}
        aria-haspopup="dialog"
        aria-label={`Play video: ${title}${length ? `, ${length}` : ""}`}
        onClick={() => { setOpen(true); ref.current?.showModal(); }}
      >
        {children ?? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`https://i.ytimg.com/vi/${id}/sddefault.jpg`} alt="" loading="lazy" decoding="async" />
            <span className="vd-play" aria-hidden="true">▶</span>
            {length && <span className="vd-len" aria-hidden="true">{length}</span>}
          </>
        )}
      </button>
      <dialog
        ref={ref}
        className="vd-dialog"
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        <div className="vd-bar">
          <span>{title}</span>
          <button type="button" onClick={() => ref.current?.close()}>Close ✕</button>
        </div>
        <div className="vd-frame">
          {open && (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}${id.includes("?") ? "&" : "?"}autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </>
  );
}
