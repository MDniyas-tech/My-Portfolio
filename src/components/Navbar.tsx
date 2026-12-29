import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-black/70 backdrop-blur-xl'
          : 'border-b border-white/[0.04] bg-gradient-to-b from-black/75 to-transparent'
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
        aria-label="Primary navigation"
      >
        {/* Left: Personal Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2 font-heading text-sm font-extrabold uppercase tracking-[0.06em] text-white transition hover:text-white sm:text-base"
        >
          <span className="relative">
            {PORTFOLIO_CONFIG.brandName}
            <span className="red-dot">.</span>
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-[#FF1010] shadow-[0_0_8px_#FF1010] transition-all duration-300 group-hover:w-full" />
          </span>
        </a>

        {/* Center: Minimal Uppercase Links matching reference video */}
        <ul className="hidden items-center gap-7 lg:flex">
          {PORTFOLIO_CONFIG.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id} className="relative">
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative py-1 font-tech text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[#FF1010]"
                      style={{ boxShadow: '0 0 12px rgba(255,16,16,0.95)' }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right: Red Glowing Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNavClick('contact')}
            className="btn-crimson-glow hidden rounded-full px-5 py-2 font-tech text-[11px] font-bold uppercase tracking-[0.2em] text-white sm:inline-flex sm:items-center sm:gap-1.5"
          >
            {PORTFOLIO_CONFIG.navCtaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white transition hover:border-[#FF1010]/60 hover:text-[#FF2020] lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation with full-screen dimmed backdrop so Hero CTAs never bleed through */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-black/80 backdrop-blur-md lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="relative z-50 overflow-hidden border-t border-white/[0.08] bg-[#0a0202] shadow-[0_24px_60px_rgba(0,0,0,0.85)] lg:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-5">
                {PORTFOLIO_CONFIG.navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.id);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 py-2.5 font-tech text-sm font-semibold uppercase tracking-[0.2em] transition ${
                        isActive
                          ? 'bg-[#FF1010]/15 text-white'
                          : 'text-white/75 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FF1010] shadow-[0_0_8px_#FF1010]" />
                      )}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className="btn-crimson-glow mt-3 min-h-[44px] w-full rounded-full py-2.5 font-tech text-xs font-bold uppercase tracking-[0.2em] text-white"
                >
                  {PORTFOLIO_CONFIG.navCtaLabel}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
