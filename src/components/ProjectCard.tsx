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

      {/* Always visible on mobile touch screens; hover-only on desktop to keep resting desktop grid pure & colorful */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/30 to-transparent p-3 opacity-100 transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate font-heading text-sm font-bold tracking-tight text-white md:text-xs">
              {project.title}
            </p>
            <p className="truncate text-[11px] text-white/75 md:text-[10px]">{project.subtitle}</p>
          </div>
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#FF1010] text-white shadow-[0_0_12px_rgba(255,16,16,0.8)] md:h-6 md:w-6">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </button>
  );
};
