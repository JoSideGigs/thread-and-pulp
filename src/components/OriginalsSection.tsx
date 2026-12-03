import Link from "next/link";
import { originals } from "@/data/originals";
import { getOriginalStatus } from "@/lib/originals";
import OriginalCard from "@/components/OriginalCard";

export default async function OriginalsSection() {
  const listings = await Promise.all(
    originals.map(async (original) => ({
      original,
      status: await getOriginalStatus(original),
    })),
  );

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
          One-of-a-kind paintings by Ashley, each available once and shipped
          within the United States.
        </p>
      </div>

      <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {listings.map(({ original, status }) => (
          <li key={original.slug}>
            <OriginalCard original={original} status={status} />
          </li>
        ))}
      </ul>

      <p className="mt-12">
        <Link
          href="/originals"
          className="font-sans text-xs uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
        >
          View all originals
        </Link>
      </p>
    </section>
  );
}
