import Image from "next/image";
import Link from "next/link";
import { draftMode } from "next/headers";
import { collectionPath, type OriginalsCollection } from "@/data/collections";
import { getOriginalBySlug } from "@/data/originals";

export default async function CollectionFeature({
  collection,
}: {
  collection: OriginalsCollection;
}) {
  const { feature } = collection;
  const pieces = feature.pieces.flatMap((slug) => {
    const original = getOriginalBySlug(slug);
    return original ? [original] : [];
  });
  // Stay hidden from visitors until the featured pieces are published.
  const visible =
    (await draftMode()).isEnabled || pieces.every((o) => o.published);
  if (!visible || pieces.length === 0) return null;

  const headingId = `${collection.slug}-feature-heading`;
  const fourUp = pieces.length === 4;

  return (
    <section
      aria-labelledby={headingId}
      className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20"
    >
      <div className="max-w-2xl">
        <p className="flex items-center gap-3 font-sans text-xs uppercase tracking-[0.25em] text-olive">
          <span aria-hidden="true" className="h-px w-8 bg-olive/60" />
          {feature.eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-5 font-display text-3xl tracking-tight sm:text-[2.5rem]"
        >
          {collection.title}
        </h2>
        <div className="mt-5 space-y-4 text-lg leading-relaxed text-soft-brown">
          {feature.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>

      <ul
        className={
          fourUp
            ? "mt-12 grid grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4"
            : "mt-12 grid gap-8 sm:grid-cols-3"
        }
      >
        {pieces.map((original) => {
          const image = original.images[0];
          return (
            <li key={original.slug}>
              <Link
                href={`/originals/${original.slug}`}
                className="group block"
              >
                {/* Natural aspect ratio so each painting is shown whole. */}
                <div className="border border-sand/50 bg-paper p-2 shadow-[0_1px_6px_rgba(102,81,66,0.07)] sm:p-3">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={
                      fourUp
                        ? "(min-width: 1152px) 260px, (min-width: 1024px) 23vw, 45vw"
                        : "(min-width: 1152px) 360px, (min-width: 640px) 30vw, 100vw"
                    }
                    className="h-auto w-full transition-opacity group-hover:opacity-90"
                  />
                </div>
                <p className="mt-4 font-display text-lg tracking-tight">
                  {original.title}
                </p>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-12 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
        <Link
          href={collectionPath(collection.slug)}
          className="w-full border border-soft-brown px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-deep-brown transition-colors hover:border-olive hover:bg-olive hover:text-paper sm:w-auto"
        >
          Explore the Collection
        </Link>
        {feature.shopButton && (
          <Link
            href="/originals"
            className="w-full border border-sand px-8 py-4 text-center font-sans text-xs uppercase tracking-[0.2em] text-soft-brown transition-colors hover:border-olive hover:text-deep-brown sm:w-auto"
          >
            Shop Original Art
          </Link>
        )}
      </div>
    </section>
  );
}
