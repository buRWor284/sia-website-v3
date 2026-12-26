/** The YouTube play button in its own red and white. Decorative: the link text names it. */
export const YouTubeIcon = ({ w = 22 }: { w?: number }) => (
  <svg aria-hidden="true" width={w} height={(w * 20) / 28} viewBox="0 0 28 20" style={{ flexShrink: 0, display: "inline-block", verticalAlign: "-3px" }}>
    <rect width="28" height="20" rx="5" fill="#FF0000" />
    <path d="M11.2 5.6v8.8l7.4-4.4z" fill="#fff" />
  </svg>
);
