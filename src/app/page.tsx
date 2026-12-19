import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Journey />
      <Contact />
    </main>
  );
}
