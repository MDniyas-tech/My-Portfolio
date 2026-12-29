import React from 'react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

/**
 * Clean static About section (scroll animations removed).
 */
export const About: React.FC = () => {
  return (
    <section
      id="about"
      className="relative z-10 mx-auto max-w-4xl scroll-mt-20 px-6 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
        <div className="md:col-span-7">
          <h2 className="font-heading text-3xl font-extrabold uppercase leading-[0.98] tracking-[-0.025em] text-white sm:text-4xl">
            <span className="block">{PORTFOLIO_CONFIG.aboutHeadingTop}</span>
            <span className="block text-[#FF1818] drop-shadow-[0_0_20px_rgba(255,16,16,0.38)]">
              {PORTFOLIO_CONFIG.aboutHeadingBottom}
              <span className="text-white">.</span>
            </span>
          </h2>

          <div className="mt-5 rounded-xl border border-[#FF1818]/28 bg-[#180505]/70 p-5 shadow-[0_18px_46px_rgba(0,0,0,0.5),0_0_32px_rgba(196,0,0,0.16)] backdrop-blur-md">
            <div className="space-y-2.5 text-xs leading-relaxed text-[#C8C0C0] sm:text-[13px]">
              {PORTFOLIO_CONFIG.aboutParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-white/[0.08] pt-4 sm:grid-cols-2">
              {PORTFOLIO_CONFIG.aboutHighlights.map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-medium text-white/85 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1818] shadow-[0_0_8px_#FF1818]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center md:col-span-5 md:justify-end">
          <div className="relative w-full max-w-[260px] rotate-[3.5deg] sm:max-w-[285px]">
            <div
              className="pointer-events-none absolute -inset-4 rounded-2xl opacity-75 blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(255,20,16,0.42), rgba(121,0,0,0.2) 58%, transparent 80%)',
              }}
            />
            <div className="relative overflow-hidden rounded-xl border border-white/35 bg-[#121212] p-1 shadow-[0_26px_64px_rgba(0,0,0,0.78)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-black">
                <img
                  src={PORTFOLIO_CONFIG.aboutImage}
                  alt={`${PORTFOLIO_CONFIG.brandName} portrait`}
                  className="h-full w-full object-cover object-top grayscale contrast-[1.14]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
