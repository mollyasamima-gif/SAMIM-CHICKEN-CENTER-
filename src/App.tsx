import { IntroLoader } from './components/IntroLoader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProductsSection } from './components/ProductsSection';
import { WhyUsSection } from './components/WhyUsSection';
import { SpecialEventsSection } from './components/SpecialEventsSection';
import { GallerySection } from './components/GallerySection';
import { OwnerAndMapSection } from './components/OwnerAndMapSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#0D2119]">
      <IntroLoader />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <ProductsSection />
        <WhyUsSection />
        <SpecialEventsSection />
        <GallerySection />
        <OwnerAndMapSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
