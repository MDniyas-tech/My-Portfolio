/**
 * Centralized animation & particle configuration derived from REFERENCE_ANALYSIS.md.
 * Tune densities, speeds, glow radii, and scroll intensity from one place.
 */
export const ANIMATION_CONFIG = {
  // Class A — Small drifting embers
  particleCount: 115,
  mobileParticleCount: 48,
  particleSpeed: 0.42,
  particleOpacity: 0.72,

  // Class B — Bright soft glowing orbs
  orbCount: 14,
  mobileOrbCount: 7,
  orbSize: { min: 14, max: 38 },
  orbGlowRadius: 2.2,
  orbPulseSpeed: 2.4,

  // Class C — Elongated diagonal light streaks (hero + transitions)
  streakFrequency: 6.2,
  streakCount: 3,

  // Class D — Atmospheric crimson haze clouds
  hazeIntensity: 0.62,
  hazeDriftSpeed: 0.012,

  // Class E — Occasional larger foreground bokeh embers
  foregroundEmberCount: 8,
  mobileForegroundEmberCount: 4,

  // Scroll-dependent atmospheric multiplier
  scrollIntensity: {
    heroBase: 0.55,
    midPeak: 0.92,
    contactPeak: 1.0,
  },

  // Preloader duration (ms)
  preloaderDurationMs: 1850,
} as const;
