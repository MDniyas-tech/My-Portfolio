import React from 'react';
import { PORTFOLIO_CONFIG, type ProjectItem } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { GlowOrb } from './GlowOrb';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

/**
 * Clean static 3×2 colorful thumbnail grid (3D deck scroll animation removed).
 */
export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  return (
    <section
      id="projects"
      className="relative z-10 mx-auto max-w-4xl scroll-mt-20 px-6 py-16 sm:px-8 md:py-24"
    >
      <GlowOrb
        size={260}
        color="orange"
        intensity={0.34}
        pulse={false}
        className="absolute -left-16 top-20 -z-10 blur-[60px]"
      />
      <GlowOrb
        size={220}
        color="crimson"
        intensity={0.4}
        pulse={false}
        className="absolute -right-10 bottom-8 -z-10 blur-[55px]"
      />

      <div className="mb-10 flex flex-col items-center text-center">
        <h2 className="font-heading text-3xl font-extrabold uppercase tracking-[-0.02em] text-white sm:text-4xl">
          {PORTFOLIO_CONFIG.projectsHeading}
          <span className="red-dot">.</span>
        </h2>
        <span className="mt-2 inline-block rounded-full border border-[#FF1818]/30 bg-[#280606]/70 px-3 py-0.5 font-heading text-[9px] font-semibold uppercase tracking-[0.22em] text-white/60">
          {PORTFOLIO_CONFIG.projectsSubheading}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {PORTFOLIO_CONFIG.projects.map((project) => (
          <ProjectCard key={project.id} project={project} onSelect={onSelectProject} />
        ))}
      </div>
    </section>
  );
};
