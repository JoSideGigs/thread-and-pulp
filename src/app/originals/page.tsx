import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import OriginalsGrid from "@/components/OriginalsGrid";
import Link from "next/link";
import { collectionPath, originalsCollections } from "@/data/collections";
import { originals } from "@/data/originals";
import { getListings } from "@/lib/originals";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

const title = "Original Fine Art | Thread & Pulp Atelier";
const description =
  "One-of-a-kind original paintings by Ashley Webster exploring color, nature, movement, and the beauty of the painted hand. Each original is available once and ships within the United States.";

const ogImage = (originals.find((o) => o.published) ?? originals[0]).images[0];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/originals" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/originals",
    images: [{ url: ogImage.src, alt: ogImage.alt }],
  },
};

export default async function OriginalsPage() {
  const listings = await getListings();

  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section
          aria-labelledby="originals-index-heading"
          className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
        >
          <div>
            <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
              <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
              One of One
            </p>
            <h1
              id="originals-index-heading"
              className="mt-5 font-display text-4xl tracking-tight sm:text-5xl"
            >
              Original Fine Art
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-soft-brown">
              A collection of one-of-a-kind paintings exploring color, nature,
              movement, and the beauty of the painted hand. Each original is
              an individual expression of my evolving artistic practice.
            </p>
          </div>

          <aside
            aria-label="Collections"
            className="mt-10 divide-y divide-sand/60 border-y border-sand/60"
          >
            {originalsCollections.map((collection, index) => (
              <div
                key={collection.slug}
                className="flex flex-col gap-3 py-5 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <p className="font-serif text-lg italic text-soft-brown">
                  {index === 0 ? "New: " : ""}
                  {collection.banner}
                </p>
                <Link
                  href={collectionPath(collection.slug)}
                  className="shrink-0 font-sans text-xs uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
                >
                  {collection.linkLabel}
                </Link>
              </div>
            ))}
          </aside>

          <div className="mt-14">
            <OriginalsGrid listings={listings} eagerCount={3} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
