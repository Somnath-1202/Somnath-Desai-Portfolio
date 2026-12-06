import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
  hue: 'cyan' | 'blue' | 'violet';
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999, active: false };

    const particleCount = Math.min(76, Math.max(32, Math.floor((width * height) / 22000)));
    const hues: Particle['hue'][] = ['cyan', 'blue', 'violet'];

    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (prefersReduced ? 0.08 : 0.45),
      vy: (Math.random() - 0.5) * (prefersReduced ? 0.08 : 0.45),
      radius: Math.random() * 1.6 + 1.1,
      alpha: Math.random() * 0.35 + 0.3,
      phase: Math.random() * Math.PI * 2,
      hue: hues[i % 3],
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let tick = 0;
    const render = () => {
      tick += 0.02;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Cursor-reactive neural links
        if (mouse.active) {
          const mdx = mouse.x - p.x;
          const mdy = mouse.y - p.y;
          const mDistSq = mdx * mdx + mdy * mdy;
          if (mDistSq < 34000) {
            const mOpacity = (1 - mDistSq / 34000) * 0.34;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(34, 211, 238, ${mOpacity})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Breathing glow halo + crisp core particle
        const pulse = 0.72 + Math.sin(tick + p.phase) * 0.28;
        const softAlpha = p.alpha * pulse;

        const colorRgb =
          p.hue === 'cyan'
            ? '34, 211, 238'
            : p.hue === 'blue'
            ? '96, 165, 250'
            : '167, 139, 250';

        // Soft outer halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb}, ${softAlpha * 0.22})`;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorRgb}, ${softAlpha * 0.9})`;
        ctx.fill();

        // Soft gradient constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < 24000) {
            const opacity = (1 - distSq / 24000) * 0.19;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Animated drifting aurora orbs */}
      <motion.div
        animate={{
          x: [0, 70, -35, 0],
          y: [0, 45, -25, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-cyan-500/18 blur-[135px]"
      />

      <motion.div
        animate={{
          x: [0, -75, 40, 0],
          y: [0, -55, 30, 0],
          scale: [1, 1.12, 0.92, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[-8%] top-[18%] h-[500px] w-[500px] rounded-full bg-blue-600/18 blur-[145px]"
      />

      <motion.div
        animate={{
          x: [0, 55, -50, 0],
          y: [0, -45, 35, 0],
          scale: [1, 1.18, 0.94, 1],
        }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-14%] left-[22%] h-[540px] w-[540px] rounded-full bg-violet-600/18 blur-[150px]"
      />

      {/* Subtle gliding data-pulse light streaks */}
      <motion.div
        animate={{ x: ['-20%', '120%'], opacity: [0, 0.45, 0] }}
        transition={{ duration: 7, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
        className="absolute top-[28%] h-[1px] w-64 bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
      />
      <motion.div
        animate={{ x: ['120%', '-20%'], opacity: [0, 0.35, 0] }}
        transition={{ duration: 9, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut', delay: 2 }}
        className="absolute top-[68%] h-[1px] w-72 bg-gradient-to-r from-transparent via-violet-400/50 to-transparent"
      />

      {/* Subtle cyber grid */}
      <div className="grid-pattern absolute inset-0 opacity-28 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]" />

      {/* Interactive breathing neural constellation canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
    </div>
  );
}
