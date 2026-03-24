import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import IntroSection from "@/components/IntroSection";
import ConceptSection from "@/components/ConceptSection";
import ProductSection from "@/components/ProductSection";
import FloorPlansSection from "@/components/FloorPlansSection";
import LocationSection from "@/components/LocationSection";
import FinalCTASection from "@/components/FinalCTASection";
import FloatingForm from "@/components/FloatingForm";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <IntroSection />
      <ConceptSection />
      <ProductSection />
      <FloorPlansSection />
      <LocationSection />
      <FinalCTASection />
      <Footer />
      <FloatingForm />
      <WhatsAppFloat />
    </main>
  );
}
