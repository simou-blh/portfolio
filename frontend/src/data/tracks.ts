export type Track = "cyber" | "dev";

const CYBER_SLUGS = ["dexai", "patch-management"];

export function trackOf(p: { slug: string }): Track {
  return CYBER_SLUGS.includes(p.slug) ? "cyber" : "dev";
}