import { LanguageProvider } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WingsSection from "@/components/WingsSection";
import FloorPlansSection from "@/components/FloorPlansSection";
import ApartmentDesignsSection from "@/components/ApartmentDesignsSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import ProgressSection from "@/components/ProgressSection";
import LocationSection from "@/components/LocationSection";
import GallerySection from "@/components/GallerySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

// Replace this with your actual logo path when you upload it
// Example: import companyLogo from "@/assets/company-logo.png";
const companyLogo = undefined; // Set to your logo import when ready

const Index = () => {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <Header logo={companyLogo} />
        <main>
          <HeroSection />
          <WingsSection />
          <FloorPlansSection />
          <ApartmentDesignsSection />
          <AmenitiesSection />
          <ProgressSection />
          <LocationSection />
          <GallerySection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer logo={companyLogo} />
      </div>
    </LanguageProvider>
  );
};

export default Index;
