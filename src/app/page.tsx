import { HeroSection } from "@/components/hero/HeroSection";
import { DrawingCanvas } from "@/components/canvas/DrawingCanvas";
import { SkillsMarquee } from "@/components/sections/SkillsMarquee";
import { WhatIDoSection } from "@/components/sections/WhatIDoSection";
import { SelectedProjectsSection } from "@/components/projects/SelectedProjectsSection";
import { AboutPageClient } from "@/components/about/AboutPageClient";
import { BentoExpertiseSection } from "@/components/sections/BentoExpertiseSection";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { SvgSectionDivider } from "@/components/ui/SvgSectionDivider";

export default function HomePage() {
  return (
    <>
      <div id="home" className="scroll-mt-24">
        <HeroSection />
        <DrawingCanvas />
        <SkillsMarquee />
        <WhatIDoSection />
      </div>

      <SvgSectionDivider label="01 · Selected Works" />

      <div id="work" className="scroll-mt-20">
        <SelectedProjectsSection />
      </div>

      <SvgSectionDivider label="02 · About Me" />

      <div id="about" className="scroll-mt-20">
        <AboutPageClient embedded />
        <BentoExpertiseSection />
      </div>

      <SvgSectionDivider label="03 · Connect" />

      <div id="contact" className="scroll-mt-20">
        <ContactFormSection compact />
      </div>
    </>
  );
}
