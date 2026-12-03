import Image from "next/image";
import Link from "next/link";
import type { Original } from "@/data/site-content";
import { formatPrice, type OriginalStatus } from "@/lib/originals";

interface OriginalCardProps {
  original: Original;
  status: OriginalStatus;
}

export default function OriginalCard({ original, status }: OriginalCardProps) {
  const image = original.images[0];

  return (
    <Link
      href={`/originals/${original.slug}`}
      className="group block"
      aria-label={`${original.title}${status.sold ? " (sold)" : ""}`}
    >
      <div className="border border-sand/50 bg-oatmeal/60 p-2.5 shadow-[0_1px_6px_rgba(102,81,66,0.07)]">
        {/* 4:3 keeps the whole canvas in frame; only background is trimmed. */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`object-cover transition-opacity group-hover:opacity-90 ${
              status.sold ? "opacity-80" : ""
            }`}
          />
        </div>
      </div>
      <h3 className="mt-5 font-display text-xl tracking-tight">
        {original.title}
      </h3>
      <p className="mt-1 font-serif italic text-taupe">{original.medium}</p>
      <p className="mt-3 inline-flex items-center gap-2 font-sans text-xs uppercase tracking-[0.18em] text-olive">
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-olive" />
        {status.sold
          ? "Sold"
          : status.priceCents !== null
            ? formatPrice(status.priceCents)
            : "View piece"}
      </p>
    </Link>
  );
}
