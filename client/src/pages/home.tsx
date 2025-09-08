import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import TrendsSection from "@/components/trends-section";
import AdoptionSection from "@/components/adoption-section";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <TrendsSection />
      <AdoptionSection />
    </div>
  );
}
