import Image from "next/image";
import { aboutImage } from "@/data/site-content";

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-20"
    >
      <div className="lg:col-span-5">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          The Artist and Atelier
        </p>
        <h2
          id="about-heading"
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
        >
          From the Studio
        </h2>
        <p className="mt-6 leading-relaxed text-soft-brown">
          Thread &amp; Pulp Atelier is a watercolor studio creating original
          art and thoughtfully translated home pieces from hand-painted
          collections. Each piece begins slowly — with paper, pigment, and an
          eye for the quiet details that make a home feel collected over time.
        </p>
        <p className="mt-5 leading-relaxed text-soft-brown">
          Founded by artist Ashley Webster, the atelier brings together fine
          art, surface pattern, and a love of storied Southern homes.
          “Pulp” honors the watercolor paper where each collection begins.
          “Thread” reflects the textiles and objects those paintings become.
        </p>
      </div>
      <figure className="lg:col-span-7">
        <div className="border border-sand/50 bg-oatmeal/60 p-3 shadow-[0_1px_6px_rgba(102,81,66,0.07)] sm:p-4">
          <div className="relative aspect-[3/2] overflow-hidden">
            <Image
              src={aboutImage.image}
              alt={aboutImage.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <figcaption className="mt-4 text-center font-serif text-sm italic text-taupe">
          A study in progress on the studio table
        </figcaption>
      </figure>
    </section>
  );
}
