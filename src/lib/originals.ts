import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";
import { cache } from "react";
import type Stripe from "stripe";
import type { Original } from "@/data/site-content";
import { originals } from "@/data/originals";
import type { OriginalsCollection } from "@/data/collections";
import { getProductId, getStripe } from "@/lib/stripe";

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

function toStatus(product: Stripe.Product): OriginalStatus {
  const price = getDefaultPrice(product);
  const sold = isSold(product);
  return {
    priceCents: price?.unit_amount ?? null,
    currency: price?.currency ?? null,
    sold,
    purchasable: product.active && price !== null && !sold,
  };
}

const RETRY_PAUSE_MS = 400;

// One Stripe request for every listing. Retries once after a short pause; if
// that also fails the error propagates (and so is never cached).
async function requestProducts(ids: string[]): Promise<Stripe.Product[]> {
  const request = () =>
    getStripe().products.list({
      ids,
      limit: 100,
      expand: ["data.default_price"],
    });
  try {
    return (await request()).data;
  } catch {
    await new Promise((resolve) => setTimeout(resolve, RETRY_PAUSE_MS));
    return (await request()).data;
  }
}

// Requests that arrive while a lookup is running (e.g. a browser prefetching
// every listing link) wait for that one call instead of making their own.
let inFlight: Promise<Stripe.Product[]> | null = null;
function fetchProducts(ids: string[]): Promise<Stripe.Product[]> {
  inFlight ??= requestProducts(ids).finally(() => {
    inFlight = null;
  });
  return inFlight;
}

// Cached briefly across requests. The Stripe webhook's revalidatePath calls
// refresh this entry along with the pages when a sale happens; the short
// lifetime bounds how stale it can ever be. Checkout re-checks Stripe itself.
const loadProducts = unstable_cache(fetchProducts, ["stripe-originals"], {
  revalidate: 30,
});

// Shared by everything rendered in the same request.
const getStatuses = cache(
  async (): Promise<Map<string, OriginalStatus> | null> => {
    try {
      // A listing may have no product in the current mode (e.g. no sandbox
      // copy); it then shows no price or Buy button.
      const ids = originals.map(getProductId).filter(Boolean);
      const products = await loadProducts(ids);
      return new Map(products.map((p) => [p.id, toStatus(p)]));
    } catch (error) {
      // Never report "sold" because Stripe was unreachable; show no price/Buy.
      console.error(
        "originals: could not load Stripe products",
        error instanceof Error ? error.message : error,
      );
      return null;
    }
  },
);

export async function getOriginalStatus(
  original: Original,
): Promise<OriginalStatus> {
  const statuses = await getStatuses();
  const status = statuses?.get(getProductId(original)) ?? UNAVAILABLE;
  // Marked collected in the listing file (gift, in-person sale).
  if (original.collected) {
    return { ...status, sold: true, purchasable: false };
  }
  return status;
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
