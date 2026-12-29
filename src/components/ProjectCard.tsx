import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

/**
 * Pure image-first rectangular colorful thumbnail matching 00:15–00:17.
 * Zero permanent corner pills or heavy footers cluttering the artwork.
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      aria-label={`View ${project.title}`}
      className="project-card-item group relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/[0.16] bg-[#0b0404] text-left shadow-[0_16px_38px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF2020]/75 hover:shadow-[0_20px_48px_rgba(0,0,0,0.68),0_0_26px_rgba(255,16,16,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1010]"
    >
      <ProjectPreview project={project} />

      {/* Subtle hover-only dark gradient & crisp title reveal keeping resting state pure & colorful */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-heading text-xs font-bold tracking-tight text-white">
              {project.title}
            </p>
            <p className="truncate text-[10px] text-white/70">{project.subtitle}</p>
          </div>
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FF1010] text-white shadow-[0_0_12px_rgba(255,16,16,0.8)]">
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>
    </button>
  );
};
