import Stripe from "stripe";
import type { Original } from "@/data/site-content";

let client: Stripe | undefined;

export function getStripe(): Stripe {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  client ??= new Stripe(secretKey);
  return client;
}

// True when the configured secret key is a live-mode key (secret or restricted).
export function isLiveMode(): boolean {
  const key = process.env.STRIPE_SECRET_KEY ?? "";
  return key.startsWith("sk_live_") || key.startsWith("rk_live_");
}

// The Stripe product for a listing in the current mode.
export function getProductId(original: Original): string {
  const ids = original.stripeProductIds;
  return isLiveMode() ? ids.live : ids.sandbox;
}
