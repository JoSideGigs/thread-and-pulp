import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aLittleLessTamed: Original = {
  title: "A Little Less Tamed",
  slug: "a-little-less-tamed",
  subject: "Hydrangeas in a glass vase",
  medium: "Mixed media, acrylic and oil pastels on stretched canvas",
  dimensions: "16 × 20 in",
  shippingCents: shippingCentsFor("16 × 20 in"),
  orientation: "Portrait",
  year: 2026,
  sku: "TPA-OFA-002",
  framed: false,
  signature: "Lower right",
  shortDescription:
    "Hydrangeas in soft blues, blush pinks, and creamy whites, gathered in a glass vase against a playful wash of color.",
  description: [
    "An expressive arrangement of hydrangeas in soft blues, blush pinks, and creamy whites, gathered in a glass vase against a playful wash of color. Loose brushstrokes, layered textures, and spontaneous oil pastel marks celebrate the beauty of imperfection and the joy of letting creativity wander a little.",
  ],
  images: [
    {
      src: "/images/a-little-less-tamed-hydrangeas-original-mixed-media-thread-and-pulp-atelier.jpg",
      alt: "Original mixed media painting of blue, blush pink, and white hydrangeas with green leaves in a clear glass vase against a pastel background by Ashley Webster.",
      width: 1249,
      height: 1600,
    },
  ],
  seoTitle: "A Little Less Tamed | Thread & Pulp Atelier",
  metaDescription:
    "A Little Less Tamed is an original 16 × 20 mixed media painting of hydrangeas in a glass vase, in acrylic and oil pastels, by Ashley Webster.",
  tags: ["Hydrangeas", "Blue", "Pink", "Still Life", "Floral Art", "Mixed Media", "Oil Pastel", "Statement Piece"],
  // No sandbox product exists yet, so local previews show no price.
  stripeProductIds: {
    sandbox: "",
    live: "prod_VrhZucb2duxIqB",
  },
  published: true,
  createdAt: "2026-12-23",
};
