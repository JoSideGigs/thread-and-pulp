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
  status: "Opening Soon";
}

export interface ProductType {
  name: string;
  description: string;
  image?: string;
  status: "Available at Launch";
}

export interface OriginalPreview {
  title: string;
  medium: "Original watercolor";
  availability: "Available at launch";
  image: string;
  imageAlt: string;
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
  { label: "Collections", href: "/#collections" },
  { label: "Originals", href: "/#originals" },
  { label: "Commissions", href: "/commissions" },
  { label: "Patterns & Textiles", href: "/#patterns" },
  { label: "About", href: "/#about" },
  { label: "Notify Me", href: "/#notify", emphasized: true },
];

export const heroImage = {
  image: "/images/TPA_Bramble_Blackberry01_StyledFlatLay_v01.png",
  alt: "Original blackberry watercolor on deckle-edged handmade paper, laid on natural linen beside a fine brush and ceramic dish in warm window light.",
};

export const collections: Collection[] = [
  {
    name: "The China Cabinet Collection",
    description:
      "Blue-and-white vessels, heirloom tableware, and the collected beauty of a well-loved china cabinet.",
    image: "/images/TPA_ChinaCabinet_Vase01.png",
    imageAlt:
      "Framed watercolor of a blue-and-white chinoiserie ginger jar painted with peonies and flowering branches, hung on a sunlit plaster wall.",
    status: "Opening Soon",
  },
  {
    name: "Little Miss Teacup",
    description:
      "A tender tea-party collection of painted china, delicate florals, and pieces made for little hosts.",
    image: "/images/TPA_LittleMiss_teacup01.png",
    imageAlt:
      "Watercolor painting of a scalloped teacup and saucer scattered with pink rosebuds and blue forget-me-nots, resting on soft linen beside color swatches.",
    status: "Opening Soon",
  },
  {
    name: "Southern Waters",
    description:
      "Fish, bobbers, crawfish, and familiar details inspired by days spent near Southern water.",
    image: "/images/TPA_SouthernWaters_FishingBobberSet01_StyledFlatLay_v01.png",
    imageAlt:
      "Set of three watercolor studies of vintage fishing bobbers in red, navy, green, and yellow, laid out on soft cream linen beside dried flowers.",
    status: "Opening Soon",
  },
  {
    name: "The Bramble Collection",
    description:
      "Blackberries, blossoms, leaves, and the soft abundance of a Southern summer.",
    image: "/images/TPA_Bramble_BlackberryPattern01_TablescapeMockup_v01.png",
    imageAlt:
      "Outdoor table set with a blackberry-and-blossom patterned runner and napkins, cream dishes, a bowl of fresh blackberries, and garden flowers.",
    status: "Opening Soon",
  },
];

export const productTypes: ProductType[] = [
  {
    name: "Original Paintings",
    description:
      "One-of-a-kind watercolor paintings created by Ashley in the studio.",
    status: "Available at Launch",
  },
  {
    name: "Art Prints",
    description:
      "Archival reproductions designed to preserve the softness and detail of the original painting.",
    status: "Available at Launch",
  },
  {
    name: "Patterns & Textiles",
    description:
      "Hand-painted motifs translated into repeating patterns, fabric, wallpaper, and linens.",
    status: "Available at Launch",
  },
  {
    name: "Home Goods",
    description:
      "Artful pieces for the table, bedroom, kitchen, and collected home.",
    status: "Available at Launch",
  },
];

export const originals: OriginalPreview[] = [
  {
    title: "Orchid Study",
    medium: "Original watercolor",
    availability: "Available at launch",
    image: "/images/TPA_Studio_Orchid01_FramedMockup_v01.png",
    imageAlt:
      "Framed watercolor of a soft lavender orchid with a single bud, standing on a wooden table beside a speckled vase of dried flowers.",
  },
  {
    title: "Tulip Study",
    medium: "Original watercolor",
    availability: "Available at launch",
    image: "/images/TPA_Studio_YellowTulip01_FramedMockup_v01.png",
    imageAlt:
      "Framed watercolor of a yellow tulip with sweeping green leaves, resting on a linen-draped table next to a stoneware vase.",
  },
  {
    title: "Magnolia Study",
    medium: "Original watercolor",
    availability: "Available at launch",
    image: "/images/TPA_Original_Magnolia01_FramedMockup_v01.png",
    imageAlt:
      "Framed watercolor of an open white magnolia blossom on a leafy branch, hanging on a plaster wall above a wooden sideboard.",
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

export const patternFeatureImage = {
  image: "/images/TPA_SouthernWaters_FishingBobberPattern01_BedroomMockup_v01.png",
  alt: "Bedroom styled with fishing-bobber patterned curtains and pillow shams, a navy quilt on a wooden bed, and a framed fish painting on the wall.",
};

export const aboutImage = {
  image: "/images/TPA_Studio_YellowBellPepper01_StyledProcess_v01.png",
  alt: "Three views of a yellow bell pepper watercolor in progress in the studio, surrounded by paint palettes, brushes, and linen.",
};

export const footerLinks: FooterLink[] = [
  { label: "Instagram", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "Email", href: "#" },
];
