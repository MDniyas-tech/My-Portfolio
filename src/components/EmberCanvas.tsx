import React, { useEffect, useRef } from 'react';
import { ANIMATION_CONFIG } from '../config/animationConfig';

interface MovingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  baseAlpha: number;
  phase: number;
  kind: 'ember' | 'orb' | 'foreground';
  color: string;
}

/**
 * Only background particle animation enabled across the site:
 * smooth continuous drifting embers and soft glowing orbs while all UI sections stay static.
 */
export const EmberCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const emberColors = ['#FF2414', '#FF4D1A', '#FF7838', '#FFA860', '#FFD2A6'];

    const spawn = (): MovingParticle[] => {
      const mobile = width < 768;
      const list: MovingParticle[] = [];

      const emberCount = mobile
        ? ANIMATION_CONFIG.mobileParticleCount
        : ANIMATION_CONFIG.particleCount;
      const orbCount = mobile
        ? ANIMATION_CONFIG.mobileOrbCount
        : ANIMATION_CONFIG.orbCount;
      const fgCount = mobile
        ? ANIMATION_CONFIG.mobileForegroundEmberCount
        : ANIMATION_CONFIG.foregroundEmberCount;

      for (let i = 0; i < emberCount; i++) {
        const hot = i % 3 === 0;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: -(Math.random() * ANIMATION_CONFIG.particleSpeed + 0.1),
          r: hot ? Math.random() * 1.9 + 1.1 : Math.random() * 1.4 + 0.8,
          baseAlpha: hot ? Math.random() * 0.25 + 0.62 : Math.random() * 0.3 + 0.38,
          phase: Math.random() * Math.PI * 2,
          kind: 'ember',
          color: hot ? emberColors[3 + (i % 2)] : emberColors[i % 3],
        });
      }

      for (let i = 0; i < orbCount; i++) {
        const min = ANIMATION_CONFIG.orbSize.min;
        const max = ANIMATION_CONFIG.orbSize.max;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -(Math.random() * 0.2 + 0.06),
          r: Math.random() * (max - min) + min,
          baseAlpha: Math.random() * 0.22 + 0.22,
          phase: Math.random() * Math.PI * 2,
          kind: 'orb',
          color: i % 2 === 0 ? '#FF6A28' : '#FF2414',
        });
      }

      for (let i = 0; i < fgCount; i++) {
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.3,
          vy: -(Math.random() * 0.5 + 0.16),
          r: Math.random() * 2.4 + 1.8,
          baseAlpha: Math.random() * 0.22 + 0.58,
          phase: Math.random() * Math.PI * 2,
          kind: 'foreground',
          color: '#FFD09A',
        });
      }

      return list;
    };

    let particles = spawn();

    const onResize = () => {
      resize();
      particles = spawn();
    };
    window.addEventListener('resize', onResize);

    let t = 0;
    const tick = () => {
      t += ANIMATION_CONFIG.hazeDriftSpeed;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 1.2 + p.phase) * 0.08;
        p.y += p.vy;

        if (p.y < -p.r * 2.5) {
          p.y = height + p.r * 2.5;
          p.x = Math.random() * width;
        }
        if (p.x < -p.r * 2.5) p.x = width + p.r;
        if (p.x > width + p.r * 2.5) p.x = -p.r;

        const pulse = 0.78 + 0.22 * Math.sin(t * ANIMATION_CONFIG.orbPulseSpeed + p.phase);
        const alpha = p.baseAlpha * pulse;

        if (p.kind === 'orb') {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          grad.addColorStop(0, `rgba(255, 210, 145, ${Math.min(alpha * 0.95, 1)})`);
          grad.addColorStop(0.24, `rgba(255, 68, 22, ${Math.min(alpha * 0.72, 1)})`);
          grad.addColorStop(1, 'rgba(121, 0, 0, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const haloR = p.r * (p.kind === 'foreground' ? 4.8 : 3.4);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, haloR);
          g.addColorStop(0, `rgba(255, 225, 180, ${Math.min(alpha, 0.95)})`);
          g.addColorStop(0.3, `rgba(255, 68, 24, ${alpha * 0.58})`);
          g.addColorStop(1, 'rgba(255, 16, 16, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.save();
          ctx.globalAlpha = Math.min(alpha + 0.12, 1);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
};
