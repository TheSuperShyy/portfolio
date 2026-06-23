import { Component as Preloader } from "@/components/ui/layout-preloader";
import { Component as KineticNav } from "@/components/ui/sterling-gate-kinetic-navigation";
import { Component as Hero } from "@/components/ui/horizon-hero-section";
import { WorkSection } from "@/components/sections/work-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <span id="top" aria-hidden className="absolute top-0" />
      <KineticNav />
      <Hero />
      <main className="site-main">
        <WorkSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
