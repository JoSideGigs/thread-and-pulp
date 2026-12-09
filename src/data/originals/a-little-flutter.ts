import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aLittleFlutter: Original = {
  title: "A Little Flutter",
  slug: "a-little-flutter",
  subject: "Parrot Tulip",
  medium: "Acrylic on stretched canvas",
  dimensions: "8 × 10 in",
  shippingCents: shippingCentsFor("8 × 10 in"),
  orientation: "Portrait",
  year: 2026,
  sku: "TPA-AGS-004",
  framed: false,
  signature: "Lower right",
  shortDescription: "A close-up parrot tulip with ruffled peach, blush and ivory petals against a cheerful light blue background.",
  description: [
    "Beautifully unruly petals unfold in shades of peach, blush, creamy ivory and buttery yellow against a cheerful light blue background. Painted up close, the parrot tulip fills the canvas with its wonderfully imperfect folds, sweeping curves and expressive color.",
    "A Little Flutter celebrates the playful personality of a flower that refuses to fit neatly into place. Its petals seem almost caught in motion, bringing a little whimsy and unexpected joy to the collection.",
    "An original acrylic painting from the A Garden of Small Things collection.",
  ],
  images: [
    {
      src: "/images/a-little-flutter-parrot-tulip-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Close-up original acrylic painting of a peach, ivory and yellow parrot tulip with ruffled petals against a light blue background by Ashley Webster.",
      width: 1258,
      height: 1600,
    },
  ],
  seoTitle: "A Little Flutter | Parrot Tulip Original Acrylic Painting | Thread & Pulp Atelier",
  metaDescription: "A Little Flutter is an original 8 × 10 acrylic parrot tulip painting featuring peach and ivory petals on a light blue background by Ashley Webster.",
  tags: ["Parrot Tulip","Tulip","Peach","Blue","Botanical Art","Floral Art","Original Acrylic","Small Works"],
  collection: "a-garden-of-small-things",
  related: ["in-full-glory","sweet-nothings"],
  stripeProductIds: {
    sandbox: "prod_VmNLvd2K44gv9q",
    live: "prod_VmNYaKilRnEWXw",
  },
  published: false,
  createdAt: "2026-12-09",
};
