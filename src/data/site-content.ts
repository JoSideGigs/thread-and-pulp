// All images live in /public/images and are referenced by URL path so
// entries are easy to update when assets are renamed or replaced.

export interface NavItem {
  label: string;
  href: string;
  emphasized?: boolean;
}

export interface Collection {
  name: string;
  description: string;
  image?: string;
  imageAlt?: string;
  status: "Currently in development";
}

export interface OriginalImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

// Price and sold status are intentionally absent: Stripe is the source of
// truth for both (see src/lib/originals.ts).
// A plain string is a paragraph; { italic } renders as an italic line.
export type DescriptionBlock = string | { italic: string };

export interface Original {
  title: string;
  slug: string;
  // What the painting depicts, e.g. "Lily of the Valley".
  subject: string;
  medium: string;
  dimensions: string;
  // US shipping charge in cents, set from the size (see src/data/shipping.ts).
  shippingCents: number;
  orientation: string;
  year: number;
  sku: string;
  framed: boolean;
  // Where the artist's signature appears on the piece.
  signature: string;
  shortDescription: string;
  // One entry per paragraph.
  description: DescriptionBlock[];
  images: OriginalImage[];
  seoTitle: string;
  metaDescription: string;
  tags: string[];
  // Optional classification shown in the details list, e.g. "Botanical Still
  // Life". Display only; there is no category page.
  category?: string;
  // Set true for a piece that left the studio without a website sale (a gift,
  // an in-person sale). It shows as Collected and cannot be bought, whatever
  // Stripe says.
  collected?: boolean;
  // Slug of the collection this piece belongs to (see src/data/collections.ts).
  collection?: string;
  // Slugs of hand-picked related pieces; falls back to the automatic row.
  related?: string[];
  // Stripe product per mode; getProductId() in src/lib/stripe.ts picks one.
  stripeProductIds: { sandbox: string; live: string };
  // Unpublished listings are hidden everywhere except in Draft Mode preview.
  published: boolean;
  // ISO date; used to sort available pieces newest first.
  createdAt: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export const brandLogo = {
  image: "/images/TPA_Brand_HeaderLogo_OliveBranch_Horizontal_v01.png",
  alt: "Thread & Pulp Atelier",
  width: 1748,
  height: 441,
};

export const navigation: NavItem[] = [
  { label: "Originals", href: "/originals" },
  { label: "Textile Studio", href: "/#textile-studio" },
  { label: "Commissions", href: "/commissions" },
  { label: "About", href: "/#about" },
  { label: "Join the Studio List", href: "/#notify", emphasized: true },
];

export const collections: Collection[] = [
  {
    name: "The China Cabinet Collection",
    description:
      "Blue-and-white vessels, heirloom tableware, and the collected beauty of a well-loved china cabinet.",
    image: "/images/TPA_ChinaCabinet_Vase01.png",
    imageAlt:
      "Framed watercolor of a blue-and-white chinoiserie ginger jar painted with peonies and flowering branches, hung on a sunlit plaster wall.",
    status: "Currently in development",
  },
  {
    name: "Little Miss Teacup",
    description:
      "A tender tea-party collection of painted china, delicate florals, and pieces made for little hosts.",
    image: "/images/TPA_LittleMiss_teacup01.png",
    imageAlt:
      "Watercolor painting of a scalloped teacup and saucer scattered with pink rosebuds and blue forget-me-nots, resting on soft linen beside color swatches.",
    status: "Currently in development",
  },
  {
    name: "Southern Waters",
    description:
      "Fish, bobbers, crawfish, and familiar details inspired by days spent near Southern water.",
    image: "/images/TPA_SouthernWaters_FishingBobberSet01_StyledFlatLay_v01.png",
    imageAlt:
      "Set of three watercolor studies of vintage fishing bobbers in red, navy, green, and yellow, laid out on soft cream linen beside dried flowers.",
    status: "Currently in development",
  },
  {
    name: "The Bramble Collection",
    description:
      "Blackberries, blossoms, leaves, and the soft abundance of a Southern summer.",
    image: "/images/TPA_Bramble_BlackberryPattern01_TablescapeMockup_v01.png",
    imageAlt:
      "Outdoor table set with a blackberry-and-blossom patterned runner and napkins, cream dishes, a bowl of fresh blackberries, and garden flowers.",
    status: "Currently in development",
  },
];

export const commissionSteps = [
  {
    title: "Share your idea",
    description:
      "Tell us what you’d like painted, the size, and your timeline.",
  },
  {
    title: "We’ll talk it through",
    description: "Ashley follows up with options and a quote.",
  },
  {
    title: "Reserve your spot",
    description:
      "A 50% deposit starts the work, and the balance is due before delivery.",
  },
];

// Public studio contact address, used for mailto links.
export const siteUrl = "https://threadandpulp.com";

export const contactEmail = "threadandpulpatelier@gmail.com";

export const footerLinks: FooterLink[] = [
  { label: "Email", href: `mailto:${contactEmail}` },
];
