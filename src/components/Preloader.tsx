import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_CONFIG } from '../data/portfolio';
import { ANIMATION_CONFIG } from '../config/animationConfig';

interface PreloaderProps {
  onComplete: () => void;
}

/**
 * Recreates the opening frame from 00:00 of the reference video:
 * dark charcoal/black screen, oversized faded corner watermark ("HELLO"),
 * razor-sharp centered uppercase tagline, and red light blooming before hero entry.
 */
export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = ANIMATION_CONFIG.preloaderDurationMs;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth eased progress curve
      const eased = 1 - Math.pow(1 - t, 2.4);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 520);
        }, 160);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a]"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Red light gradually emerging from darkness */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: [0, 0.42, 0.72], scale: [0.7, 1, 1.18] }}
            transition={{ duration: 2.3, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 65% 48%, rgba(255,16,16,0.36) 0%, rgba(139,0,0,0.22) 32%, rgba(0,0,0,0) 70%)',
            }}
          />

          {/* Subtle scanlines texture */}
          <div className="scanlines pointer-events-none absolute inset-0 opacity-40" />

          {/* Oversized top-left cropped watermark matching 00:00 frame */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 0.9, x: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute -left-8 -top-10 select-none font-display text-[15vw] font-black leading-none tracking-[-0.04em] text-white/[0.12] sm:-top-14 sm:text-[13vw]"
            aria-hidden="true"
          >
            {PORTFOLIO_CONFIG.preloaderWordmark}
          </motion.div>

          {/* Center minimal tagline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-w-xl flex-col items-center px-6 text-center"
          >
            <p className="font-heading text-sm font-semibold uppercase tracking-[0.28em] text-white/95 sm:text-base md:text-lg">
              {PORTFOLIO_CONFIG.preloaderTagline}
            </p>

            {/* Sleek minimal crimson progress bar */}
            <div className="mt-8 flex w-48 flex-col items-center gap-2.5 sm:w-56">
              <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8B0000] via-[#FF1010] to-[#ff6b4a]"
                  style={{
                    width: `${progress}%`,
                    boxShadow: '0 0 14px rgba(255,16,16,0.9)',
                  }}
                />
              </div>
              <span className="font-tech text-xs font-semibold tracking-[0.26em] text-white/55">
                INITIALIZING · {String(progress).padStart(3, '0')}%
              </span>
            </div>
          </motion.div>

          {/* Skip button for accessibility */}
          <button
            type="button"
            onClick={() => {
              setVisible(false);
              setTimeout(onComplete, 200);
            }}
            className="absolute bottom-8 right-8 font-tech text-[11px] font-semibold uppercase tracking-[0.24em] text-white/35 transition hover:text-[#FF2020] focus:outline-none focus-visible:text-[#FF2020]"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
