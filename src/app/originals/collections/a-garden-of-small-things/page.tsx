import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import OriginalCard from "@/components/OriginalCard";
import {
  collectionPath,
  gardenOfSmallThings as collection,
} from "@/data/collections";
import { getOriginalBySlug } from "@/data/originals";
import { getCollectionListings } from "@/lib/originals";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

const path = collectionPath(collection.slug);
const ogImage = getOriginalBySlug("in-her-own-time")!.images[0];

export const metadata: Metadata = {
  title: collection.seoTitle,
  description: collection.metaDescription,
  alternates: { canonical: path },
  openGraph: {
    title: collection.seoTitle,
    description: collection.metaDescription,
    type: "website",
    url: path,
    images: [
      {
        url: ogImage.src,
        width: ogImage.width,
        height: ogImage.height,
        alt: ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: collection.seoTitle,
    description: collection.metaDescription,
    images: [ogImage.src],
  },
};

export default async function CollectionPage() {
  const listings = await getCollectionListings(collection);

  return (
    <div id="top">
      <SiteHeader />
      <main>
        <section
          aria-labelledby="collection-heading"
          className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
        >
          <div>
            <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
              <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
              Original Fine Art
            </p>
            <h1
              id="collection-heading"
              className="mt-5 font-display text-4xl tracking-tight sm:text-5xl"
            >
              {collection.title}
            </h1>
            <p className="mt-4 font-serif text-xl italic text-taupe">
              {collection.subtitle}
            </p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-soft-brown">
              {collection.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14">
            {listings.map(({ original, status }, index) => (
              <li key={original.slug}>
                <OriginalCard
                  original={original}
                  status={status}
                  eager={index < 3}
                />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
