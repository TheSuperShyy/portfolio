import { Suspense, lazy } from "react";
import { Component as Preloader } from "@/components/ui/layout-preloader";
import { Component as KineticNav } from "@/components/ui/sterling-gate-kinetic-navigation";
import { WorkSection } from "@/components/sections/work-section";
import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Footer } from "@/components/sections/footer";

/* Three.js and its post-processing passes are ~600kB — around two thirds of the
   whole bundle, and needed by nothing except this hero. Splitting it out lets
   the page become interactive on a fraction of the JS, and the chunk downloads
   behind the preloader rather than blocking it. */
const Hero = lazy(() =>
  import("@/components/ui/horizon-hero-section").then((m) => ({
    default: m.Component,
  }))
);

/* Reserves the hero's ~300vh while its chunk loads, so the sections below don't
   start at the top of the page and then get pushed down when it arrives. */
function HeroPlaceholder() {
  return <div style={{ height: "300vh" }} aria-hidden />;
}

export function App() {
  return (
    <>
      <Preloader />
      <span id="top" aria-hidden className="absolute top-0" />
      <KineticNav />
      <Suspense fallback={<HeroPlaceholder />}>
        <Hero />
      </Suspense>
      <main className="site-main">
        <WorkSection />
        <AboutSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}
