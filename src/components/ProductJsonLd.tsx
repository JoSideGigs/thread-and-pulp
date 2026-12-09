import type { Original } from "@/data/site-content";
import { siteUrl } from "@/data/site-content";
import type { OriginalStatus } from "@/lib/originals";

// Product structured data. Price, shipping and availability come from the live
// Stripe status and the listing's own shipping rate; when Stripe could not be
// reached there is no price to state, so no offer is emitted.
export default function ProductJsonLd({
  original,
  status,
}: {
  original: Original;
  status: OriginalStatus;
}) {
  const url = `${siteUrl}/originals/${original.slug}`;
  const hasOffer = status.priceCents !== null && (status.sold || status.purchasable);

  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: original.title,
    description: original.shortDescription,
    sku: original.sku,
    url,
    image: original.images.map((image) => `${siteUrl}${image.src}`),
    category: "Original painting",
    brand: { "@type": "Brand", name: "Thread & Pulp Atelier" },
    creator: { "@type": "Person", name: "Ashley Webster" },
    ...(hasOffer && {
      offers: {
        "@type": "Offer",
        url,
        price: ((status.priceCents ?? 0) / 100).toFixed(2),
        priceCurrency: "USD",
        availability: status.sold
          ? "https://schema.org/SoldOut"
          : "https://schema.org/InStock",
        shippingDetails: {
          "@type": "OfferShippingDetails",
          shippingRate: {
            "@type": "MonetaryAmount",
            value: (original.shippingCents / 100).toFixed(2),
            currency: "USD",
          },
          shippingDestination: {
            "@type": "DefinedRegion",
            addressCountry: "US",
          },
        },
      },
    }),
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so listing text can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
