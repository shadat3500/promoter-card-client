import Navigation from "@/react-app/components/Navigation";
import HeroSection from "@/react-app/components/HeroSection";
import VenueTypesBar from "@/react-app/components/VenueTypesBar";
import WhyFlyersAreDead from "@/react-app/components/WhyFlyersAreDead";
import HowItWorks from "@/react-app/components/HowItWorks";
import GamificationSection from "@/react-app/components/GamificationSection";
import LandingPageFeatures from "@/react-app/components/LandingPageFeatures";
import BenefitsSections from "@/react-app/components/BenefitsSections";
import PricingSection from "@/react-app/components/PricingSection";
import FAQSection from "@/react-app/components/FAQSection";
import FooterCTA from "@/react-app/components/FooterCTA";
import FloatingWhatsApp from "@/react-app/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <VenueTypesBar />
      <WhyFlyersAreDead />
      <HowItWorks />
      <GamificationSection />
      <LandingPageFeatures />
      <BenefitsSections />
      <PricingSection />
      <FAQSection />
      <FooterCTA />
      <FloatingWhatsApp />
    </div>
  );
}
