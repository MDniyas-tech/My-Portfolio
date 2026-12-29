import React from 'react';

interface LightStreaksProps {
  variant?: 'hero' | 'transition';
  className?: string;
}

/**
 * Static crisp diagonal accent lines (moving streak animations removed).
 */
export const LightStreaks: React.FC<LightStreaksProps> = ({
  variant = 'hero',
  className = '',
}) => {
  if (variant === 'transition') return null;

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg
        className="h-full w-full opacity-55"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="diagRedA" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF1010" stopOpacity="0" />
            <stop offset="48%" stopColor="#FF3A12" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FF1010" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="diagRedB" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C40000" stopOpacity="0" />
            <stop offset="50%" stopColor="#FF2010" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#FF1010" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="220" y1="860" x2="720" y2="210" stroke="url(#diagRedA)" strokeWidth="1.2" />
        <line x1="1020" y1="880" x2="1420" y2="260" stroke="url(#diagRedB)" strokeWidth="1" />
        <line x1="60" y1="680" x2="360" y2="290" stroke="url(#diagRedB)" strokeWidth="0.9" opacity="0.6" />
      </svg>
    </div>
  );
};
