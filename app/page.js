import Navbar from "@/components/layouts/navbar";
import Hero from "@/components/sections/hero";
import AboutSection from "@/components/sections/about";
import ProgrammesSection from "@/components/sections/programmes";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutSection />
      <ProgrammesSection />
    </>
  );
}
