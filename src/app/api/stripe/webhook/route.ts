import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { collectionPath, originalsCollections } from "@/data/collections";
import { isSold } from "@/lib/originals";
import { getStripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error("stripe webhook: STRIPE_WEBHOOK_SECRET is not configured");
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Signature verification needs the exact raw body, so read it as text.
  const payload = await request.text();

  let event;
  try {
    event = getStripe().webhooks.constructEvent(
      payload,
      signature,
      webhookSecret,
    );
  } catch {
    console.error("stripe webhook: signature verification failed");
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (event.type !== "checkout.session.completed") {
    return NextResponse.json({ ok: true });
  }

  const session = event.data.object;
  if (session.payment_status !== "paid") {
    return NextResponse.json({ ok: true });
  }

  // A single piece carries product_id; a full-set purchase carries a
  // comma-separated product_ids list. Every product named is marked sold.
  const productIds = [
    session.metadata?.product_id,
    ...(session.metadata?.product_ids?.split(",") ?? []),
  ].filter((id): id is string => Boolean(id));
  const slug = session.metadata?.slug;
  if (productIds.length === 0) {
    console.error(
      `stripe webhook: session ${session.id} has no product_id metadata`,
    );
    return NextResponse.json({ ok: true });
  }

  try {
    const stripe = getStripe();
    for (const productId of productIds) {
      const product = await stripe.products.retrieve(productId);
      if (isSold(product)) {
        // Another paid session already claimed this piece; needs a manual refund.
        console.error(
          `stripe webhook: ${productId} was already sold; session ${session.id} may need a refund`,
        );
      }
      await stripe.products.update(productId, { metadata: { sold: "true" } });
    }
  } catch (error) {
    // Non-2xx so Stripe retries the delivery (marking sold twice is harmless).
    console.error(
      "stripe webhook: could not mark product sold",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  revalidatePath("/");
  revalidatePath("/originals");
  for (const collection of originalsCollections) {
    revalidatePath(collectionPath(collection.slug));
  }
  if (slug && productIds.length === 1) {
    revalidatePath(`/originals/${slug}`);
  } else {
    revalidatePath("/originals/[slug]", "page");
  }

  return NextResponse.json({ ok: true });
}
