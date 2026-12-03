import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import OriginalCard from "@/components/OriginalCard";
import { originals } from "@/data/originals";
import { getOriginalStatus } from "@/lib/originals";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

const title = "Original Paintings | Thread & Pulp Atelier";
const description =
  "Original, one-of-a-kind paintings by Ashley Webster of Thread & Pulp Atelier. Each piece is available once and ships within the United States.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/originals" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/originals",
    images: [{ url: originals[0].images[0].src, alt: originals[0].images[0].alt }],
  },
};

export default async function OriginalsPage() {
  const listings = await Promise.all(
    originals.map(async (original) => ({
      original,
      status: await getOriginalStatus(original),
    })),
  );

  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section
          aria-labelledby="originals-index-heading"
          className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
        >
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
              <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
              One of One
            </p>
            <h1
              id="originals-index-heading"
              className="mt-5 font-display text-4xl tracking-tight sm:text-5xl"
            >
              Original Paintings
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-soft-brown">
              Each painting is made by hand and available once. Sold pieces
              stay here as a record of the studio’s work.
            </p>
          </div>

          <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {listings.map(({ original, status }) => (
              <li key={original.slug}>
                <OriginalCard original={original} status={status} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
