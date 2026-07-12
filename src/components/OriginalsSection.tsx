import Image from "next/image";
import { originals } from "@/data/site-content";

export default function OriginalsSection() {
  return (
    <section
      id="originals"
      aria-labelledby="originals-heading"
      className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          One of One
        </p>
        <h2
          id="originals-heading"
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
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
            <div className="border border-sand/50 bg-oatmeal/60 p-2.5 shadow-[0_1px_6px_rgba(102,81,66,0.07)]">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={original.image}
                  alt={original.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <h3 className="mt-5 font-display text-xl tracking-tight">
              {original.title}
            </h3>
            <p className="mt-1 font-serif italic text-taupe">
              {original.medium}
            </p>
            <p className="mt-3 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-olive">
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-olive" />
              {original.availability}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
