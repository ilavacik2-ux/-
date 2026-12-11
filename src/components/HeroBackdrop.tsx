import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
  warm: boolean;
}

export function HeroBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.62;
    let pointerY = 0.45;
    let time = 0;

    const particles: Particle[] = Array.from({ length: 44 }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00018,
      r: 1 + Math.random() * 2.1,
      alpha: 0.14 + Math.random() * 0.34,
      warm: idx % 2 === 0,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft interactive warm spotlight behind portrait & headline
      const glowX = width * pointerX;
      const glowY = height * pointerY;
      const spot = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, Math.max(width, height) * 0.42);
      spot.addColorStop(0, 'rgba(226, 186, 122, 0.14)');
      spot.addColorStop(0.55, 'rgba(226, 186, 122, 0.04)');
      spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);

      // Architectural orbital rings centered subtly around the composition
      const cx = width * 0.64 + (pointerX - 0.5) * 28;
      const cy = height * 0.48 + (pointerY - 0.5) * 20;
      const baseR = Math.min(width, height) * 0.28;

      for (let i = 0; i < 3; i++) {
        const radius = baseR + i * 115;
        const rot = time * (i % 2 === 0 ? 0.18 : -0.12) + i * 1.1;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);

        ctx.strokeStyle =
          i === 1 ? 'rgba(226, 186, 122, 0.14)' : 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0.2, Math.PI * 1.45);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
        ctx.setLineDash([4, 10]);
        ctx.beginPath();
        ctx.arc(0, 0, radius + 16, Math.PI * 0.7, Math.PI * 1.9);
        ctx.stroke();
        ctx.restore();
      }

      // Drifting ambient light dust
      for (const p of particles) {
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -0.05) p.y = 1.05;
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;
        }

        const px = p.x * width + (pointerX - 0.5) * p.r * 12;
        const py = p.y * height + (pointerY - 0.5) * p.r * 8;
        ctx.fillStyle = p.warm
          ? `rgba(232, 198, 140, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.85})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      time += 0.008;
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerX = (e.clientX - rect.left) / rect.width;
      pointerY = (e.clientY - rect.top) / rect.height;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    if (reducedMotion) {
      draw();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="hero-bg-canvas" aria-hidden="true" />
      <div className="hero-bg-watermark" aria-hidden="true">
        VATCIK_ILYU
      </div>
    </>
  );
}
