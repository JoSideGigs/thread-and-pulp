import Image from "next/image";
import { patternFeatureImage } from "@/data/site-content";

export default function PatternFeature() {
  return (
    <section
      id="patterns"
      aria-labelledby="patterns-heading"
      className="border-y border-edge bg-linen/60"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-28">
        <figure className="lg:col-span-7">
          <div className="relative aspect-[3/2] overflow-hidden border border-edge">
            <Image
              src={patternFeatureImage.image}
              alt={patternFeatureImage.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </figure>
        <div className="lg:col-span-5">
          <h2
            id="patterns-heading"
            className="font-display text-3xl tracking-tight sm:text-4xl"
          >
            From Paper to Pattern
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-soft-brown">
            Original watercolor motifs are carefully translated into repeating
            designs for textiles and the home, preserving the movement,
            texture, and imperfections of the painted hand.
          </p>
          <p className="mt-8 inline-block border border-soft-brown/40 px-4 py-2 font-sans text-xs uppercase tracking-[0.18em] text-soft-brown">
            Patterns &amp; textiles opening soon
          </p>
        </div>
      </div>
    </section>
  );
}
