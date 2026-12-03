import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Thank You | Thread & Pulp Atelier",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div id="top">
      <SiteHeader />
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
