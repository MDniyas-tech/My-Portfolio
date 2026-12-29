import React from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface HeroPortraitProps {
  ready: boolean;
}

/**
 * Seamless full-color transparent PNG cutout of the user's maroon-hoodie portrait.
 * Real alpha transparency means zero black seams, zero stacking-context issues,
 * solid dark hair/watch/hoodie, zero glow over the head, and zero animations.
 */
export const HeroPortrait: React.FC<HeroPortraitProps> = () => {
  return (
    <div className="relative flex h-full w-full items-end justify-center overflow-hidden pt-14 lg:pr-[10%]">
      {/* Soft matching maroon-crimson ambient aura behind the portrait contour */}
      <div
        className="pointer-events-none absolute bottom-[2%] left-[45%] h-[min(74vh,600px)] w-[min(64vh,520px)] -translate-x-1/2 rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(176,22,46,0.44) 0%, rgba(112,8,24,0.24) 48%, rgba(0,0,0,0) 76%)',
        }}
        aria-hidden="true"
      />

      {/* Full-color transparent PNG cutout with subtle matching maroon-crimson contour glow */}
      <img
        src={PORTFOLIO_CONFIG.heroImage}
        alt={`${PORTFOLIO_CONFIG.brandName} hero portrait`}
        className="relative z-10 h-full max-h-[92vh] w-auto max-w-full object-contain object-bottom"
        style={{
          filter:
            'drop-shadow(0 0 18px rgba(186,24,52,0.44)) drop-shadow(0 0 44px rgba(132,10,30,0.34)) drop-shadow(0 22px 46px rgba(0,0,0,0.58))',
          WebkitMaskImage:
            'linear-gradient(180deg, black 0%, black 90%, transparent 100%)',
          maskImage:
            'linear-gradient(180deg, black 0%, black 90%, transparent 100%)',
        }}
      />
    </div>
  );
};
