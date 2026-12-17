import { shippingCentsFor } from "@/data/shipping";
import type { Original } from "@/data/site-content";

export const aLittleCarriedAway: Original = {
  title: "A Little Carried Away",
  slug: "a-little-carried-away",
  subject: "Pink peony against a blue background",
  medium: "Acrylic on stretched canvas",
  dimensions: "6 × 6 in",
  shippingCents: shippingCentsFor("6 × 6 in"),
  orientation: "Square",
  year: 2026,
  sku: "TPA-SWT-001",
  framed: false,
  signature: "Lower right",
  shortDescription:
    "A rosy pink peony spilling past the edges of the canvas, with a golden center against soft French blue.",
  description: [
    "Layers of rosy pink petals spill beyond the edges of the canvas, revealing a golden center against a soft French blue background. A little reminder of the joy in taking up space and getting a bit carried away.",
    "Part of the Sunshine & Other Wild Things mini collection.",
  ],
  images: [
    {
      src: "/images/a-little-carried-away-pink-peony-original-acrylic-thread-and-pulp-atelier.jpg",
      alt: "Original acrylic painting of a large pink peony with a golden center and green leaves against a French blue background by Ashley Webster.",
      width: 1600,
      height: 1600,
    },
  ],
  seoTitle: "A Little Carried Away | Thread & Pulp Atelier",
  metaDescription:
    "A Little Carried Away is an original 6 × 6 acrylic painting of a pink peony on a French blue background by Ashley Webster of Thread & Pulp Atelier.",
  tags: ["Peony", "Pink", "Blue", "Floral Art", "Original Acrylic", "Mini Collection", "Small Works"],
  collection: "sunshine-and-other-wild-things",
  related: ["on-the-sunny-side", "a-certain-boldness", "a-sweet-little-commotion"],
  // No sandbox product exists yet, so local previews show no price.
  stripeProductIds: {
    sandbox: "",
    live: "prod_VpMPdgzhrVkuFE",
  },
  published: true,
  createdAt: "2026-12-17",
};
