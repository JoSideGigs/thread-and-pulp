import Image from "next/image";
import Link from "next/link";
import type { Original } from "@/data/site-content";
import { formatPrice, type OriginalStatus } from "@/lib/originals";

interface OriginalCardProps {
  original: Original;
  status: OriginalStatus;
  sizes?: string;
  // Load right away; for cards that are visible without scrolling.
  eager?: boolean;
}

export default function OriginalCard({
  original,
  status,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  eager = false,
}: OriginalCardProps) {
  const image = original.images[0];

  return (
    <Link
      href={`/originals/${original.slug}`}
      className="group block"
      aria-label={`${original.title}${status.sold ? " (sold, no longer available)" : ""}`}
    >
      {/* Uniform square tile; contain keeps the whole painting in view. */}
      <div className="border border-sand/50 bg-paper shadow-[0_1px_6px_rgba(102,81,66,0.07)]">
        <div className="relative aspect-square">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            loading={eager ? "eager" : undefined}
            sizes={sizes}
            className={`object-contain p-3 transition-opacity group-hover:opacity-90 ${
              status.sold ? "opacity-80" : ""
            }`}
          />
        </div>
      </div>
      <h3 className="mt-5 font-display text-xl tracking-tight">
        {original.title}
      </h3>
      <p className="mt-1 font-serif italic text-taupe">
        {original.medium} · {original.dimensions}
      </p>
      <p className="mt-3 inline-flex items-center gap-2 font-sans text-sm uppercase tracking-[0.18em] text-deep-brown">
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-olive" />
        {status.sold
          ? "Collected"
          : status.priceCents !== null
            ? formatPrice(status.priceCents)
            : "View piece"}
      </p>
    </Link>
  );
}
