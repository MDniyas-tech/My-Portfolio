import React from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

/**
 * Static 3-card horizontal highlights strip (scroll & count-up animations removed).
 */
export const StatsBar: React.FC = () => {
  return (
    <section
      id="stats"
      className="relative z-10 mx-auto max-w-2xl scroll-mt-20 px-6 py-12 sm:py-16"
      aria-label="Portfolio highlights"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        {PORTFOLIO_CONFIG.stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center justify-center rounded-xl border border-[#FF1818]/30 bg-[#180505]/70 px-4 py-7 text-center shadow-[0_14px_40px_rgba(0,0,0,0.5),0_0_32px_rgba(196,0,0,0.22)] backdrop-blur-md"
          >
            <span className="font-heading text-4xl font-extrabold leading-none tracking-[-0.03em] text-white sm:text-5xl">
              {stat.value}
              <sup className="ml-0.5 text-xl font-bold text-[#FF1010] drop-shadow-[0_0_14px_rgba(255,16,16,0.9)] sm:text-2xl">
                {stat.suffix}
              </sup>
            </span>
            <p className="mt-2 font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
