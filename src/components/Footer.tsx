import React from 'react';
import { ArrowUp, Github, Instagram, Linkedin, Mail, type LucideIcon } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

const ICON_MAP: Record<string, LucideIcon> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Mail,
  Instagram: Instagram,
};

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-gradient-to-b from-black/25 via-black/65 to-black/90 backdrop-blur-md">
      {/* Subtle crimson top accent line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#FF1010]/60 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row sm:px-10 lg:px-12">
        {/* Left: Wordmark & Copyright */}
        <div className="text-center sm:text-left">
          <p className="font-heading text-sm font-extrabold uppercase tracking-[0.06em] text-white">
            {PORTFOLIO_CONFIG.brandName}
            <span className="red-dot">.</span>
          </p>
          <p className="mt-1 font-tech text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
            © {new Date().getFullYear()} {PORTFOLIO_CONFIG.footerCopyright}
          </p>
        </div>

        {/* Center: Editable Social Links (never invents fake URLs) */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {PORTFOLIO_CONFIG.socials.map((social) => {
            const Icon = ICON_MAP[social.label] ?? Mail;
            if (social.href) {
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] text-white/75 transition-all hover:-translate-y-0.5 hover:border-[#FF1010]/70 hover:bg-[#FF1010]/15 hover:text-white hover:shadow-[0_0_20px_rgba(255,16,16,0.35)]"
                >
                  <Icon size={18} />
                </a>
              );
            }
            return (
              <span
                key={social.label}
                title={`${social.label} (${social.handle} in src/data/portfolio.ts)`}
                aria-label={`${social.label} URL not configured yet`}
                className="flex h-11 w-11 cursor-default items-center justify-center rounded-xl border border-white/[0.07] bg-white/[0.015] text-white/25"
              >
                <Icon size={18} />
              </span>
            );
          })}
        </div>

        {/* Right: Back-to-Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-tech text-[11px] font-bold uppercase tracking-[0.22em] text-white/80 transition-all hover:border-[#FF1010]/70 hover:bg-[#FF1010]/15 hover:text-white hover:shadow-[0_0_22px_rgba(255,16,16,0.3)]"
        >
          <span>Top</span>
          <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
};
