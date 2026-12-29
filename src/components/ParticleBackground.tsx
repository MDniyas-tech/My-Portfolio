import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  baseAlpha: number;
  phase: number;
  isBokeh: boolean;
  isHotCore: boolean;
  color: string;
}

/**
 * High-impact atmospheric crimson nebula + floating glowing embers & large depth-of-field bokeh orbs.
 * Tuned to closely match the vivid incandescent scarlet atmosphere visible throughout 00:08–00:45 of the reference video.
 */
export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let scrollProgress = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const emberCount = prefersReduced ? 22 : isMobile ? 55 : 130;
    const bokehCount = prefersReduced ? 6 : isMobile ? 10 : 22;

    const colors = ['#FF1414', '#FF2E12', '#FF5522', '#FF8040', '#E10000'];

    const createParticles = (): Particle[] => {
      const list: Particle[] = [];
      for (let i = 0; i < emberCount; i++) {
        const isHotCore = i % 5 === 0;
        const radius = isHotCore ? Math.random() * 2.2 + 1.0 : Math.random() * 1.8 + 0.55;
        const baseAlpha = isHotCore ? Math.random() * 0.4 + 0.55 : Math.random() * 0.58 + 0.25;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: -(Math.random() * 0.48 + 0.1),
          radius,
          alpha: baseAlpha,
          baseAlpha,
          phase: Math.random() * Math.PI * 2,
          isBokeh: false,
          isHotCore,
          color: isHotCore ? '#FF9A66' : colors[Math.floor(Math.random() * colors.length)],
        });
      }
      for (let i = 0; i < bokehCount; i++) {
        const radius = Math.random() * 28 + 10;
        const baseAlpha = Math.random() * 0.45 + 0.18;
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.15,
          vy: -(Math.random() * 0.22 + 0.05),
          radius,
          alpha: baseAlpha,
          baseAlpha,
          phase: Math.random() * Math.PI * 2,
          isBokeh: true,
          isHotCore: false,
          color: i % 3 === 0 ? '#FF6A2E' : '#FF1814',
        });
      }
      return list;
    };

    let particles = createParticles();

    const handleResize = () => {
      resize();
      particles = createParticles();
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.tx = e.clientX / Math.max(width, 1);
      pointerRef.current.ty = e.clientY / Math.max(height, 1);
    };

    const handleScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - height, 1);
      scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    let time = 0;
    const render = () => {
      time += 0.015;
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.045;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.045;

      ctx.clearRect(0, 0, width, height);

      const pxOffset = (pointerRef.current.x - 0.5) * 38;
      const pyOffset = (pointerRef.current.y - 0.5) * 28;
      const scrollDrift = scrollProgress * 180;

      // Render volumetric drifting molten-crimson nebula clouds matching the video's iconic rich red glow
      const drawOrb = (cx: number, cy: number, r: number, hex: string, alpha: number) => {
        const clamped = Math.min(Math.max(alpha, 0), 0.85);
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `${hex}${Math.round(clamped * 255).toString(16).padStart(2, '0')}`);
        grad.addColorStop(0.42, `${hex}${Math.round(clamped * 0.5 * 255).toString(16).padStart(2, '0')}`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      };

      const midWave = Math.sin(scrollProgress * Math.PI) * 0.28;
      const contactWave = Math.pow(Math.max(0, (scrollProgress - 0.45) / 0.55), 1.2) * 0.34;

      // Left-lower scarlet cloud
      drawOrb(
        width * (0.2 + Math.sin(time * 0.32) * 0.07) + pxOffset * 0.65,
        height * (0.64 + Math.cos(time * 0.25) * 0.08) + pyOffset * 0.45,
        Math.max(width, height) * 0.54,
        '#E60A08',
        0.34 + midWave + contactWave * 0.7
      );

      // Right-upper incandescent crimson cloud
      drawOrb(
        width * (0.8 + Math.cos(time * 0.28) * 0.06) - pxOffset * 0.5,
        height * (0.3 + Math.sin(time * 0.22) * 0.07) - pyOffset * 0.4,
        Math.max(width, height) * 0.48,
        '#FF1814',
        0.28 + midWave * 0.55 + contactWave * 0.6
      );

      // Central volumetric pulse behind PROJECTS., SKILLS., and CONTACT.
      if (scrollProgress > 0.1) {
        drawOrb(
          width * (0.5 + Math.sin(time * 0.2) * 0.04) + pxOffset * 0.85,
          height * 0.56 + pyOffset * 0.45,
          Math.max(width, height) * 0.46,
          '#FF2010',
          0.16 + midWave * 0.5 + contactWave * 0.65
        );
      }

      // Draw crisp incandescent embers & soft glowing bokeh sparks
      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx + Math.sin(time + p.phase) * 0.14;
          p.y += p.vy;
        }
        p.alpha = p.baseAlpha * (0.68 + 0.32 * Math.sin(time * 2.4 + p.phase));

        if (p.y < -p.radius * 2.5) {
          p.y = height + p.radius * 2.5;
          p.x = Math.random() * width;
        }
        if (p.x < -p.radius * 2.5) p.x = width + p.radius;
        if (p.x > width + p.radius * 2.5) p.x = -p.radius;

        const drawX = p.x + pxOffset * (p.isBokeh ? 1.05 : 0.3);
        const drawY =
          ((p.y - scrollDrift * (p.isBokeh ? 0.55 : 0.22)) % (height + 80) + (height + 80)) %
            (height + 80) -
          40 +
          pyOffset * (p.isBokeh ? 0.8 : 0.22);

        if (p.isBokeh) {
          const g = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, p.radius);
          g.addColorStop(0, `rgba(255, 165, 95, ${p.alpha * 0.95})`);
          g.addColorStop(0.28, `rgba(255, 36, 18, ${p.alpha * 0.68})`);
          g.addColorStop(1, 'rgba(139, 0, 0, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.isHotCore ? '#FF6A2E' : '#FF1814';
          ctx.shadowBlur = p.isHotCore ? 14 : 7;
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Layer 1: Deep crimson-tinted obsidian base */}
      <div className="absolute inset-0 bg-[#080000]" />
      {/* Layer 2: Bold ambient crimson studio lighting matching reference video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 68% at 50% 100%, rgba(195,8,8,0.58) 0%, rgba(92,0,0,0.32) 46%, rgba(0,0,0,0) 78%), radial-gradient(ellipse 72% 62% at 86% 24%, rgba(205,12,8,0.4) 0%, rgba(0,0,0,0) 68%), radial-gradient(ellipse 55% 48% at 14% 45%, rgba(145,0,0,0.28) 0%, rgba(0,0,0,0) 68%)',
        }}
      />
      {/* Layer 3: Faint futuristic digital grid */}
      <div className="cyber-grid absolute inset-0 opacity-30" />
      {/* Layer 4: Live floating glowing ember + bokeh particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Layer 5: Cinematic film grain overlay */}
      <div className="film-grain absolute inset-0" />
    </div>
  );
};
