import { Header } from "@/components/Header";
import { SharkBanner } from "@/components/SharkBanner";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { WhySection } from "@/components/WhySection";
import { PatentBadges } from "@/components/PatentBadges";
import { LeadForm } from "@/components/LeadForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <SharkBanner />
      <Header />
      <main>
        <Hero />
        <ProblemSection />
        <SolutionSection />
        <WhySection />
        <PatentBadges />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
