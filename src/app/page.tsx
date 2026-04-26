import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Achievements } from "@/components/sections/Achievements";
import { Blog } from "@/components/sections/Blog";
import { Contact } from "@/components/sections/Contact";
import { AnimatedSection } from "@/components/ui/AnimatedSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AnimatedSection id="about-wrapper">
        <About />
      </AnimatedSection>
      <AnimatedSection id="timeline-wrapper" delay={0.05}>
        <Timeline />
      </AnimatedSection>
      <AnimatedSection id="skills-wrapper" delay={0.05}>
        <Skills />
      </AnimatedSection>
      <AnimatedSection id="projects-wrapper" delay={0.05}>
        <Projects />
      </AnimatedSection>
      <AnimatedSection id="achievements-wrapper" delay={0.05}>
        <Achievements />
      </AnimatedSection>
      <AnimatedSection id="blog-wrapper" delay={0.05}>
        <Blog />
      </AnimatedSection>
      <AnimatedSection id="contact-wrapper" delay={0.05}>
        <Contact />
      </AnimatedSection>
    </main>
  );
}
