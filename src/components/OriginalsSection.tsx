import Image from "next/image";
import { originals } from "@/data/site-content";

export default function OriginalsSection() {
  return (
    <section
      id="originals"
      aria-labelledby="originals-heading"
      className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
          One of One
        </p>
        <h2
          id="originals-heading"
          className="mt-4 font-display text-3xl tracking-tight sm:text-4xl"
        >
          Original Paintings
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-soft-brown">
          A selection of original watercolor paintings will be available when
          the studio opens.
        </p>
      </div>

      <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {originals.map((original) => (
          <li key={original.title}>
            <div className="relative aspect-[4/5] overflow-hidden border border-edge">
              <Image
                src={original.image}
                alt={original.imageAlt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <h3 className="mt-5 font-display text-xl tracking-tight">
              {original.title}
            </h3>
            <p className="mt-1 font-serif italic text-taupe">
              {original.medium}
            </p>
            <p className="mt-3 font-sans text-xs uppercase tracking-[0.18em] text-olive">
              {original.availability}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
