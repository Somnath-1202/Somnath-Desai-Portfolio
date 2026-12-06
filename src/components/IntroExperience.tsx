import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FastForward, Sparkles } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

interface IntroExperienceProps {
  onComplete: () => void;
}

const SPARKS = [
  { id: 1, x: -160, y: -110, delay: 0.1 },
  { id: 2, x: 170, y: -90, delay: 0.25 },
  { id: 3, x: -190, y: 95, delay: 0.4 },
  { id: 4, x: 155, y: 120, delay: 0.15 },
  { id: 5, x: 0, y: -175, delay: 0.3 },
  { id: 6, x: -95, y: 165, delay: 0.45 },
  { id: 7, x: 110, y: -155, delay: 0.2 },
  { id: 8, x: 210, y: 15, delay: 0.35 },
];

export function IntroExperience({ onComplete }: IntroExperienceProps) {
  const [phase, setPhase] = useState<'monogram' | 'identity' | 'exit'>('monogram');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = window.setTimeout(() => setPhase('identity'), 1200);
    const t2 = window.setTimeout(() => setPhase('exit'), 3350);
    const t3 = window.setTimeout(() => onComplete(), 3950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setPhase('exit');
    window.setTimeout(() => onComplete(), 360);
  };

  const nameLetters = PORTFOLIO_CONFIG.displayName.split('');

  return (
    <AnimatePresence>
      <motion.div
        key="intro-overlay"
        initial={{ opacity: 1 }}
        animate={
          phase === 'exit'
            ? { opacity: 0, scale: 1.08, filter: 'blur(6px)' }
            : { opacity: 1, scale: 1, filter: 'blur(0px)' }
        }
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030612] px-6 text-center"
        data-intro-dark
        role="dialog"
        aria-label="Portfolio Introduction"
      >
        {/* Deep Multi-Layer Aurora Glow */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.75, 1, 0.85] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.22)_0%,rgba(59,130,246,0.12)_30%,rgba(139,92,246,0.08)_50%,transparent_72%)]"
        />

        {/* Perspective Digital Grid */}
        <motion.div
          initial={{ opacity: 0, scale: 1.25 }}
          animate={{ opacity: 0.5, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="grid-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(circle_at_center,black_25%,transparent_75%)]"
        />

        {/* HUD Corner Reticles */}
        <motion.div
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 0.65, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-6 sm:inset-12"
        >
          <span className="absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 border-cyan-400/50" />
          <span className="absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 border-cyan-400/50" />
          <span className="absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 border-violet-400/50" />
          <span className="absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 border-violet-400/50" />
        </motion.div>

        {/* Converging Energy Sparks */}
        {SPARKS.map((spark) => (
          <motion.span
            key={spark.id}
            initial={{ opacity: 0, x: spark.x, y: spark.y, scale: 0.5 }}
            animate={{
              opacity: [0, 0.9, 0],
              x: spark.x * 0.35,
              y: spark.y * 0.35,
              scale: [0.5, 1.3, 0.4],
            }}
            transition={{
              delay: spark.delay,
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]"
          />
        ))}

        {/* Dual Counter-Rotating Orbital Rings */}
        <motion.div
          initial={{ opacity: 0, scale: 0.65, rotate: -35 }}
          animate={{ opacity: 0.6, scale: 1, rotate: 95 }}
          transition={{ duration: 3.6, ease: 'easeOut' }}
          className="pointer-events-none absolute h-[280px] w-[280px] rounded-full border border-cyan-400/25 sm:h-[430px] sm:w-[430px]"
        >
          <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_18px_#22d3ee]" />
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_14px_#60a5fa]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: 45 }}
          animate={{ opacity: 0.4, scale: 1.08, rotate: -70 }}
          transition={{ duration: 3.6, ease: 'easeOut' }}
          className="pointer-events-none absolute h-[340px] w-[340px] rounded-full border border-dashed border-violet-400/30 sm:h-[530px] sm:w-[530px]"
        >
          <span className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-400 shadow-[0_0_14px_#a78bfa]" />
        </motion.div>

        {/* Skip Intro Button */}
        <motion.button
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          onClick={handleSkip}
          className="glass-pill group absolute right-6 top-6 z-20 flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200 sm:right-10 sm:top-10"
        >
          <span>Skip Intro</span>
          <FastForward className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </motion.button>

        {/* Centerpiece Sequence */}
        <div className="relative z-10 flex max-w-3xl flex-col items-center">
          {/* Glowing SUD Monogram with Laser Scan Sweep */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              phase === 'monogram'
                ? { opacity: 1, scale: 1, y: 0 }
                : { opacity: 1, scale: 0.82, y: -12 }
            }
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-5 flex items-center justify-center"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-400/35 via-blue-500/30 to-violet-500/35 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-cyan-400/45 bg-[#070c1f]/95 px-8 py-4 shadow-[0_0_48px_rgba(34,211,238,0.25)]">
              {/* Laser Scanner Sweep */}
              <motion.div
                initial={{ x: '-120%' }}
                animate={{ x: '220%' }}
                transition={{ delay: 0.35, duration: 1.1, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-y-0 w-12 -skew-x-12 bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent"
              />
              <span className="relative font-display text-3xl font-extrabold tracking-[0.26em] text-gradient sm:text-5xl">
                {PORTFOLIO_CONFIG.initials}
              </span>
            </div>
          </motion.div>

          {/* Animated Laser Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 h-[1.5px] w-52 origin-center bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_14px_#22d3ee] sm:w-80"
          />

          {/* Staggered Kinetic Full Name Reveal */}
          <div className="flex flex-col items-center">
            <h1
              aria-label={PORTFOLIO_CONFIG.displayName}
              className="flex flex-wrap justify-center font-display text-3xl font-bold tracking-[0.14em] text-white sm:text-5xl md:text-6xl"
            >
              {nameLetters.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                  animate={
                    phase === 'identity' || phase === 'exit'
                      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                      : { opacity: 0, y: 18, filter: 'blur(6px)' }
                  }
                  transition={{
                    delay: phase === 'identity' || phase === 'exit' ? i * 0.032 : 0,
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={char === ' ' ? 'w-3 sm:w-4' : 'inline-block'}
                >
                  {char}
                </motion.span>
              ))}
            </h1>

            {/* Tagline & Domain Pill */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={
                phase === 'identity' || phase === 'exit'
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 10 }
              }
              transition={{ delay: 0.45, duration: 0.55 }}
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-violet-400" />
              <span>{PORTFOLIO_CONFIG.introTagline}</span>
            </motion.p>

            <motion.span
              initial={{ opacity: 0, scale: 0.92 }}
              animate={
                phase === 'identity' || phase === 'exit'
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.92 }
              }
              transition={{ delay: 0.65, duration: 0.45 }}
              className="mt-4 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1 font-mono text-[10px] uppercase tracking-widest text-slate-300"
            >
              AI • Software Development • Technical Leadership
            </motion.span>
          </div>
        </div>

        {/* Bottom Progress Hairline */}
        <div className="absolute bottom-8 left-1/2 w-44 -translate-x-1/2 overflow-hidden rounded-full bg-white/10 sm:w-64">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 3.5, ease: 'linear' }}
            className="h-0.5 origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
