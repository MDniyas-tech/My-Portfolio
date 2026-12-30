import React from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { HeroPortrait } from './HeroPortrait';
import { LightStreaks } from './LightStreaks';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface HeroProps {
  ready: boolean;
}

/**
 * Clean static Hero layout (all entrance, scroll, aperture, and warp-streak animations removed).
 */
export const Hero: React.FC<HeroProps> = ({ ready }) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-0 md:min-h-screen md:flex-row md:items-center md:pt-16"
    >
      {/* Subtle ambient hero-scoped crimson wash */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 68% 48%, rgba(155,8,6,0.28) 0%, rgba(90,4,4,0.18) 46%, rgba(16,4,4,0.08) 76%), linear-gradient(90deg, rgba(12,4,4,0.82) 0%, rgba(22,4,4,0.48) 32%, rgba(14,3,3,0.08) 62%, rgba(10,2,2,0.18) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Seamless full-color Hero Portrait on the right */}
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[2] hidden w-full md:flex md:w-[60%] lg:w-[62%]">
        <HeroPortrait ready={ready} />
      </div>

      {/* Static diagonal SVG accent lines (desktop only for clean mobile readability) */}
      <LightStreaks variant="hero" className="z-[3] hidden md:block" />

      {/* Subtle bottom fade into Stats Strip */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-28"
        style={{
          background: 'linear-gradient(180deg, rgba(9,9,9,0) 0%, rgba(14,2,2,0.52) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Left Typography & Compact Pill Actions */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-6 sm:px-10 md:flex-initial lg:px-12">
        <div className="max-w-lg">
          <p className="mb-2 font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#FF3A12]">
            {PORTFOLIO_CONFIG.eyebrow}
          </p>

          <h1 className="font-heading text-[clamp(2.8rem,5.4vw,4.7rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-white">
            {PORTFOLIO_CONFIG.brandName}
          </h1>

          <p className="mt-3 max-w-sm text-xs font-medium uppercase leading-relaxed tracking-[0.16em] text-[#C4BCBC] sm:text-[13px]">
            {PORTFOLIO_CONFIG.heroRoles[0]} &amp; {PORTFOLIO_CONFIG.heroRoles[1]}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="btn-crimson-glow inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-white md:min-h-0 md:px-5 md:py-2.5 md:text-[11px]"
            >
              <span>View Work</span>
              <ArrowDownRight size={14} />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-white/90 backdrop-blur-md hover:border-[#FF1010]/75 hover:bg-[#FF1010]/15 hover:text-white md:min-h-0 md:px-5 md:py-2.5 md:text-[11px]"
            >
              <Mail size={13} className="text-[#FF3A12]" />
              <span>Contact</span>
            </button>
          </div>
        </div>

        {/* Mobile Portrait — bigger, dead-center, anchored flush at bottom */}
        <div className="-mx-6 mt-2 flex w-[calc(100%+3rem)] items-end justify-center overflow-hidden sm:-mx-10 sm:w-[calc(100%+5rem)] md:hidden">
          <img
            src={PORTFOLIO_CONFIG.heroImage}
            alt={`${PORTFOLIO_CONFIG.brandName} portrait`}
            className="block h-auto max-h-[66svh] w-[112%] max-w-none origin-bottom object-contain object-bottom"
            style={{
              filter:
                'drop-shadow(0 0 18px rgba(186,24,52,0.44)) drop-shadow(0 0 40px rgba(132,10,30,0.32)) drop-shadow(0 18px 36px rgba(0,0,0,0.58))',
              WebkitMaskImage:
                'linear-gradient(180deg, black 0%, black 92%, transparent 100%)',
              maskImage:
                'linear-gradient(180deg, black 0%, black 92%, transparent 100%)',
            }}
          />
        </div>
      </div>
    </section>
  );
};
