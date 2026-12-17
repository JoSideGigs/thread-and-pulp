export interface OriginalsCollection {
  slug: string;
  title: string;
  subtitle: string;
  description: string[];
  shortDescription: string;
  seoTitle: string;
  metaDescription: string;
  // Display order on the collection page.
  pieces: string[];
  // Small label above the title on the collection page.
  label: string;
  // "three" suits larger collections; "two" shows a mini collection two by two.
  grid: "three" | "two";
  // Slug of the piece used as the page's social sharing image.
  shareImagePiece: string;
  // Homepage feature block.
  feature: {
    eyebrow: string;
    paragraphs: string[];
    pieces: string[];
    // Also show a "Shop Original Art" button beside the collection button.
    shopButton?: boolean;
  };
  // One-line mention on the Originals page, and the text of its link.
  banner: string;
  linkLabel: string;
  // Optional: let a buyer take every piece in one purchase. Each piece is
  // charged at its own Stripe price; only the shipping differs (one box).
  // The offer shows only while every piece is still available.
  fullSet?: { shippingCents: number };
}

export const gardenOfSmallThings: OriginalsCollection = {
  slug: "a-garden-of-small-things",
  title: "A Garden of Small Things",
  subtitle: "A little garden, gathered one painting at a time.",
  description: [
    "A Garden of Small Things is a collection of eight original botanical paintings inspired by the beauty, movement and individuality of flowers.",
    "From the delicate bells of lily of the valley to the beautifully unruly petals of a parrot tulip, each painting celebrates something different about the natural world. Soft colors meet unexpected contrasts, delicate details meet expressive brushstrokes, and familiar flowers take on personalities of their own.",
    "Painted by hand in acrylic, the collection brings together intimate botanical studies and larger statement pieces, each with its own little bit of character.",
    "A celebration of the things that grow, the things that bloom and the joy found in noticing them.",
  ],
  shortDescription:
    "Eight original acrylic paintings celebrating the individuality of flowers through expressive brushwork, thoughtful color and botanical detail. A little garden of artwork to collect, gather and make your own.",
  seoTitle: "A Garden of Small Things | Thread & Pulp Atelier",
  metaDescription:
    "Explore A Garden of Small Things, a collection of eight original acrylic botanical paintings by Ashley Webster, available at Thread & Pulp Atelier.",
  pieces: [
    "a-quiet-grace",
    "a-little-daydream",
    "sweet-nothings",
    "for-the-joy-of-it",
    "in-her-own-time",
    "a-certain-charm",
    "a-little-flutter",
    "in-full-glory",
  ],
  label: "Original Fine Art",
  grid: "three",
  shareImagePiece: "in-her-own-time",
  feature: {
    eyebrow: "The Botanical Collection",
    paragraphs: [
      "A little garden of eight original botanical paintings, gathered together through expressive brushwork, thoughtful color and a love for the things that grow.",
      "From intimate floral studies to larger statement pieces, discover one-of-a-kind artwork painted by hand.",
    ],
    pieces: ["a-quiet-grace", "a-little-daydream", "a-little-flutter"],
    shopButton: true,
  },
  banner: "A Garden of Small Things, eight original botanical paintings.",
  linkLabel: "View the collection",
};

// To add another mini collection: copy this block, list its pieces, and add
// it to originalsCollections below. Its page, homepage feature, Originals
// mention and sitemap entry all follow from this data.
export const sunshineAndOtherWildThings: OriginalsCollection = {
  slug: "sunshine-and-other-wild-things",
  title: "Sunshine & Other Wild Things",
  subtitle:
    "A little sunshine, a little whimsy, and flowers with minds of their own.",
  description: [
    "Sunshine & Other Wild Things is a collection of four small original paintings inspired by the simple joy of color, freshly gathered flowers, and the wonderfully untamed nature of things that grow.",
    "From ruffled petals to striped pottery and wandering shadows, each piece was painted to bring a little personality and a happy pop of color into the everyday corners of your home.",
  ],
  shortDescription:
    "Four small original acrylic paintings, each 6 × 6 inches, full of color, freshly gathered flowers, and a little everyday sunshine.",
  seoTitle: "Sunshine & Other Wild Things | Thread & Pulp Atelier",
  metaDescription:
    "Explore Sunshine & Other Wild Things, a mini collection of four original 6 × 6 acrylic flower paintings by Ashley Webster at Thread & Pulp Atelier.",
  pieces: [
    "a-little-carried-away",
    "on-the-sunny-side",
    "a-certain-boldness",
    "a-sweet-little-commotion",
  ],
  label: "A Mini Collection",
  grid: "two",
  shareImagePiece: "on-the-sunny-side",
  feature: {
    eyebrow: "New Mini Collection",
    paragraphs: [
      "Four little paintings with plenty of personality. A joyful gathering of colorful blooms, playful shadows, and a little everyday sunshine.",
    ],
    pieces: [
      "a-little-carried-away",
      "on-the-sunny-side",
      "a-certain-boldness",
      "a-sweet-little-commotion",
    ],
  },
  banner:
    "Sunshine & Other Wild Things, a mini collection of four small paintings.",
  linkLabel: "Explore the Mini Collection",
  // One box for all four, instead of four separate shipping charges.
  fullSet: { shippingCents: 1695 },
};

// Newest first; this is the order used on the homepage and Originals page.
export const originalsCollections = [
  sunshineAndOtherWildThings,
  gardenOfSmallThings,
];

export function getCollection(slug: string): OriginalsCollection | undefined {
  return originalsCollections.find((c) => c.slug === slug);
}

export function collectionPath(slug: string): string {
  return `/originals/collections/${slug}`;
}
