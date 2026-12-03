import type { Original } from "@/data/site-content";
import { inHerOwnTime } from "./in-her-own-time";

export const originals: Original[] = [inHerOwnTime];

export function getOriginalBySlug(slug: string): Original | undefined {
  return originals.find((original) => original.slug === slug);
}
