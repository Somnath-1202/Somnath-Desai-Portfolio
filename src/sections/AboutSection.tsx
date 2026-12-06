import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Compass, Cpu, GraduationCap, Layers, Sparkles, Users } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ABOUT_STORY, PORTFOLIO_CONFIG } from '../data/portfolioData';

const PILLAR_META = [
  { icon: GraduationCap, tag: '89.88% Diploma → B.Tech CSBS' },
  { icon: Cpu, tag: 'iGAP 12-Wk AI • IntelliHire & DEXA' },
  { icon: Users, tag: 'GDG Tech Lead • LogiCode Core' },
];

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ABOUT_STORY.pillars.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentPillar = ABOUT_STORY.pillars[activeIndex] ?? ABOUT_STORY.pillars[0];
  const ActiveIcon = PILLAR_META[activeIndex]?.icon ?? Sparkles;
  const activeTag = PILLAR_META[activeIndex]?.tag ?? '';

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Mindset,"
          highlight="Leadership Driven"
          description={ABOUT_STORY.headline}
          icon={Compass}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left: Narrative & Auto-Cycling Interactive Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="glass-panel relative overflow-hidden rounded-3xl p-6 transition duration-300 hover:border-cyan-400/45 hover:shadow-[0_0_32px_rgba(34,211,238,0.14)] sm:p-8 lg:col-span-7"
          >
            {/* Subtle top glow accent */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 opacity-75" />

            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                01 // Engineering Story
              </span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-0.5 font-mono text-[10px] text-cyan-200">
                Auto-Cycling
              </span>
            </div>

            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {ABOUT_STORY.summary}
            </p>

            {/* Auto-Advancing Pillar Tabs (Pause ONLY when hovering these small tabs) */}
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="mt-8 flex flex-wrap gap-2.5"
            >
              {ABOUT_STORY.pillars.map((pillar, idx) => {
                const active = idx === activeIndex;
                const Icon = PILLAR_META[idx]?.icon ?? Sparkles;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-4 py-2.5 text-xs font-semibold transition duration-300 sm:text-sm ${
                      active
                        ? 'border border-cyan-400/60 bg-cyan-400/15 text-cyan-200 shadow-[0_0_22px_rgba(34,211,238,0.25)]'
                        : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/40 hover:text-white'
                    }`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${active ? 'text-cyan-300' : 'text-slate-400'}`} />
                    <span>{pillar.label}</span>
                    {active && !paused && (
                      <motion.span
                        key={`prog-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 4.2, ease: 'linear' }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 to-violet-400"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Animated Active Pillar Content */}
            <div className="mt-5 min-h-[155px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.id}
                  initial={{ opacity: 0, y: 10, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.985 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#060b1b]/90 p-5 pl-6 shadow-[0_12px_32px_rgba(0,0,0,0.35)]"
                >
                  <span className="absolute bottom-4 left-0 top-4 w-1 rounded-r-full bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-300">
                        <ActiveIcon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {currentPillar.title}
                      </h3>
                    </div>
                    {activeTag && (
                      <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-0.5 font-mono text-[10px] text-violet-200">
                        {activeTag}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {currentPillar.content}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Right: Bento Focus & Core Interests */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.1, duration: 0.55 }}
              className="glass-panel rounded-3xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_32px_rgba(34,211,238,0.2)]"
            >
              <div className="mb-4 flex items-center gap-2.5 text-cyan-300">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10">
                  <Cpu className="h-4 w-4" />
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  Core Focus &amp; Interests
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO_CONFIG.interests.map((interest) => (
                  <span
                    key={interest}
                    className="group inline-flex items-center gap-2 rounded-xl border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-200 transition duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/15 hover:text-cyan-100 hover:shadow-[0_0_16px_rgba(34,211,238,0.28)]"
                  >
                    <Sparkles className="h-3 w-3 text-cyan-400 transition group-hover:scale-110" />
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.18, duration: 0.55 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="glass-panel group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-[0_0_28px_rgba(167,139,250,0.22)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/35 bg-violet-500/10 text-violet-300 transition group-hover:scale-110">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <p className="mt-3 font-display text-xl font-bold text-white group-hover:text-violet-200">
                  Diploma &rarr; B.Tech
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  89.88% Diploma aggregate to CSBS at TKIET Warananagar.
                </p>
              </div>
              <div className="glass-panel group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.22)]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 transition group-hover:scale-110">
                  <Layers className="h-5 w-5" />
                </span>
                <p className="mt-3 font-display text-xl font-bold text-white group-hover:text-cyan-200">
                  Builder &amp; Leader
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  GDG Technical Lead, LogiCode Core &amp; AI project creator.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: 0.24, duration: 0.55 }}
              className="rounded-2xl border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-[0_0_28px_rgba(34,211,238,0.2)]"
            >
              <div className="flex items-start gap-3">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    Continuous Learning Ethos
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    Combining 12 weeks of AI industrial training, national competitions, and community leadership to grow as a software developer.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
