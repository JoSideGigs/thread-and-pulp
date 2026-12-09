import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const sweetNothings: Original = {
  title: "Sweet Nothings",
  slug: "sweet-nothings",
  subject: "Sweet Peas",
  medium: "Acrylic on stretched canvas",
  dimensions: "8 × 10 in",
  shippingCents: shippingCentsFor("8 × 10 in"),
  orientation: "Portrait",
  year: 2026,
  sku: "TPA-AGS-003",
  framed: false,
  signature: "Lower right",
  shortDescription: "Romantic pink and ivory sweet peas with curling green tendrils against a soft butter-yellow background.",
  description: [
    "Soft pink and creamy ivory sweet peas climb across a warm butter-yellow background, their ruffled petals accompanied by playful curling tendrils and deep green leaves. Delicate buds and winding stems give the composition a natural, slightly untamed quality.",
    "Romantic and a little whimsical, Sweet Nothings captures the carefree charm of a cottage garden in bloom. It is a celebration of life's little joys, filled with warmth, movement and personality.",
    "An original acrylic painting from the A Garden of Small Things collection.",
  ],
  images: [
    {
      src: "/images/sweet-nothings-sweet-peas-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of pink and white sweet pea flowers with curling green tendrils against a butter-yellow background by Ashley Webster.",
      width: 1246,
      height: 1600,
    },
  ],
  seoTitle: "Sweet Nothings | Sweet Peas Original Acrylic Painting | Thread & Pulp Atelier",
  metaDescription: "Sweet Nothings is an original 8 × 10 acrylic painting of pink and ivory sweet peas on a butter-yellow background by Ashley Webster.",
  tags: ["Sweet Peas","Pink","Yellow","Cottage Garden","Botanical Art","Floral Art","Original Acrylic","Small Works"],
  collection: "a-garden-of-small-things",
  related: ["a-quiet-grace","for-the-joy-of-it"],
  stripeProductIds: {
    sandbox: "prod_VmNLOCJRPXHPKO",
    live: "prod_VmNYkCVxCsWetD",
  },
  published: false,
  createdAt: "2026-12-09",
};
