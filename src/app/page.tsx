import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Cases } from "@/components/sections/cases";
import { Testimonials } from "@/components/sections/testimonials";
import { FiscalInfo } from "@/components/sections/fiscal-info";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Cases />
      <Testimonials />
      <FiscalInfo />
      {/* Other sections will be added here */}
    </>
  );
}
