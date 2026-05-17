import Navbar from "@/components/layouts/navbar";
import Hero from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ProgrammesSection from "@/components/sections/programmes";
import CampusSection from "@/components/sections/campus";
import FeaturesSection from "@/components/sections/features";
import Testimonials from "@/components/sections/testimonials";
import CTASection from "@/components/sections/cta";
import Footer from "@/components/layouts/footer";
import StickyButtons from "@/components/layouts/sticky-buttons";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutSection />
      <ProgrammesSection />
      <CampusSection />
      <FeaturesSection />
      <Testimonials />
      <CTASection />
      <Footer />
      <StickyButtons />
    </>
  );
}
