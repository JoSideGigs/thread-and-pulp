import Link from "next/link";
import { getListings } from "@/lib/originals";
import OriginalsGrid from "@/components/OriginalsGrid";

export default async function OriginalsSection() {
  const listings = (await getListings())
    .filter(({ status }) => !status.sold)
    .slice(0, 4);

  return (
    <section
      id="originals"
      aria-labelledby="originals-heading"
      className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          One of a Kind
        </p>
        <h2
          id="originals-heading"
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
        >
          Original Works
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-soft-brown">
          An evolving collection of original paintings, each with its own
          character, movement, and story. Working in acrylic, watercolor, and mixed media, I
          explore the expressive possibilities of paint and the individuality
          of creating something by hand.
        </p>
      </div>

      <div className="mt-14">
        {listings.length > 0 ? (
          <OriginalsGrid
            listings={listings}
            columns="sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        ) : (
          <p className="font-serif italic text-taupe">
            Every painting is currently spoken for. New originals are added
            regularly.
          </p>
        )}
      </div>

      <p className="mt-12">
        <Link
          href="/originals"
          className="font-sans text-xs uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
        >
          Explore Original Paintings
        </Link>
      </p>
    </section>
  );
}
