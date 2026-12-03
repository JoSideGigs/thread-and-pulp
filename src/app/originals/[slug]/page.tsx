import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import BuyButton from "@/components/BuyButton";
import { getOriginalBySlug, originals } from "@/data/originals";
import { formatPrice, getOriginalStatus } from "@/lib/originals";
import { US_SHIPPING_CENTS } from "@/lib/shipping";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;
export const dynamicParams = false;

export function generateStaticParams() {
  return originals.map((original) => ({ slug: original.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const original = getOriginalBySlug(slug);
  if (!original) return {};

  const path = `/originals/${original.slug}`;
  const image = original.images[0];
  return {
    title: original.seoTitle,
    description: original.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      title: original.seoTitle,
      description: original.metaDescription,
      type: "website",
      url: path,
      images: [{ url: image.src, alt: image.alt }],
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

  const status = await getOriginalStatus(original);

  return (
    <div id="top">
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
          <Link
            href="/originals"
            className="font-sans text-xs uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
          >
            ← All originals
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-8">
              {original.images.map((image, index) => (
                <figure key={image.src}>
                  <div className="border border-sand/50 bg-oatmeal/60 p-2.5 shadow-[0_1px_6px_rgba(102,81,66,0.07)]">
                    {/* Natural aspect ratio so the artwork is never cropped. */}
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={image.width}
                      height={image.height}
                      priority={index === 0}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="h-auto w-full"
                    />
                  </div>
                  {image.caption && (
                    <figcaption className="mt-3 font-serif text-sm italic text-taupe">
                      {image.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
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
                <dt className="uppercase tracking-[0.15em] text-taupe">Medium</dt>
                <dd className="text-soft-brown">{original.medium}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Size</dt>
                <dd className="text-soft-brown">{original.dimensions}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Framing</dt>
                <dd className="text-soft-brown">
                  {original.framed ? "Framed" : "Unframed"}
                </dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Signed</dt>
                <dd className="text-soft-brown">{original.signature}</dd>
                <dt className="uppercase tracking-[0.15em] text-taupe">Ships</dt>
                <dd className="text-soft-brown">Within the United States</dd>
              </dl>

              <div className="mt-8 space-y-5 text-lg leading-relaxed text-soft-brown">
                {original.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10">
                {status.sold ? (
                  <p className="inline-block border border-sand px-6 py-3 font-sans text-xs uppercase tracking-[0.18em] text-taupe">
                    Sold
                  </p>
                ) : status.purchasable && status.priceCents !== null ? (
                  <>
                    <p className="font-display text-3xl tracking-tight">
                      {formatPrice(status.priceCents)}
                    </p>
                    <p className="mt-2 font-sans text-sm text-soft-brown">
                      Shipping: {formatPrice(US_SHIPPING_CENTS)} within the
                      United States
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
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
