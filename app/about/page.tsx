import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import AboutHero from "@/components/about/about-hero";
import CompanyStory from "@/components/about/company-story";
import TeamSection from "@/components/about/team-section";
import ValuesSection from "@/components/about/values-section";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <AboutHero />
        <CompanyStory />
        <ValuesSection />
        <TeamSection />
      </main>
      <Footer />
    </div>
  );
}