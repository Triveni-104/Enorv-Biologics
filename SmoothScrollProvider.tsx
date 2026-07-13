import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import OurFocus from "@/components/sections/OurFocus";
import IndustriesNarrative from "@/components/sections/IndustriesNarrative";
import Statistics from "@/components/sections/Statistics";
import Mission from "@/components/sections/Mission";
import Solutions from "@/components/sections/Solutions";
import Careers from "@/components/sections/Careers";
import Contact from "@/components/sections/Contact";

/**
 * ENORV BIOLOGICS — Home Page
 *
 * Section order and background rhythm:
 *   Hero               → Deep Green (#004741)
 *   About              → Warm Sand (#F0EDE4)
 *   OurFocus           → Deep Green (#004741)
 *   IndustriesNarrative→ Dark (#111111)
 *   Statistics         → Warm Sand (#F0EDE4)
 *   Mission            → Deep Green (#004741)
 *   Solutions          → Warm Sand (#F0EDE4)
 *   Careers            → Dark (#111111)
 *   Contact            → Deep Green (#004741)
 *   Footer             → Deep Green (#004741)
 */
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <OurFocus />
      <IndustriesNarrative />
      <Statistics />
      <Mission />
      <Solutions />
      <Careers />
      <Contact />
      <Footer />
    </main>
  );
}
