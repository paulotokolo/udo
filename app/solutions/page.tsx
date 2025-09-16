import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SolutionsHero from "@/components/solutions/solutions-hero";
import SolutionsOverview from "@/components/solutions/solutions-overview";
import ComparisonSection from "@/components/solutions/comparison-section";
import ImplementationSection from "@/components/solutions/implementation-section";

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <SolutionsHero />
        <SolutionsOverview />
        <ComparisonSection />
        <ImplementationSection />
      </main>
      <Footer />
    </div>
  );
}