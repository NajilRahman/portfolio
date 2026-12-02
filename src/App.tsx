import { useState, useEffect } from 'react';
import { SmoothScroll } from './components/motion/SmoothScroll';
import { HeaderNav } from './components/layout/HeaderNav';
import { MobileBottomBar } from './components/layout/MobileBottomBar';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { HeroSection } from './components/sections/HeroSection';
import { StorytellingChapterSection } from './components/sections/StorytellingChapterSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsShowcaseSection } from './components/sections/ProjectsShowcaseSection';
import { ExperienceTimelineSection } from './components/sections/ExperienceTimelineSection';
import { FaqSection } from './components/sections/FaqSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = ['hero', 'journey', 'about', 'skills', 'projects', 'experience', 'faq', 'contact'];
    const activeObservers: IntersectionObserver[] = [];

    sections.forEach((secId) => {
      const el = document.getElementById(secId);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveSection(secId);
            }
          },
          {
            rootMargin: '-28% 0px -45% 0px',
            threshold: 0,
          }
        );
        observer.observe(el);
        activeObservers.push(observer);
      }
    });

    return () => {
      activeObservers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#D7D7D7] text-[#0F172A] font-sans overflow-x-clip pb-20 md:pb-0">
        <ScrollProgress />
        <HeaderNav activeSection={activeSection} onNavigate={handleNavigate} />
        <MobileBottomBar activeSection={activeSection} onNavigate={handleNavigate} />

        <main>
          <HeroSection onNavigate={handleNavigate} />
          <StorytellingChapterSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsShowcaseSection />
          <ExperienceTimelineSection />
          <FaqSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}

export default App;
