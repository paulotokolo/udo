import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import HeroSection from "@/components/sections/hero";
import FeaturesSection from "@/components/sections/features";
import SolutionsSection from "@/components/sections/solutions";
import TechnologySection from "@/components/sections/technology";
import StatsSection from "@/components/sections/stats";
import CTASection from "@/components/sections/cta";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <HeroSection />
        <FeaturesSection />
        <SolutionsSection />
        <TechnologySection />
        <StatsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
