import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { CinematicBackground } from './components/CinematicBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBar } from './components/StatsBar';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import type { ProjectItem } from './data/portfolio';

const SECTION_IDS = ['home', 'projects', 'about', 'services', 'skills', 'contact'];

export function App(): React.ReactElement {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -48% 0px',
        threshold: [0.08, 0.3, 0.55],
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="always">
      <div className="relative min-h-screen w-full overflow-x-hidden bg-[#090909] text-white">
        {/* Static crimson atmospheric background */}
        <CinematicBackground />

        {/* Minimal 5-link sticky navbar */}
        <Navbar activeSection={activeSection} />

        {/* Exact reference section sequence (static, zero scroll animations) */}
        <main className="relative z-10">
          <Hero ready={true} />
          <StatsBar />
          <Projects onSelectProject={setSelectedProject} />
          <About />
          <Services />
          <Skills />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
