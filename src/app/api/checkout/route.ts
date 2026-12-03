import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getOriginalBySlug } from "@/data/originals";
import { getDefaultPrice, isSold } from "@/lib/originals";
import { US_SHIPPING_CENTS, US_SHIPPING_LABEL } from "@/lib/shipping";
import { getStripe } from "@/lib/stripe";

const UNAVAILABLE_MESSAGE =
  "Checkout is temporarily unavailable. Please try again in a moment.";

// Stripe requires expires_at to be at least 30 minutes after creation, so a
// bare now + 30 min can be rejected by a second of latency. One extra minute
// keeps the full 30 minutes usable.
const SESSION_LIFETIME_SECONDS = 31 * 60;

export async function POST(request: NextRequest) {
  let slug: unknown;
  try {
    const body = await request.json();
    slug = body?.slug;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  // The client only names the listing; product and price come from the repo
  // and Stripe, never from the request.
  const original = typeof slug === "string" ? getOriginalBySlug(slug) : undefined;
  const previewing = (await draftMode()).isEnabled;
  if (!original || (!original.published && !previewing)) {
    return NextResponse.json(
      { ok: false, error: "That piece could not be found." },
      { status: 404 },
    );
  }

  try {
    const stripe = getStripe();
    const product = await stripe.products.retrieve(original.stripeProductId, {
      expand: ["default_price"],
    });

    if (isSold(product)) {
      return NextResponse.json(
        { ok: false, error: "Sorry, this piece has already been sold." },
        { status: 409 },
      );
    }

    const price = getDefaultPrice(product);
    if (!product.active || !price) {
      console.error(
        `checkout route: product for ${original.slug} is inactive or has no usable USD default price`,
      );
      return NextResponse.json(
        { ok: false, error: UNAVAILABLE_MESSAGE },
        { status: 500 },
      );
    }

    const origin = request.nextUrl.origin;
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: price.id, quantity: 1 }],
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: US_SHIPPING_LABEL,
            fixed_amount: { amount: US_SHIPPING_CENTS, currency: "usd" },
          },
        },
      ],
      expires_at: Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS,
      success_url: `${origin}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/originals/${original.slug}`,
      metadata: { product_id: product.id, slug: original.slug },
    });

    if (!session.url) {
      console.error("checkout route: Stripe returned a session without a url");
      return NextResponse.json(
        { ok: false, error: UNAVAILABLE_MESSAGE },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, url: session.url });
  } catch (error) {
    // Log the message only; never forward Stripe details to the client.
    console.error(
      "checkout route: Stripe request failed",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { ok: false, error: UNAVAILABLE_MESSAGE },
      { status: 500 },
    );
  }
}
