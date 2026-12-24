import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DisciplinesSection } from "@/components/sections/DisciplinesSection";
import { HomeSection } from "@/components/sections/HomeSection";
import { JournalSection } from "@/components/sections/JournalSection";
import { MarqueeSection } from "@/components/sections/MarqueeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StudioSection } from "@/components/sections/StudioSection";
import { ScrollRevealObserver } from "@/components/ui/ScrollRevealObserver";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollRevealObserver />
      <Header />
      <main className="flex-1">
        <HomeSection />
        <MarqueeSection />
        <ServicesSection />
        <ProjectsSection />
        <DisciplinesSection />
        <ApproachSection />
        <StudioSection />
        <JournalSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
