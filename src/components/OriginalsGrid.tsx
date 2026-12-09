import OriginalCard from "@/components/OriginalCard";
import type { Listing } from "@/lib/originals";

interface OriginalsGridProps {
  listings: Listing[];
  // Column classes used once there are three or more pieces.
  columns?: string;
  // Matching `sizes` hint for the three-or-more layout.
  sizes?: string;
  // How many leading cards are above the fold and should load eagerly.
  eagerCount?: number;
}

// With a small catalog the pieces get large columns instead of leaving empty
// grid slots; three or more fall back to the regular grid.
export default function OriginalsGrid({
  listings,
  columns = "sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-14",
  sizes,
  eagerCount = 0,
}: OriginalsGridProps) {
  const count = listings.length;
  const layout =
    count === 1
      ? "mx-auto max-w-xl"
      : count === 2
        ? "grid gap-12 md:grid-cols-2 lg:gap-16"
        : `grid gap-12 ${columns}`;
  const cardSizes =
    count === 1
      ? "(min-width: 640px) 576px, 100vw"
      : count === 2
        ? "(min-width: 1152px) 540px, (min-width: 768px) 45vw, 100vw"
        : sizes;

  return (
    <ul className={layout}>
      {listings.map(({ original, status }, index) => (
        <li key={original.slug}>
          <OriginalCard
            original={original}
            status={status}
            sizes={cardSizes}
            eager={index < eagerCount}
          />
        </li>
      ))}
    </ul>
  );
}
