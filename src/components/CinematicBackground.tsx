import React, { useEffect, useState } from 'react';
import { EmberCanvas } from './EmberCanvas';
import { ANIMATION_CONFIG } from '../config/animationConfig';
import '../styles/cinematic-background.css';

/**
 * Unified full-viewport fixed crimson atmospheric system reproducing the reference monitor's
 * uninterrupted depth field (confirmed across 00:08–00:45 scroll-down and scroll-back).
 */
export const CinematicBackground: React.FC = () => {
  const [intensity, setIntensity] = useState<number>(ANIMATION_CONFIG.scrollIntensity.heroBase);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const p = Math.min(Math.max(window.scrollY / max, 0), 1);
      // Matches observed brightness: darker charcoal at hero edges -> rich scarlet in mid -> blazing Contact bottom
      const val =
        p < 0.25
          ? ANIMATION_CONFIG.scrollIntensity.heroBase + (p / 0.25) * 0.28
          : p < 0.72
            ? ANIMATION_CONFIG.scrollIntensity.midPeak
            : 0.92 + ((p - 0.72) / 0.28) * 0.08;
      setIntensity(val);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="cinematic-bg-root pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Layer 1: Dark charcoal-obsidian base matching #090909 */}
      <div className="absolute inset-0 bg-[#090909]" />

      {/* Layer 2: Scroll-responsive deep blood-red & scarlet atmospheric haze (Class D) */}
      <div
        className="haze-layer-a absolute inset-0 transition-opacity duration-500"
        style={{ opacity: intensity * ANIMATION_CONFIG.hazeIntensity }}
      />
      <div
        className="haze-layer-b absolute inset-0 transition-opacity duration-500"
        style={{ opacity: intensity * 0.75 }}
      />

      {/* Layer 3: Autonomous drifting embers, glowing orbs & foreground sparks */}
      <EmberCanvas />

      {/* Layer 4: Subtle cinematic film grain */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
};
