import type Stripe from "stripe";
import type { Original } from "@/data/site-content";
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
