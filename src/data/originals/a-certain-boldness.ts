import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aCertainBoldness: Original = {
  title: "A Certain Boldness",
  slug: "a-certain-boldness",
  subject: "Purple iris against a yellow background",
  medium: "Acrylic on stretched canvas",
  dimensions: "6 × 6 in",
  shippingCents: shippingCentsFor("6 × 6 in"),
  orientation: "Square",
  year: 2026,
  sku: "TPA-SWT-003",
  framed: false,
  signature: "Lower right",
  shortDescription:
    "A purple iris in plum, violet, and lavender against a buttery yellow background.",
  description: [
    "Rich shades of plum, violet, and lavender unfold against a buttery yellow background. Sweeping brushstrokes and ruffled petals celebrate the confidence and wonderfully dramatic character of a single bloom.",
    "Part of the Sunshine & Other Wild Things mini collection.",
  ],
  images: [
    {
      src: "/images/a-certain-boldness-purple-iris-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of a purple iris with golden beards and green leaves against a buttery yellow background by Ashley Webster.",
      width: 1576,
      height: 1600,
    },
  ],
  seoTitle: "A Certain Boldness | Thread & Pulp Atelier",
  metaDescription:
    "A Certain Boldness is an original 6 × 6 acrylic painting of a purple iris on a buttery yellow background by Ashley Webster of Thread & Pulp Atelier.",
  tags: ["Iris", "Purple", "Yellow", "Floral Art", "Original Acrylic", "Mini Collection", "Small Works"],
  collection: "sunshine-and-other-wild-things",
  related: ["a-little-carried-away", "on-the-sunny-side", "a-sweet-little-commotion"],
  // No sandbox product exists yet, so local previews show no price.
  stripeProductIds: {
    sandbox: "",
    live: "prod_VpMQm7xfwc2wDY",
  },
  published: true,
  createdAt: "2026-12-17",
};
