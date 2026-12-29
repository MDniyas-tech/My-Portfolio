import React from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { GlowOrb } from './GlowOrb';

/**
 * Clean static Technical Skills & Arsenal sections (all scroll/float animations removed).
 */
export const Skills: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative z-10 mx-auto max-w-3xl scroll-mt-20 px-6 py-16 sm:py-20"
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-[-0.02em] text-white sm:text-3xl">
          {PORTFOLIO_CONFIG.skillsHeading}
          <span className="red-dot">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
        {PORTFOLIO_CONFIG.skills.map((category) => (
          <div
            key={category.id}
            className="rounded-lg border border-[#FF1818]/24 bg-[#140505]/68 px-4 py-3.5 backdrop-blur-md hover:border-[#FF1818]/55"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.06em] text-white sm:text-[13px]">
                {category.title}
              </h3>
              <span className="font-tech text-[10px] font-bold text-white/35">
                {String(category.items.length).padStart(2, '0')}
              </span>
            </div>

            <div className="mt-2 h-[3px] w-full rounded-full bg-white/[0.08]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#790000] via-[#FF1010] to-[#ff6b45]"
                style={{ width: category.accentWidth, boxShadow: '0 0 10px rgba(255,16,16,0.8)' }}
              />
            </div>

            <p className="mt-2 text-[11px] leading-snug text-[#B8AFAF]">
              {category.items.join(' · ')}
            </p>
          </div>
        ))}
      </div>

      <div id="arsenal" className="relative mt-16 flex flex-col items-center text-center">
        <GlowOrb
          size={280}
          color="crimson"
          intensity={0.38}
          pulse={false}
          className="absolute left-1/2 top-8 -z-10 -translate-x-1/2 blur-[60px]"
        />

        <h3 className="font-heading text-xl font-extrabold uppercase tracking-[-0.015em] text-white sm:text-2xl">
          {PORTFOLIO_CONFIG.arsenalHeading}
          <span className="red-dot">.</span>
        </h3>

        <div className="mt-6 grid w-full grid-cols-4 gap-x-2 gap-y-5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5">
          {PORTFOLIO_CONFIG.arsenal.map((tool) => (
            <div key={tool.id} className="flex flex-col items-center gap-1.5">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-md sm:h-12 sm:w-12"
                style={{
                  borderColor: `${tool.accentColor}66`,
                  background: `linear-gradient(155deg, ${tool.bgTint} 0%, rgba(16,4,4,0.88) 100%)`,
                  boxShadow: `0 8px 20px rgba(0,0,0,0.48), 0 0 18px ${tool.accentColor}30`,
                }}
              >
                <span
                  className="font-heading text-sm font-extrabold sm:text-base"
                  style={{
                    color: tool.accentColor,
                    textShadow: `0 0 12px ${tool.accentColor}bb`,
                  }}
                >
                  {tool.shortLabel}
                </span>
              </div>
              <span className="font-tech text-[9px] font-bold uppercase tracking-[0.12em] text-white/55">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
