import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import TechnologyHero from "@/components/technology/technology-hero";
import TechStackSection from "@/components/technology/tech-stack-section";
import InfrastructureSection from "@/components/technology/infrastructure-section";
import SecuritySection from "@/components/technology/security-section";
import APISection from "@/components/technology/api-section";

export default function TechnologyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <TechnologyHero />
        <TechStackSection />
        <InfrastructureSection />
        <SecuritySection />
        <APISection />
      </main>
      <Footer />
    </div>
  );
}