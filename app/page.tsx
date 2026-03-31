import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { AdvisorySection } from "@/components/sections/AdvisorySection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { DiscretionSection } from "@/components/sections/DiscretionSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { PresenceSection } from "@/components/sections/PresenceSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <MissionSection />
        <AdvisorySection />
        <ServicesSection />
        <ClientsSection />
        <DiscretionSection />
        <IndustriesSection />
        <PresenceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
