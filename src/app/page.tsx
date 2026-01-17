import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Cases } from "@/components/sections/cases";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Cases />
      <Testimonials />
      {/* Other sections will be added here */}
    </>
  );
}
