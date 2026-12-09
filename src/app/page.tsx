import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import PrintCollectionNote from "@/components/PrintCollectionNote";
import CollectionGrid from "@/components/CollectionGrid";
import GardenFeature from "@/components/GardenFeature";
import OriginalsSection from "@/components/OriginalsSection";
import AboutSection from "@/components/AboutSection";
import NewsletterSignup from "@/components/NewsletterSignup";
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
        <GardenFeature />
        <OriginalsSection />
        <AboutSection />
        <PrintCollectionNote />
        <CollectionGrid />
        <NewsletterSignup />
      </main>
      <SiteFooter />
    </div>
  );
}
