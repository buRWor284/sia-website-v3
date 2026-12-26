import type { ContentItem, GuideContent, InfographicContent, InteractiveContent, VideoContent } from "./resources-content";

// Where each item in resources-content.ts opens, and the words on its button.
// Used by /resources and the EMOS curriculum page.

export function getCardHref(item: ContentItem): string | null {
  if (item.type === "playbook") return `/resources/${item.slug}`;
  if (item.type === "guide") {
    const g = item as GuideContent;
    if (g.href) return g.href;
    if (g.external) return `https://syedirfanajmal.com/${g.slug}/`;
    return g.slug ? `/resources/${g.slug}` : null;
  }
  if (item.type === "infographic") {
    const ig = item as InfographicContent;
    return ig.underReview ? null : ig.href;
  }
  if (item.type === "video") {
    const v = item as VideoContent;
    return v.href ?? `https://youtu.be/${v.youtubeId}`;
  }
  const interactive = item as InteractiveContent;
  if (interactive.comingSoon) return null;
  return interactive.href;
}

/** Opens on another site, in a new tab. */
export const isExternal = (item: ContentItem): boolean => !!getCardHref(item)?.startsWith("http");

export function isComingSoon(item: ContentItem): boolean {
  return "comingSoon" in item && !!item.comingSoon;
}

export function getCardCta(item: ContentItem): string {
  if (item.type === "playbook") return "Read the playbook";
  if (item.type === "guide") return "Read the guide";
  if (item.type === "infographic") return item.id === "kit-journo" ? "Open the checklist" : "View the infographic";
  if (item.type === "video") return isExternal(item) ? "Watch on YouTube" : "Pick a video";
  return (item as InteractiveContent).cta;
}
