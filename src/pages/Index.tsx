import HeroSection from "@/components/HeroSection";
import ProductIntroSection from "@/components/ProductIntroSection";
import BenefitsSection from "@/components/BenefitsSection";
import ComparisonSection from "@/components/ComparisonSection";
import SocialProofSection from "@/components/SocialProofSection";
import UsageSection from "@/components/UsageSection";
import PricingSection from "@/components/PricingSection";
import OfferSection from "@/components/OfferSection";
import FAQSection from "@/components/FAQSection";

const Index = () => {
  return (
    <main className="min-h-screen">
      {/* Section 1: Hero Section (Immersive Visual) */}
      <HeroSection />
      
      {/* Section 2: Product Intro Section (Diagonal Split Layout) */}
      <ProductIntroSection />
      
      {/* Section 3: Benefits Section (Zigzag Layout) */}
      <BenefitsSection />
      
      {/* Section 4: Comparison Section (Interactive Table Look) */}
      <ComparisonSection />
      
      {/* Section 5: Social Proof Section (Masonry Grid Reviews) */}
      <SocialProofSection />
      
      {/* Section 6: Usage Section (Infographic Style) */}
      <UsageSection />
      
      {/* Section 7: Pricing Section (Card Carousel) */}
      <PricingSection />
      
      {/* Section 8: Offer & Urgency Section (Full Banner) */}
      <OfferSection />
      
      {/* Section 9: FAQ + Final CTA Section (Accordion + Sticky Button) */}
      <FAQSection />
    </main>
  );
};

export default Index;