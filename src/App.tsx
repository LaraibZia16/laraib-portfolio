import { useRef } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AboutSection } from './sections/AboutSection';
import { ContactSection } from './sections/ContactSection';
import { EducationSection } from './sections/EducationSection';
import { HeroSection } from './sections/HeroSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { useEditorialMotion } from './utils/useEditorialMotion';

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEditorialMotion(rootRef);

  return (
    <div ref={rootRef} className="min-h-screen flex flex-col bg-[#F8F6FC] text-[#211C29]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[#B9A0DC] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#24152F]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
