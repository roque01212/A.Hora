import { Navbar } from "./assets/components/layout/Navbar";
import { HeroSection } from "./assets/components/sections/HeroSection";
import { FeaturesSection } from "./assets/components/sections/FeaturesSection";
import { TrustSection } from "./assets/components/sections/TrustSection";
import { BenefitsSection } from "./assets/components/sections/BenefitsSection";
import { Footer } from "./assets/components/layout/Footer";

export const AhoraSalud = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <TrustSection />
      <BenefitsSection />
      <Footer />
    </main>
  );
};
