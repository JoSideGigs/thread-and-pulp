import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aQuietGrace: Original = {
  title: "A Quiet Grace",
  slug: "a-quiet-grace",
  subject: "Lily of the Valley",
  medium: "Acrylic on stretched canvas",
  dimensions: "8 × 10 in",
  shippingCents: shippingCentsFor("8 × 10 in"),
  orientation: "Portrait",
  year: 2026,
  sku: "TPA-AGS-001",
  framed: false,
  signature: "Lower right",
  shortDescription: "Delicate ivory lily of the valley blossoms and sweeping green leaves against a rich olive background.",
  description: [
    "Delicate ivory bells hang from gracefully arching stems, nestled among sweeping green leaves against a rich olive background. Inspired by the understated elegance of lily of the valley, A Quiet Grace celebrates the beauty of simplicity and the charm of nature's smallest details.",
    "Layers of green, soft cream highlights and visible brushstrokes bring warmth and depth to this intimate botanical study. Gentle in character yet rich in color, it is a little reminder that beauty doesn't always need to announce itself.",
    "An original acrylic painting from the A Garden of Small Things collection.",
  ],
  images: [
    {
      src: "/images/a-quiet-grace-lily-of-the-valley-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of white lily of the valley flowers with sweeping green leaves against an olive green background by Ashley Webster.",
      width: 1247,
      height: 1600,
    },
  ],
  seoTitle: "A Quiet Grace | Lily of the Valley Original Acrylic Painting | Thread & Pulp Atelier",
  metaDescription: "A Quiet Grace is an original 8 × 10 acrylic painting of lily of the valley on an olive green background by Ashley Webster of Thread & Pulp Atelier.",
  tags: ["Lily of the Valley","Green","Ivory","Botanical Art","Floral Art","Original Acrylic","Small Works"],
  collection: "a-garden-of-small-things",
  related: ["a-little-daydream","sweet-nothings"],
  stripeProductIds: {
    sandbox: "prod_VmNLq4QaGfEZr6",
    live: "prod_VmNVq4WKSnsYBB",
  },
  published: false,
  createdAt: "2026-12-09",
};
