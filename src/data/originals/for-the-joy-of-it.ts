import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const forTheJoyOfIt: Original = {
  title: "For the Joy of It",
  slug: "for-the-joy-of-it",
  subject: "Pink Anemone",
  medium: "Acrylic on stretched canvas",
  dimensions: "12 × 12 in",
  shippingCents: shippingCentsFor("12 × 12 in"),
  orientation: "Square",
  year: 2026,
  sku: "TPA-AGS-006",
  framed: false,
  signature: "Lower right",
  shortDescription: "An expressive pink anemone extending beyond a raspberry color block, surrounded by lush green foliage and warm coral tones.",
  description: [
    "A sweeping pink anemone reaches beyond a bold raspberry color block, its petals unfolding in expressive layers of blush, rose and creamy white. Deep green leaves and a rich plum center balance the warmth of the coral-pink background.",
    "For the Joy of It is a celebration of color, creativity and the simple pleasure of making something beautiful. The flower refuses to stay within its painted boundaries, creating a playful contrast between geometric structure and the natural freedom of botanical forms.",
    "Expressive, cheerful and unapologetically pink.",
    "An original acrylic painting from the A Garden of Small Things collection.",
  ],
  images: [
    {
      src: "/images/for-the-joy-of-it-pink-anemone-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original square acrylic painting of a large pink anemone extending beyond a raspberry pink color block on a coral background by Ashley Webster.",
      width: 1599,
      height: 1600,
    },
  ],
  seoTitle: "For the Joy of It | Pink Anemone Original Acrylic Painting | Thread & Pulp Atelier",
  metaDescription: "For the Joy of It is an original 12 × 12 acrylic painting of a pink anemone with expressive petals and bold geometric color blocking.",
  tags: ["Anemone","Pink","Coral","Color Block","Contemporary Botanical","Floral Art","Original Acrylic"],
  collection: "a-garden-of-small-things",
  related: ["a-certain-charm","sweet-nothings"],
  stripeProductIds: {
    sandbox: "prod_VmNL3BdAlQy0hP",
    live: "prod_VmNZisrUoybV3X",
  },
  published: false,
  createdAt: "2026-12-09",
};
