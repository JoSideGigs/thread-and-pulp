import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const onTheSunnySide: Original = {
  title: "On the Sunny Side",
  slug: "on-the-sunny-side",
  subject: "Yellow daffodils in a blue pitcher",
  medium: "Acrylic on stretched canvas",
  dimensions: "6 × 6 in",
  shippingCents: shippingCentsFor("6 × 6 in"),
  orientation: "Square",
  year: 2026,
  sku: "TPA-SWT-002",
  framed: false,
  signature: "Lower right",
  shortDescription:
    "Buttery yellow daffodils in a little blue pitcher against a rosy pink backdrop.",
  description: [
    "A cheerful gathering of buttery yellow daffodils spills from a little blue pitcher against a rosy pink backdrop. Playful shadows and warm hues capture the simple pleasure of bringing a little sunshine indoors.",
    "Part of the Sunshine & Other Wild Things mini collection.",
  ],
  images: [
    {
      src: "/images/on-the-sunny-side-daffodils-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of yellow daffodils with orange centers in a small blue pitcher against a rosy pink background by Ashley Webster.",
      width: 1594,
      height: 1600,
    },
  ],
  seoTitle: "On the Sunny Side | Thread & Pulp Atelier",
  metaDescription:
    "On the Sunny Side is an original 6 × 6 acrylic painting of yellow daffodils in a blue pitcher on a rosy pink background by Ashley Webster.",
  tags: ["Daffodils", "Yellow", "Pink", "Still Life", "Floral Art", "Original Acrylic", "Mini Collection", "Small Works"],
  collection: "sunshine-and-other-wild-things",
  related: ["a-little-carried-away", "a-certain-boldness", "a-sweet-little-commotion"],
  // No sandbox product exists yet, so local previews show no price.
  stripeProductIds: {
    sandbox: "",
    live: "prod_VpMQ8mfDfbtYtC",
  },
  published: true,
  createdAt: "2026-12-17",
};
