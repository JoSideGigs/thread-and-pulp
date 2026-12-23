import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PurchaseEvent, {
  type PurchaseSummary,
} from "@/components/PurchaseEvent";
import { getStripe } from "@/lib/stripe";

export const metadata: Metadata = {
  title: "Thank You | Thread & Pulp Atelier",
  robots: { index: false, follow: false },
};

// Order totals for Analytics, read from Stripe using the session id Stripe
// puts in the address. Amounts and item names only; no customer details.
async function getPurchase(sessionId: unknown): Promise<PurchaseSummary | null> {
  if (typeof sessionId !== "string" || !sessionId.startsWith("cs_")) {
    return null;
  }
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price.product"],
    });
    if (session.payment_status !== "paid" || session.amount_total === null) {
      return null;
    }
    return {
      transactionId: session.id,
      value: session.amount_total / 100,
      shipping: (session.total_details?.amount_shipping ?? 0) / 100,
      items: (session.line_items?.data ?? []).map((line) => {
        const product = line.price?.product;
        return {
          item_id:
            typeof product === "string" ? product : (product?.id ?? "unknown"),
          item_name: line.description ?? "Original painting",
          price: line.amount_subtotal / 100,
          quantity: line.quantity ?? 1,
        };
      }),
    };
  } catch (error) {
    // The thank-you page must still show even if Stripe cannot be reached.
    console.error(
      "thank-you page: could not load the order for Analytics",
      error instanceof Error ? error.message : error,
    );
    return null;
  }
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>;
}) {
  const purchase = await getPurchase((await searchParams).session_id);

  return (
    <div id="top">
      <SiteHeader />
      {purchase && <PurchaseEvent purchase={purchase} />}
      <main>
        <section
          aria-labelledby="thank-you-heading"
          className="mx-auto max-w-2xl px-6 py-20 text-center lg:py-28"
        >
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-olive">
            Order received
          </p>
          <h1
            id="thank-you-heading"
            className="mt-5 font-display text-4xl tracking-tight sm:text-5xl"
          >
            Thank you.
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-soft-brown">
            Your original painting is on its way to being yours. A receipt is
            on its way to your email, and Ashley will be in touch about
            shipping.
          </p>
          <p className="mt-10">
            <Link
              href="/originals"
              className="border border-soft-brown px-8 py-3.5 font-sans text-xs uppercase tracking-[0.18em] text-deep-brown transition-colors hover:border-olive hover:bg-olive hover:text-paper"
            >
              Back to originals
            </Link>
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
