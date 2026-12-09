import { draftMode } from "next/headers";
import type Stripe from "stripe";
import type { Original } from "@/data/site-content";
import { originals } from "@/data/originals";
import type { OriginalsCollection } from "@/data/collections";
import { getStripe } from "@/lib/stripe";

export interface OriginalStatus {
  priceCents: number | null;
  currency: string | null;
  sold: boolean;
  purchasable: boolean;
}

const UNAVAILABLE: OriginalStatus = {
  priceCents: null,
  currency: null,
  sold: false,
  purchasable: false,
};

export function isSold(product: Stripe.Product): boolean {
  return product.metadata?.sold === "true";
}

// The expanded default price, or null when the product has none usable.
export function getDefaultPrice(product: Stripe.Product): Stripe.Price | null {
  const price = product.default_price;
  if (!price || typeof price === "string") return null;
  if (price.unit_amount === null || price.currency !== "usd") return null;
  return price;
}

export async function getOriginalStatus(
  original: Original,
): Promise<OriginalStatus> {
  try {
    const product = await getStripe().products.retrieve(
      original.stripeProductId,
      { expand: ["default_price"] },
    );
    const price = getDefaultPrice(product);
    const sold = isSold(product);
    return {
      priceCents: price?.unit_amount ?? null,
      currency: price?.currency ?? null,
      sold,
      purchasable: product.active && price !== null && !sold,
    };
  } catch (error) {
    // Never report "sold" because Stripe was unreachable; show no price/Buy.
    console.error(
      `originals: could not load Stripe product for ${original.slug}`,
      error instanceof Error ? error.message : error,
    );
    return UNAVAILABLE;
  }
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100);
}

export interface Listing {
  original: Original;
  status: OriginalStatus;
}

// Published listings (plus unpublished ones in Draft Mode), available pieces
// first and newest first within each group, then sold pieces.
export async function getListings(): Promise<Listing[]> {
  const { isEnabled } = await draftMode();
  const visible = originals.filter((o) => o.published || isEnabled);
  const listings = await Promise.all(
    visible.map(async (original) => ({
      original,
      status: await getOriginalStatus(original),
    })),
  );
  return listings.sort(
    (a, b) =>
      Number(a.status.sold) - Number(b.status.sold) ||
      b.original.createdAt.localeCompare(a.original.createdAt),
  );
}

// A collection's pieces in the collection's own order. Unpublished pieces are
// included only in Draft Mode, because they come from getListings().
export async function getCollectionListings(
  collection: OriginalsCollection,
): Promise<Listing[]> {
  const listings = await getListings();
  return collection.pieces.flatMap((slug) => {
    const listing = listings.find(({ original }) => original.slug === slug);
    return listing ? [listing] : [];
  });
}
