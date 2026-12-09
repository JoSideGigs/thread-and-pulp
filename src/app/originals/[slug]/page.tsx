import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BuyButton from "@/components/BuyButton";
import OriginalCard from "@/components/OriginalCard";
import OriginalGallery from "@/components/OriginalGallery";
import { collectionPath, getCollection } from "@/data/collections";
import ProductJsonLd from "@/components/ProductJsonLd";
import ShippingReturns from "@/components/ShippingReturns";
import { getOriginalBySlug, originals } from "@/data/originals";
import { formatPrice, getListings, getOriginalStatus } from "@/lib/originals";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

// Unpublished slugs aren't prerendered; they render on demand in Draft Mode
// and 404 otherwise.
export function generateStaticParams() {
  return originals
    .filter((original) => original.published)
    .map((original) => ({ slug: original.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const original = getOriginalBySlug(slug);
  if (!original) return {};
  if (!original.published && !(await draftMode()).isEnabled) return {};

  const path = `/originals/${original.slug}`;
  const image = original.images[0];
  return {
    title: original.seoTitle,
    description: original.metaDescription,
    alternates: { canonical: path },
    robots: original.published ? undefined : { index: false, follow: false },
    openGraph: {
      title: original.seoTitle,
      description: original.metaDescription,
      type: "website",
      url: path,
      images: [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: original.seoTitle,
      description: original.metaDescription,
      images: [image.src],
    },
  };
}

export default async function OriginalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const original = getOriginalBySlug(slug);
  if (!original) notFound();
  if (!original.published && !(await draftMode()).isEnabled) notFound();

  const [status, listings] = await Promise.all([
    getOriginalStatus(original),
    getListings(),
  ]);
  const collection = original.collection
    ? getCollection(original.collection)
    : undefined;
  // Hand-picked pairings win over the automatic row. Unpublished pieces drop
  // out of the pairings unless Draft Mode is on (getListings handles that).
  const others = original.related
    ? original.related.flatMap((relatedSlug) => {
        const match = listings.find(({ original: o }) => o.slug === relatedSlug);
        return match ? [match] : [];
      })
    : listings
        .filter(({ original: o }) => o.slug !== original.slug)
        .slice(0, 3);

  return (
    <div id="top">
      <SiteHeader />
      <main>
        <ProductJsonLd original={original} status={status} />
        <article className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
          <Link
            href="/originals"
            className="font-sans text-xs uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
          >
            ← All originals
          </Link>

          {/* Phone order: gallery, title, details, price + Buy, description. */}
          <div className="mt-8 grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:items-start">
            <div className="lg:row-span-2">
              <OriginalGallery images={original.images} />
            </div>

            <div>
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
                One of One
              </p>
              <h1 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
                {original.title}
              </h1>
              <p className="mt-2 font-serif text-lg italic text-taupe">
                by Ashley Webster
              </p>

              <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-8 gap-y-2 border-y border-sand/60 py-5 font-sans text-sm">
                <dt className="uppercase tracking-[0.15em] text-taupe">Artist</dt>
                <dd className="text-soft-brown">Ashley Webster</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Medium</dt>
                <dd className="text-soft-brown">{original.medium}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Size</dt>
                <dd className="text-soft-brown">{original.dimensions}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Orientation</dt>
                <dd className="text-soft-brown">{original.orientation}</dd>
                {original.category && (
                  <>
                    <dt className="uppercase tracking-[0.15em] text-taupe">
                      Category
                    </dt>
                    <dd className="text-soft-brown">{original.category}</dd>
                  </>
                )}
                {collection && (
                  <>
                    <dt className="uppercase tracking-[0.15em] text-taupe">
                      Collection
                    </dt>
                    <dd className="text-soft-brown">
                      <Link
                        href={collectionPath(collection.slug)}
                        className="underline underline-offset-4 hover:text-olive"
                      >
                        {collection.title}
                      </Link>
                    </dd>
                  </>
                )}
                <dt className="uppercase tracking-[0.15em] text-taupe">Year</dt>
                <dd className="text-soft-brown">{original.year}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Framing</dt>
                <dd className="text-soft-brown">{original.framed ? "Framed" : "Unframed"}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Signed</dt>
                <dd className="text-soft-brown">{original.signature}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Ships</dt>
                <dd className="text-soft-brown">Within the United States</dd>
              </dl>
              <p className="mt-4 font-serif text-base italic text-soft-brown">
                This is an original, hand-painted work of art, not a print or
                reproduction.
              </p>

              <div className="mt-8">
                {status.sold ? (
                  <p className="inline-block border border-sand px-6 py-3 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
                    Collected
                    <span className="sr-only">
                      . This original has been sold and is no longer available.
                    </span>
                  </p>
                ) : status.purchasable && status.priceCents !== null ? (
                  <>
                    <p className="font-sans text-xs uppercase tracking-[0.18em] text-olive">
                      Available Original
                    </p>
                    <p className="mt-2 font-display text-3xl tracking-tight">
                      {formatPrice(status.priceCents)}
                    </p>
                    <p className="mt-2 font-sans text-sm text-soft-brown">
                      Shipping: {formatPrice(original.shippingCents)} within the United States
                    </p>
                    <div className="mt-5">
                      <BuyButton slug={original.slug} />
                    </div>
                  </>
                ) : (
                  <p className="font-serif italic text-taupe">
                    This piece isn’t available to purchase right now.
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-5 text-lg leading-relaxed text-soft-brown">
              {original.description.map((block) => {
                const text = typeof block === "string" ? block : block.italic;
                return typeof block === "string" ? (
                  <p key={text}>{text}</p>
                ) : (
                  <p key={text} className="italic">
                    {text}
                  </p>
                );
              })}
            </div>
          </div>

          <ShippingReturns />

          {others.length > 0 && (
            <section
              aria-labelledby="more-originals-heading"
              className="mt-20 border-t border-sand/60 pt-12"
            >
              <div className="flex items-baseline justify-between gap-6">
                <h2
                  id="more-originals-heading"
                  className="font-display text-2xl tracking-tight sm:text-3xl"
                >
                  {collection ? `More from ${collection.title}` : "More originals"}
                </h2>
                <Link
                  href={collection ? collectionPath(collection.slug) : "/originals"}
                  className="font-sans text-xs uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
                >
                  {collection ? "View the collection" : "View all"}
                </Link>
              </div>
              <ul className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {others.map(({ original: other, status: otherStatus }) => (
                  <li key={other.slug}>
                    <OriginalCard original={other} status={otherStatus} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
