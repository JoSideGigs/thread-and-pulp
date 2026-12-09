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
};

export const originalsCollections = [gardenOfSmallThings];

export function getCollection(slug: string): OriginalsCollection | undefined {
  return originalsCollections.find((c) => c.slug === slug);
}

export function collectionPath(slug: string): string {
  return `/originals/collections/${slug}`;
}
