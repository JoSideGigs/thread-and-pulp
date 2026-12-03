import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import CommissionsTeaser from "@/components/CommissionsTeaser";
import CollectionGrid from "@/components/CollectionGrid";
import ProductTypeGrid from "@/components/ProductTypeGrid";
import OriginalsSection from "@/components/OriginalsSection";
import PatternFeature from "@/components/PatternFeature";
import AboutSection from "@/components/AboutSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import SiteFooter from "@/components/SiteFooter";

// On-demand revalidation comes from the Stripe webhook; this is a fallback.
export const revalidate = 3600;

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <HeroSection />
        <CommissionsTeaser />
        <CollectionGrid />
        <ProductTypeGrid />
        <OriginalsSection />
        <PatternFeature />
        <AboutSection />
        <NewsletterSignup />
      </main>
      <SiteFooter />
    </div>
  );
}
