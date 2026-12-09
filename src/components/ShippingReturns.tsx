import { contactEmail } from "@/data/site-content";

const mailto = `mailto:${contactEmail}`;
const linkClass = "underline underline-offset-4 hover:text-olive";
const labelClass = "font-display italic text-deep-brown";

export default function ShippingReturns() {
  return (
    <section
      aria-labelledby="shipping-returns-heading"
      className="mt-20 border-t border-sand/60 pt-12"
    >
      <h2
        id="shipping-returns-heading"
        className="font-display text-2xl tracking-tight sm:text-3xl"
      >
        Shipping &amp; returns
      </h2>
      <div className="mt-6 max-w-2xl space-y-5 leading-relaxed text-soft-brown">
        <p>
          <span className={labelClass}>Shipping.</span> Each original is
          carefully packed and usually ships within 5 business days, insured
          and tracked, to addresses within the United States. Shipping is
          calculated by size and shown at checkout.
        </p>
        <p>
          <span className={labelClass}>Returns.</span> If the painting isn’t
          right for your space,{" "}
          <a href={mailto} className={linkClass}>
            contact us
          </a>{" "}
          within 7 days of delivery to arrange a return. The piece must come
          back in its original condition and packaging. Return shipping is the
          buyer’s responsibility. The original shipping charge is not refunded.
        </p>
        <p>
          <span className={labelClass}>Damage.</span> If your painting arrives
          damaged,{" "}
          <a href={mailto} className={linkClass}>
            email us
          </a>{" "}
          within 3 days of delivery with photos of the piece and the
          packaging, and we’ll make it right.
        </p>
      </div>
    </section>
  );
}
