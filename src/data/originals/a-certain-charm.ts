import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aCertainCharm: Original = {
  title: "A Certain Charm",
  slug: "a-certain-charm",
  medium: "Acrylic on stretched canvas",
  dimensions: "12 × 12 in",
  shippingCents: shippingCentsFor("12 × 12 in"),
  framed: false,
  signature: "Signed by the artist before shipping",
  subject: "White Magnolia",
  orientation: "Square",
  year: 2026,
  sku: "TPA-AGS-007",
  shortDescription:
    "An elegant ivory magnolia with winding branches and green leaves extending beyond a deep plum color block on lavender.",
  description: [
    "A luminous ivory magnolia unfolds against a deep plum color block, framed by a soft lavender background. Winding branches, unopened buds and rich green leaves extend beyond the geometric boundaries, creating a balance between traditional botanical beauty and contemporary composition.",
    "A Certain Charm captures the timeless elegance of the magnolia with an unexpected touch of color and whimsy. Gentle curves and expressive brushwork soften the structured background, giving this familiar Southern bloom a personality all its own.",
    "An original acrylic painting from the A Garden of Small Things collection.",
  ],
  images: [
    {
      src: "/images/a-certain-charm-magnolia-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original square acrylic painting of a white magnolia with green leaves and buds extending beyond a dark purple color block on a lavender background by Ashley Webster.",
      width: 1586,
      height: 1600,
    },
    {
      src: "/images/a-certain-charm-alt-1.jpg",
      alt: "A Certain Charm, an acrylic magnolia painting on lavender and deep plum, resting on a floor against a white brick wall.",
      width: 901,
      height: 1015,
    },
    {
      src: "/images/a-certain-charm-alt-2.jpg",
      alt: "A Certain Charm, an acrylic magnolia painting on lavender and deep plum, propped against a brick column.",
      width: 901,
      height: 885,
    },
    {
      src: "/images/a-certain-charm-room.png",
      alt: "A Certain Charm shown in a walnut frame on a cream wall above a wooden console with a vase of magnolia branches, a brass bowl, and stacked books.",
      width: 1448,
      height: 1086,
      caption: "Shown framed for illustration. Sold unframed.",
    },
  ],
  seoTitle:
    "A Certain Charm | White Magnolia Original Acrylic Painting | Thread & Pulp Atelier",
  metaDescription:
    "A Certain Charm is an original 12 × 12 acrylic magnolia painting featuring ivory flowers, green foliage and lavender and plum color blocking.",
  tags: [
    "Magnolia",
    "Purple",
    "Lavender",
    "Ivory",
    "Color Block",
    "Southern Botanical",
    "Floral Art",
    "Original Acrylic",
  ],
  collection: "a-garden-of-small-things",
  related: ["for-the-joy-of-it", "in-her-own-time"],
  stripeProductIds: {
    sandbox: "prod_VjtFkGhHmlCLan",
    live: "prod_VjtFkGhHmlCLan",
  },
  published: true,
  createdAt: "2026-12-02",
};
