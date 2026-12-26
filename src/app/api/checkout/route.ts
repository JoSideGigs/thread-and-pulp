import type Stripe from "stripe";
import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { collectionPath, getCollection } from "@/data/collections";
import { getOriginalBySlug } from "@/data/originals";
import { getDefaultPrice, isSold } from "@/lib/originals";
import { getProductId, getStripe } from "@/lib/stripe";

const UNAVAILABLE_MESSAGE =
  "Checkout is temporarily unavailable. Please try again in a moment.";

// Stripe requires expires_at to be at least 30 minutes after creation, so a
// bare now + 30 min can be rejected by a second of latency. One extra minute
// keeps the full 30 minutes usable.
const SESSION_LIFETIME_SECONDS = 31 * 60;

type CheckoutLine = { price: string; quantity: 1 };

interface CheckoutPlan {
  lines: CheckoutLine[];
  shippingCents: number;
  cancelPath: string;
  metadata: Record<string, string>;
}

type PlanResult =
  | { ok: true; plan: CheckoutPlan }
  | { ok: false; error: string; status: number };

const NOT_FOUND: PlanResult = {
  ok: false,
  error: "That piece could not be found.",
  status: 404,
};
const UNAVAILABLE: PlanResult = {
  ok: false,
  error: UNAVAILABLE_MESSAGE,
  status: 500,
};

// One piece. The client only names the listing; product and price come from
// the repo and Stripe, never from the request.
async function planSingle(
  slug: string,
  previewing: boolean,
): Promise<PlanResult> {
  const original = getOriginalBySlug(slug);
  if (!original || (!original.published && !previewing)) return NOT_FOUND;
  if (original.collected) {
    return {
      ok: false,
      error: "Sorry, this piece has already been sold.",
      status: 409,
    };
  }

  const product = await getStripe().products.retrieve(getProductId(original), {
    expand: ["default_price"],
  });
  if (isSold(product)) {
    return {
      ok: false,
      error: "Sorry, this piece has already been sold.",
      status: 409,
    };
  }
  const price = getDefaultPrice(product);
  if (!product.active || !price) {
    console.error(
      `checkout route: product for ${original.slug} is inactive or has no usable USD default price`,
    );
    return UNAVAILABLE;
  }
  return {
    ok: true,
    plan: {
      lines: [{ price: price.id, quantity: 1 }],
      shippingCents: original.shippingCents,
      cancelPath: `/originals/${original.slug}`,
      metadata: { product_id: product.id, slug: original.slug },
    },
  };
}

// Every piece of a collection in one purchase. Each piece is charged at its
// own Stripe price; the collection sets the single shipping charge. Refused
// unless every piece is still available.
async function planFullSet(
  slug: string,
  previewing: boolean,
): Promise<PlanResult> {
  const collection = getCollection(slug);
  if (!collection?.fullSet) return NOT_FOUND;

  const pieces = collection.pieces.flatMap((pieceSlug) => {
    const original = getOriginalBySlug(pieceSlug);
    return original ? [original] : [];
  });
  if (
    pieces.length !== collection.pieces.length ||
    pieces.some((o) => !o.published && !previewing)
  ) {
    return NOT_FOUND;
  }
  if (pieces.some((o) => o.collected)) {
    return {
      ok: false,
      error:
        "Sorry, a piece from this set has been sold, so the full set is no longer available.",
      status: 409,
    };
  }

  const ids = pieces.map(getProductId);
  const { data: products } = await getStripe().products.list({
    ids,
    limit: 100,
    expand: ["data.default_price"],
  });

  const lines: CheckoutLine[] = [];
  for (const id of ids) {
    const product = products.find((p) => p.id === id);
    if (!product) {
      console.error(`checkout route: full set product ${id} was not found`);
      return UNAVAILABLE;
    }
    if (isSold(product)) {
      return {
        ok: false,
        error:
          "Sorry, a piece from this set has just been sold, so the full set is no longer available.",
        status: 409,
      };
    }
    const price = getDefaultPrice(product);
    if (!product.active || !price) {
      console.error(
        `checkout route: full set product ${id} is inactive or has no usable USD default price`,
      );
      return UNAVAILABLE;
    }
    lines.push({ price: price.id, quantity: 1 });
  }

  return {
    ok: true,
    plan: {
      lines,
      shippingCents: collection.fullSet.shippingCents,
      cancelPath: collectionPath(collection.slug),
      // The webhook marks every product listed here as sold.
      metadata: { product_ids: ids.join(","), collection: collection.slug },
    },
  };
}

export async function POST(request: NextRequest) {
  let body: { slug?: unknown; collection?: unknown } | null;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 },
    );
  }

  const previewing = (await draftMode()).isEnabled;

  try {
    const result =
      typeof body?.collection === "string"
        ? await planFullSet(body.collection, previewing)
        : typeof body?.slug === "string"
          ? await planSingle(body.slug, previewing)
          : NOT_FOUND;
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: result.error },
        { status: result.status },
      );
    }
    const { plan } = result;

    const origin = request.nextUrl.origin;
    const sessionParams: Stripe.Checkout.SessionCreateParams = {
      mode: "payment",
      line_items: plan.lines,
      shipping_address_collection: { allowed_countries: ["US"] },
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            display_name: "Standard shipping (US)",
            fixed_amount: { amount: plan.shippingCents, currency: "usd" },
          },
        },
      ],
      expires_at: Math.floor(Date.now() / 1000) + SESSION_LIFETIME_SECONDS,
      success_url: `${origin}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${plan.cancelPath}`,
      metadata: plan.metadata,
    };
    let session: Stripe.Checkout.Session;
    try {
      // Stripe shows a "keep me updated" checkbox where the law allows. The
      // webhook adds buyers who tick it to The Atelier Post.
      session = await getStripe().checkout.sessions.create({
        ...sessionParams,
        consent_collection: { promotions: "auto" },
      });
    } catch (error) {
      // If Stripe will not offer the checkbox, the sale still goes ahead.
      console.error(
        "checkout route: could not offer the updates checkbox; continuing without it",
        error instanceof Error ? error.message : error,
      );
      session = await getStripe().checkout.sessions.create(sessionParams);
    }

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
