import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { TrustStrip } from "@/components/sections/trust-strip";
import { Services } from "@/components/sections/services";
import { WhyLumen } from "@/components/sections/why-lumen";
import { Process } from "@/components/sections/process";
import { Doctor } from "@/components/sections/doctor";
import { BeforeAfter } from "@/components/sections/before-after";
import { Testimonials } from "@/components/sections/testimonials";
import { Pricing } from "@/components/sections/pricing";
import { FAQ } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { SectionDivider } from "@/components/section-divider";
import { FloatingCTA } from "@/components/floating-cta";

export default function Page() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <TrustStrip />
      <SectionDivider />
      <Services />
      <WhyLumen />
      <SectionDivider glyph="·" />
      <Process />
      <Doctor />
      <SectionDivider />
      <BeforeAfter />
      <Testimonials />
      <SectionDivider glyph="·" />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingCTA />
    </main>
  );
}
