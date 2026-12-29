import React, { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

/**
 * Clean static Services list with instant expand/collapse (scroll & motion animations removed).
 */
export const Services: React.FC = () => {
  const [openId, setOpenId] = useState<string>('');

  return (
    <section
      id="services"
      className="relative z-10 mx-auto max-w-2xl scroll-mt-20 px-6 py-16 sm:py-20"
    >
      <div className="mb-8 flex flex-col items-center text-center">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-[-0.02em] text-white sm:text-3xl">
          {PORTFOLIO_CONFIG.servicesHeading}
          <span className="red-dot">.</span>
        </h2>
        <p className="mt-1.5 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/50">
          {PORTFOLIO_CONFIG.servicesSubheading}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        {PORTFOLIO_CONFIG.services.map((service) => {
          const isOpen = openId === service.id;
          return (
            <div
              key={service.id}
              className={`overflow-hidden rounded-lg border backdrop-blur-md ${
                isOpen
                  ? 'border-[#FF1818]/55 bg-[#1e0606]/75 shadow-[0_0_24px_rgba(255,16,16,0.18)]'
                  : 'border-[#FF1818]/22 bg-[#140505]/62 hover:border-[#FF1818]/45'
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : service.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left sm:px-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="font-heading text-[11px] font-bold text-[#FF3A12]">
                    {service.number}
                  </span>
                  <h3 className="font-heading text-xs font-bold uppercase tracking-[0.06em] text-white sm:text-sm">
                    {service.title}
                  </h3>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {service.tag && (
                    <span className="hidden font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-white/60 sm:inline-block">
                      {service.tag}
                    </span>
                  )}
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full border sm:h-6 sm:w-6 ${
                      isOpen
                        ? 'rotate-45 border-[#FF1818] bg-[#FF1818] text-white'
                        : 'border-white/20 text-white/60'
                    }`}
                  >
                    <Plus size={12} />
                  </span>
                </div>
              </button>

              {isOpen && (
                <div className="border-t border-white/[0.07] px-4 pb-4 pt-3 sm:px-5 sm:pl-11">
                  <p className="text-xs text-[#C0B8B8]">{service.summary}</p>
                  <ul className="mt-2.5 space-y-1.5">
                    {service.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-white/80">
                        <Check size={13} className="mt-0.5 shrink-0 text-[#FF2020]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
