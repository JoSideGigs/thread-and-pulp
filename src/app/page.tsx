import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import PrintCollectionNote from "@/components/PrintCollectionNote";
import CollectionGrid from "@/components/CollectionGrid";
import CollectionFeature from "@/components/CollectionFeature";
import OriginalsSection from "@/components/OriginalsSection";
import AboutSection from "@/components/AboutSection";
import AtelierPostSection from "@/components/AtelierPostSection";
import { originalsCollections } from "@/data/collections";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <HeroSection />
        {/* Newest collection first, directly below the hero. */}
        {originalsCollections.map((collection) => (
          <CollectionFeature key={collection.slug} collection={collection} />
        ))}
        <OriginalsSection />
        <AboutSection />
        <AtelierPostSection />
        <PrintCollectionNote />
        <CollectionGrid />
      </main>
      <SiteFooter />
    </div>
  );
}
