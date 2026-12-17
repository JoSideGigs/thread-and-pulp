import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aSweetLittleCommotion: Original = {
  title: "A Sweet Little Commotion",
  slug: "a-sweet-little-commotion",
  subject: "Pink and ivory sweet peas in a striped vase",
  medium: "Acrylic on stretched canvas",
  dimensions: "6 × 6 in",
  shippingCents: shippingCentsFor("6 × 6 in"),
  orientation: "Square",
  year: 2026,
  sku: "TPA-SWT-004",
  framed: false,
  signature: "Lower right",
  shortDescription:
    "Pink and ivory sweet peas tumbling from a green-and-cream striped vase.",
  description: [
    "A delightful tangle of pink and ivory sweet peas tumbles from a green-and-cream striped vase. Wandering stems, playful shadows, and unexpected colors capture the beauty of things left just a little untamed.",
    "Part of the Sunshine & Other Wild Things mini collection.",
  ],
  images: [
    {
      src: "/images/a-sweet-little-commotion-sweet-peas-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of pink and ivory sweet peas in a green-and-cream striped vase against a green background with a blue shadow by Ashley Webster.",
      width: 1600,
      height: 1574,
    },
  ],
  seoTitle: "A Sweet Little Commotion | Thread & Pulp Atelier",
  metaDescription:
    "A Sweet Little Commotion is an original 6 × 6 acrylic painting of pink and ivory sweet peas in a striped vase by Ashley Webster.",
  tags: ["Sweet Peas", "Pink", "Green", "Still Life", "Floral Art", "Original Acrylic", "Mini Collection", "Small Works"],
  collection: "sunshine-and-other-wild-things",
  related: ["a-little-carried-away", "on-the-sunny-side", "a-certain-boldness"],
  // No sandbox product exists yet, so local previews show no price.
  stripeProductIds: {
    sandbox: "",
    live: "prod_VpMRXzEaxH2gNA",
  },
  published: true,
  createdAt: "2026-12-17",
};
