import About from "@/components/sections/About/About";
import { Contact } from "@/components/sections/Contact/Contact";
import Hero from "@/components/sections/Hero/Hero";
import { Results } from "@/components/sections/Results/Results";
import { Testimonials } from "@/components/sections/Testimonials/Testimonials";
import { Treatments } from "@/components/sections/Treatments/Treatments";

export default function Home() {
  return (
    <main>
      <Hero />
      <Treatments />
      <Results />
      <About />
      <Testimonials />
      <Contact />
    </main>
  );
}
