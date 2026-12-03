import type { Original } from "@/data/site-content";
import { aCertainCharm } from "./a-certain-charm";
import { inHerOwnTime } from "./in-her-own-time";

export const originals: Original[] = [inHerOwnTime, aCertainCharm];

export function getOriginalBySlug(slug: string): Original | undefined {
  return originals.find((original) => original.slug === slug);
}
