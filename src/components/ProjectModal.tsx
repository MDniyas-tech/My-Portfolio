import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectPreview } from './ProjectPreview';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel-red relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:border-[#FF1010] hover:bg-[#FF1010] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1010]"
            >
              <X size={18} />
            </button>

            {/* Larger Preview Artwork */}
            <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-t-2xl bg-black">
              <ProjectPreview project={project} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0f0303] to-transparent" />
            </div>

            {/* Project Content */}
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#FF1010]/45 bg-[#FF1010]/15 px-3 py-1 font-tech text-[10px] font-bold uppercase tracking-[0.22em] text-[#FF4D40]">
                  {project.status}
                </span>
                <span className="font-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                  {project.category} · {project.year}
                </span>
              </div>

              <h2
                id="modal-project-title"
                className="mt-3 font-heading text-2xl font-extrabold uppercase tracking-[-0.02em] text-white sm:text-3xl"
              >
                {project.title}
                <span className="red-dot">.</span>
              </h2>
              <p className="mt-1 font-tech text-sm font-semibold uppercase tracking-[0.18em] text-white/60">
                {project.subtitle}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
                {project.description}
              </p>

              {/* Key Features */}
              {project.features && project.features.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-tech text-xs font-bold uppercase tracking-[0.24em] text-white/55">
                    Key Features
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {project.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-white/85"
                      >
                        <CheckCircle2 size={15} className="shrink-0 text-[#FF2020]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Technologies */}
              <div className="mt-6">
                <h3 className="font-tech text-xs font-bold uppercase tracking-[0.24em] text-white/55">
                  Technologies
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 font-tech text-xs font-semibold uppercase tracking-[0.14em] text-white/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-6">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-crimson-glow inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-tech text-xs font-bold uppercase tracking-[0.2em] text-white"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 font-tech text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                    <ExternalLink size={14} />
                    Live URL Pending (editable in portfolio.ts)
                  </span>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-2.5 font-tech text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:border-[#FF1010]/70 hover:bg-[#FF1010]/10"
                  >
                    <Github size={14} />
                    Source Code
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 font-tech text-xs font-semibold uppercase tracking-[0.18em] text-white/45">
                    <Github size={14} />
                    GitHub URL Pending
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
