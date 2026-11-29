import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import type { Theme } from '../types/portfolio';

interface AmbientBackgroundProps {
  theme: Theme;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function AmbientBackground({ theme }: AmbientBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  const cursorX = useMotionValue(-600);
  const cursorY = useMotionValue(-600);
  const smoothX = useSpring(cursorX, { stiffness: 120, damping: 28 });
  const smoothY = useSpring(cursorY, { stiffness: 120, damping: 28 });

  useEffect(() => {
    if (prefersReduced) return;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return;

    const onMove = (e: PointerEvent) => {
      cursorX.set(e.clientX - 240);
      cursorY.set(e.clientY - 240);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [cursorX, cursorY, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const mouse = { x: -9999, y: -9999 };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = Math.min(Math.max(Math.floor((width * height) / 28000), 22), 54);
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.36,
      vy: (Math.random() - 0.5) * 0.36,
      r: Math.random() * 1.6 + 0.9,
      alpha: Math.random() * 0.45 + 0.2,
    }));

    const onPointerMove = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onPointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const rgb = theme === 'light' ? '2, 132, 199' : '56, 189, 248';
    const maxLinkDist = 130;

    const tick = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dxMouse = p.x - mouse.x;
          const dyMouse = p.y - mouse.y;
          const distMouse = Math.hypot(dxMouse, dyMouse);

          if (distMouse < 120 && distMouse > 1) {
            const force = (120 - distMouse) / 120;
            p.vx += (dxMouse / distMouse) * force * 0.035;
            p.vy += (dyMouse / distMouse) * force * 0.035;
          }

          p.vx *= 0.992;
          p.vy *= 0.992;

          // Keep a gentle minimum drift
          const speed = Math.hypot(p.vx, p.vy);
          if (speed < 0.14) {
            p.vx += (Math.random() - 0.5) * 0.04;
            p.vy += (Math.random() - 0.5) * 0.04;
          } else if (speed > 1.1) {
            p.vx = (p.vx / speed) * 1.1;
            p.vy = (p.vy / speed) * 1.1;
          }

          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${p.alpha})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dist = Math.hypot(p.x - q.x, p.y - q.y);
            if (dist < maxLinkDist) {
              const lineAlpha = (1 - dist / maxLinkDist) * (theme === 'light' ? 0.14 : 0.18);
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [theme, prefersReduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Interactive Constellation Canvas */}
      {!prefersReduced && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-85" />
      )}

      {/* Drifting Ambient Orbs */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -34, 18, 0], y: [0, 26, -18, 0], scale: [1, 1.08, 0.96, 1] }
        }
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-24 -top-44 h-[560px] w-[560px] rounded-full opacity-55 blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)' }}
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 40, -20, 0], y: [0, -32, 24, 0], scale: [1, 0.94, 1.09, 1] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-44 top-[44%] h-[500px] w-[500px] rounded-full opacity-35 blur-[130px]"
        style={{ background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)' }}
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -28, 22, 0], y: [0, -20, 18, 0], scale: [1, 1.1, 0.95, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-44 right-[15%] h-[420px] w-[420px] rounded-full opacity-25 blur-[120px]"
        style={{ background: 'radial-gradient(circle, var(--accent-glow), transparent 70%)' }}
      />

      {/* Mouse-Following Ambient Spotlight */}
      {!prefersReduced && (
        <motion.div
          className="hidden h-[480px] w-[480px] rounded-full opacity-30 blur-[100px] md:block"
          style={{
            x: smoothX,
            y: smoothY,
            background: 'radial-gradient(circle, var(--accent-glow), transparent 68%)',
          }}
        />
      )}

      {/* Subtle Dot Grid */}
      <div className="ambient-dots absolute inset-0 opacity-[0.16]" />
    </div>
  );
}
