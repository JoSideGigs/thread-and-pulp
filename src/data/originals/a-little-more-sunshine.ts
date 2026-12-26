import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aLittleMoreSunshine: Original = {
  title: "A Little More Sunshine",
  slug: "a-little-more-sunshine",
  subject: "Yellow tulips in a pink vase",
  medium: "Acrylic on stretched canvas",
  dimensions: "8 × 10 in",
  shippingCents: shippingCentsFor("8 × 10 in"),
  orientation: "Portrait",
  year: 2026,
  sku: "TPA-OFA-001",
  framed: false,
  signature: "Lower right",
  shortDescription:
    "A generous gathering of buttery yellow tulips in a bubblegum pink vase against leafy green.",
  description: [
    "A generous gathering of buttery yellow tulips fills a bubblegum pink vase against a leafy green background. Some blooms are just beginning to open, while others stretch in every direction. A cheerful reminder that even the most ordinary days could use a little more sunshine.",
  ],
  images: [
    {
      src: "/images/a-little-more-sunshine-yellow-tulips-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of yellow tulips in a pink vase against a leafy green background by Ashley Webster.",
      width: 1280,
      height: 1600,
    },
  ],
  seoTitle: "A Little More Sunshine | Thread & Pulp Atelier",
  metaDescription:
    "A Little More Sunshine is an original 8 × 10 acrylic painting of yellow tulips in a pink vase on a leafy green background by Ashley Webster.",
  tags: ["Tulips", "Yellow", "Pink", "Green", "Still Life", "Floral Art", "Original Acrylic", "Small Works"],
  // No sandbox product exists yet, so local previews show no price.
  stripeProductIds: {
    sandbox: "",
    live: "prod_VpMRTpT12pTANy",
  },
  published: true,
  // Gifted by the artist, December 2026. Kept on the site as a portfolio piece.
  collected: true,
  createdAt: "2026-12-17",
};
