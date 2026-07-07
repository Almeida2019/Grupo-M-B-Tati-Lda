/*
 * DESIGN: Industrial Precision
 * Homepage overview. Each section teases a dedicated page and links out.
 * Navbar / Footer / floating actions live in the shared Layout.
 */
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import WhyUsSection from "@/components/WhyUsSection";
import AboutSection from "@/components/AboutSection";
import PartnersSection from "@/components/PartnersSection";
import EventsSection from "@/components/EventsSection";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <WhyUsSection />
      <AboutSection />
      <PartnersSection />
      <EventsSection />
      <CtaBand />
    </>
  );
}
