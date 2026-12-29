import React from 'react';

interface GlowOrbProps {
  className?: string;
  size?: number | string;
  color?: 'crimson' | 'orange' | 'ember';
  intensity?: number;
  pulse?: boolean;
}

/**
 * Class B / D volumetric glowing orb component used for Hero halo & independent Contact orbs.
 */
export const GlowOrb: React.FC<GlowOrbProps> = ({
  className = '',
  size = 320,
  color = 'crimson',
  intensity = 0.65,
  pulse = false,
}) => {
  const gradients = {
    crimson: `radial-gradient(circle, rgba(255,20,16,${intensity}) 0%, rgba(196,0,0,${
      intensity * 0.65
    }) 35%, rgba(58,5,5,${intensity * 0.25}) 62%, transparent 80%)`,
    orange: `radial-gradient(circle, rgba(255,105,40,${intensity}) 0%, rgba(255,28,16,${
      intensity * 0.7
    }) 34%, rgba(121,0,0,${intensity * 0.26}) 62%, transparent 80%)`,
    ember: `radial-gradient(circle, rgba(255,180,110,${intensity}) 0%, rgba(255,48,18,${
      intensity * 0.75
    }) 30%, rgba(160,0,0,${intensity * 0.2}) 60%, transparent 80%)`,
  };

  return (
    <div
      className={`pointer-events-none rounded-full ${pulse ? 'orb-pulse' : ''} ${className}`}
      style={{
        width: size,
        height: size,
        background: gradients[color],
      }}
      aria-hidden="true"
    />
  );
};
