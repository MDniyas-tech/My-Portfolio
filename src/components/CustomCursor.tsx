import React, { useEffect, useState } from 'react';

/**
 * Subtle desktop-only glowing crimson cursor follower echoing the precision cursor in 00:35–00:37.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export const CustomCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setHoveringInteractive(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,border-color,background-color] duration-200 md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        width: hoveringInteractive ? 42 : 26,
        height: hoveringInteractive ? 42 : 26,
        border: hoveringInteractive
          ? '1.5px solid rgba(255, 32, 32, 0.9)'
          : '1px solid rgba(255, 16, 16, 0.45)',
        backgroundColor: hoveringInteractive
          ? 'rgba(255, 16, 16, 0.12)'
          : 'rgba(255, 16, 16, 0.03)',
        boxShadow: hoveringInteractive
          ? '0 0 24px rgba(255, 16, 16, 0.5)'
          : '0 0 12px rgba(255, 16, 16, 0.25)',
      }}
      aria-hidden="true"
    />
  );
};
