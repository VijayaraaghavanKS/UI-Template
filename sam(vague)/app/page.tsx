import dynamic from "next/dynamic";
import { clinic } from "@/lib/content";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { MobileBookFab } from "@/components/MobileBookFab";

// Lazy-load below-the-fold sections to keep initial JS lean.
const TrustBar = dynamic(() => import("@/components/sections/TrustBar").then((m) => m.TrustBar));
const Services = dynamic(() => import("@/components/sections/Services").then((m) => m.Services));
const Stats = dynamic(() => import("@/components/sections/Stats").then((m) => m.Stats));
const About = dynamic(() => import("@/components/sections/About").then((m) => m.About));
const Doctors = dynamic(() => import("@/components/sections/Doctors").then((m) => m.Doctors));
const BeforeAfter = dynamic(() => import("@/components/sections/BeforeAfter").then((m) => m.BeforeAfter));
const Facility = dynamic(() => import("@/components/sections/Facility").then((m) => m.Facility));
const Journey = dynamic(() => import("@/components/sections/Journey").then((m) => m.Journey));
const Pricing = dynamic(() => import("@/components/sections/Pricing").then((m) => m.Pricing));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials").then((m) => m.Testimonials));
const FAQ = dynamic(() => import("@/components/sections/FAQ").then((m) => m.FAQ));
const Blog = dynamic(() => import("@/components/sections/Blog").then((m) => m.Blog));
const Location = dynamic(() => import("@/components/sections/Location").then((m) => m.Location));
const BookingCTA = dynamic(() => import("@/components/sections/BookingCTA").then((m) => m.BookingCTA));
const Footer = dynamic(() => import("@/components/sections/Footer").then((m) => m.Footer));

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Nav clinic={clinic} />
      <main id="main">
        <Hero clinic={clinic} />
        <TrustBar clinic={clinic} />
        <Services clinic={clinic} />
        <Stats clinic={clinic} />
        <About />
        <Doctors clinic={clinic} />
        <BeforeAfter clinic={clinic} />
        <Facility clinic={clinic} />
        <Journey />
        <Pricing clinic={clinic} />
        <Testimonials clinic={clinic} />
        <FAQ clinic={clinic} />
        <Blog clinic={clinic} />
        <Location clinic={clinic} />
        <BookingCTA clinic={clinic} />
      </main>
      <Footer clinic={clinic} />
      <BackToTop />
      <MobileBookFab />
    </>
  );
}
