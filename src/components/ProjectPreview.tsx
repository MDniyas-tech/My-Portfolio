import React from 'react';
import { Clock, Code2, Cpu, Layers, Sparkles } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectPreviewProps {
  project: ProjectItem;
}

/**
 * Renders vibrant, high-contrast colorful mockups for projects without custom screenshots yet.
 * Preserves the striking rainbow-pop card contrast against the dark red void seen at 00:15–00:17.
 */
export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ project }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
    );
  }

  const theme = project.previewTheme ?? 'blue';

  const palettes = {
    blue: {
      bg: 'linear-gradient(135deg, #061433 0%, #0d3a8a 48%, #0284c7 100%)',
      glow: 'rgba(56, 189, 248, 0.55)',
      accent: '#38BDF8',
      accentSoft: 'rgba(56, 189, 248, 0.22)',
      Icon: Clock,
      label: 'TIME-UP',
      badge: 'WEB PROJECT',
    },
    gold: {
      bg: 'linear-gradient(135deg, #1b1204 0%, #6b4306 52%, #d97706 100%)',
      glow: 'rgba(251, 191, 36, 0.5)',
      accent: '#FBBF24',
      accentSoft: 'rgba(251, 191, 36, 0.2)',
      Icon: Sparkles,
      label: 'LOSTFOUND',
      badge: 'WEB PROJECT',
    },
    violet: {
      bg: 'linear-gradient(135deg, #19072d 0%, #6d28d9 48%, #db2777 100%)',
      glow: 'rgba(232, 121, 249, 0.52)',
      accent: '#E879F9',
      accentSoft: 'rgba(232, 121, 249, 0.22)',
      Icon: Layers,
      label: 'SLOT 04',
      badge: 'FUTURE BUILD',
    },
    cyan: {
      bg: 'linear-gradient(135deg, #041d22 0%, #0f766e 50%, #06b6d4 100%)',
      glow: 'rgba(34, 211, 238, 0.52)',
      accent: '#22D3EE',
      accentSoft: 'rgba(34, 211, 238, 0.2)',
      Icon: Code2,
      label: 'SLOT 05',
      badge: 'FUTURE BUILD',
    },
    ember: {
      bg: 'linear-gradient(135deg, #1c0802 0%, #9a3412 52%, #ea580c 100%)',
      glow: 'rgba(251, 146, 60, 0.52)',
      accent: '#FB923C',
      accentSoft: 'rgba(251, 146, 60, 0.2)',
      Icon: Cpu,
      label: 'SLOT 06',
      badge: 'FUTURE BUILD',
    },
  };

  const p = palettes[theme];
  const Icon = p.Icon;

  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden transition-transform duration-700 ease-out group-hover:scale-105"
      style={{ background: p.bg }}
    >
      {/* Subtle geometric studio grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Luminous radial orb */}
      <div
        className="absolute -right-8 -top-8 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 group-hover:opacity-95"
        style={{ background: p.glow, opacity: 0.7 }}
      />
      <div
        className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full blur-3xl"
        style={{ background: p.glow, opacity: 0.45 }}
      />

      {/* Crisp floating tilted UI glass mockup */}
      <div className="relative z-10 flex w-[76%] flex-col gap-2.5 rounded-xl border border-white/25 bg-black/35 p-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-[-1deg]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/50" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
          </div>
          <span
            className="rounded-full px-2 py-0.5 font-tech text-[9px] font-bold tracking-[0.2em] text-white"
            style={{ background: p.accentSoft, border: `1px solid ${p.accent}66` }}
          >
            {p.badge}
          </span>
        </div>

        <div className="flex items-center gap-3 pt-1">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 text-white shadow-lg"
            style={{ background: p.accentSoft, boxShadow: `0 0 22px ${p.glow}` }}
          >
            <Icon size={20} style={{ color: p.accent }} />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-sm font-black tracking-[0.06em] text-white">
              {p.label}
            </p>
            <div className="mt-1.5 h-1.5 w-3/4 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full w-2/3 rounded-full"
                style={{ background: p.accent, boxShadow: `0 0 10px ${p.accent}` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5 pt-0.5">
          <div className="h-2 rounded-full bg-white/20" />
          <div className="h-2 rounded-full bg-white/15" />
          <div className="h-2 rounded-full bg-white/10" />
        </div>
      </div>

      {/* Subtle corner indicator */}
      <span className="absolute bottom-2.5 right-3 font-tech text-[9px] font-semibold uppercase tracking-[0.22em] text-white/55">
        Replaceable Preview
      </span>
    </div>
  );
};
