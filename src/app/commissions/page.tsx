import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import CommissionsSection from "@/components/CommissionsSection";
import SiteFooter from "@/components/SiteFooter";

const title = "Commission a Painting | Thread & Pulp Atelier";
const description =
  "Commission a custom original watercolor from Ashley Webster at Thread & Pulp Atelier — the places, florals, catches, and memories that matter to you, painted by hand.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/commissions" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/commissions",
    images: [
      {
        url: "/images/TPA_Bramble_Blackberry01_StyledFlatLay_v01.png",
        width: 1536,
        height: 1024,
        alt: "Original blackberry watercolor painting on handmade paper, resting on linen in warm light.",
      },
    ],
  },
};

export default function CommissionsPage() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <CommissionsSection />
      </main>
      <SiteFooter />
    </div>
  );
}
