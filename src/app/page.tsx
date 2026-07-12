import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import CollectionGrid from "@/components/CollectionGrid";
import ProductTypeGrid from "@/components/ProductTypeGrid";
import OriginalsSection from "@/components/OriginalsSection";
import PatternFeature from "@/components/PatternFeature";
import AboutSection from "@/components/AboutSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <div id="top">
      <SiteHeader />
      <main>
        <HeroSection />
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
