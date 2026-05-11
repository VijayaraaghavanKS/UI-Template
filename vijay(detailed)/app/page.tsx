import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Menu } from "@/components/sections/Menu";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Visit } from "@/components/sections/Visit";
import { Reservation } from "@/components/sections/Reservation";
import { Footer } from "@/components/sections/Footer";
import { MobileBar } from "@/components/sections/MobileBar";

export default function HomePage() {
  return (
    <main className="relative pb-[88px] md:pb-0">
      <Nav />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Testimonials />
      <Visit />
      <Reservation />
      <Footer />
      <MobileBar />
    </main>
  );
}
