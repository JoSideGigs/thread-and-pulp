import Image from "next/image";
import { patternFeatureImage } from "@/data/site-content";

export default function PatternFeature() {
  return (
    <section
      id="patterns"
      aria-labelledby="patterns-heading"
      className="border-y border-sand/60 bg-linen/60"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20">
        <figure className="lg:col-span-7">
          <div className="border border-sand/50 bg-paper p-3 shadow-[0_2px_10px_rgba(102,81,66,0.10)] sm:p-4">
            <div className="relative aspect-[3/2] overflow-hidden">
              <Image
                src={patternFeatureImage.image}
                alt={patternFeatureImage.alt}
                fill
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </figure>
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
            <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
            Patterns &amp; Textiles
          </p>
          <h2
            id="patterns-heading"
            className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
          >
            From Paper to Pattern
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-soft-brown">
            Original watercolor motifs are carefully translated into repeating
            designs for textiles and the home, preserving the movement,
            texture, and imperfections of the painted hand.
          </p>
          <p className="mt-8 inline-block border border-olive/50 px-4 py-2 font-sans text-xs uppercase tracking-[0.18em] text-olive">
            Patterns &amp; textiles opening soon
          </p>
        </div>
      </div>
    </section>
  );
}
