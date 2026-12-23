import type { Original } from "@/data/site-content";
import { aCertainBoldness } from "./a-certain-boldness";
import { aCertainCharm } from "./a-certain-charm";
import { aLittleCarriedAway } from "./a-little-carried-away";
import { aLittleLessTamed } from "./a-little-less-tamed";
import { aLittleMoreSunshine } from "./a-little-more-sunshine";
import { aSweetLittleCommotion } from "./a-sweet-little-commotion";
import { onTheSunnySide } from "./on-the-sunny-side";
import { aLittleDaydream } from "./a-little-daydream";
import { aLittleFlutter } from "./a-little-flutter";
import { aQuietGrace } from "./a-quiet-grace";
import { anOdeToTheOrdinary } from "./an-ode-to-the-ordinary";
import { gatheredInGrace } from "./gathered-in-grace";
import { forTheJoyOfIt } from "./for-the-joy-of-it";
import { inFullGlory } from "./in-full-glory";
import { inHerOwnTime } from "./in-her-own-time";
import { sweetNothings } from "./sweet-nothings";

export const originals: Original[] = [
  inHerOwnTime,
  aCertainCharm,
  aQuietGrace,
  aLittleDaydream,
  sweetNothings,
  aLittleFlutter,
  inFullGlory,
  forTheJoyOfIt,
  gatheredInGrace,
  anOdeToTheOrdinary,
  aLittleCarriedAway,
  onTheSunnySide,
  aCertainBoldness,
  aSweetLittleCommotion,
  aLittleMoreSunshine,
  aLittleLessTamed,
];

export function getOriginalBySlug(slug: string): Original | undefined {
  return originals.find((original) => original.slug === slug);
}
