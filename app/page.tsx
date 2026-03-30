import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Academics from "@/components/sections/Academics";
import Portals from "@/components/sections/Portals";
import CampusLife from "@/components/sections/CampusLife";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import AdmissionsCTA from "@/components/sections/AdmissionsCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Academics />
      <Portals />
      <CampusLife />
      <Features />
      <Testimonials />
      <AdmissionsCTA />
    </>
  );
}
