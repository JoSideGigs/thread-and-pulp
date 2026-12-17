import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BuyButton from "@/components/BuyButton";
import OriginalCard from "@/components/OriginalCard";
import {
  collectionPath,
  getCollection,
  originalsCollections,
} from "@/data/collections";
import { getOriginalBySlug } from "@/data/originals";
import { formatPrice, getCollectionListings } from "@/lib/originals";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

// One page per collection in src/data/collections.ts. Unknown slugs fall
// through to notFound() below. (Do not set dynamicParams = false here: with
// it, the page 404s after the sale webhook refreshes it.)
export function generateStaticParams() {
  return originalsCollections.map((c) => ({ collection: c.slug }));
}

type Params = Promise<{ collection: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const collection = getCollection((await params).collection);
  if (!collection) return {};

  const path = collectionPath(collection.slug);
  const ogImage = getOriginalBySlug(collection.shareImagePiece)?.images[0];
  return {
    title: collection.seoTitle,
    description: collection.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: collection.seoTitle,
      description: collection.metaDescription,
      type: "website",
      url: path,
      images: ogImage
        ? [
            {
              url: ogImage.src,
              width: ogImage.width,
              height: ogImage.height,
              alt: ogImage.alt,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: collection.seoTitle,
      description: collection.metaDescription,
      images: ogImage ? [ogImage.src] : undefined,
    },
  };
}

export default async function CollectionPage({ params }: { params: Params }) {
  const collection = getCollection((await params).collection);
  if (!collection) notFound();

  const listings = await getCollectionListings(collection);
  const twoUp = collection.grid === "two";

  // The full set is offered only while every piece can still be bought.
  const setAvailable =
    collection.fullSet !== undefined &&
    listings.length === collection.pieces.length &&
    listings.every(({ status }) => status.purchasable);
  const setPriceCents = listings.reduce(
    (sum, { status }) => sum + (status.priceCents ?? 0),
    0,
  );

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
              {collection.label}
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

          {setAvailable && collection.fullSet && (
            <aside
              aria-labelledby="full-set-heading"
              className="mt-12 flex flex-col gap-6 border-y border-sand/60 py-7 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2
                  id="full-set-heading"
                  className="font-display text-2xl tracking-tight"
                >
                  Collect the Full Set
                </h2>
                <p className="mt-2 font-serif text-lg italic text-soft-brown">
                  All {listings.length} paintings together,{" "}
                  {formatPrice(setPriceCents)}. Packed in one box with a single{" "}
                  {formatPrice(collection.fullSet.shippingCents)} shipping
                  charge.
                </p>
              </div>
              <div className="shrink-0">
                <BuyButton collection={collection.slug} label="Buy the full set" />
              </div>
            </aside>
          )}

          <ul
            className={
              twoUp
                ? "mx-auto mt-14 grid max-w-4xl gap-12 sm:grid-cols-2 lg:gap-x-14 lg:gap-y-16"
                : "mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14"
            }
          >
            {listings.map(({ original, status }, index) => (
              <li key={original.slug}>
                <OriginalCard
                  original={original}
                  status={status}
                  sizes={
                    twoUp
                      ? "(min-width: 896px) 420px, (min-width: 640px) 45vw, 100vw"
                      : undefined
                  }
                  eager={index < (twoUp ? 2 : 3)}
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
