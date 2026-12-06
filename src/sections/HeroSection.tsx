import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDownRight,
  Code2,
  Cpu,
  FileDown,
  Mail,
  MapPin,
  Rocket,
  Terminal,
  Users,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { HERO_METRICS, PORTFOLIO_CONFIG } from '../data/portfolioData';

const FLOATING_BADGES = [
  { label: 'AI Explorer', icon: Cpu, accent: 'text-cyan-300 border-cyan-400/45', delay: 0 },
  { label: 'Problem Solver', icon: Code2, accent: 'text-blue-300 border-blue-400/45', delay: 0.4 },
  { label: 'Team Leader', icon: Users, accent: 'text-violet-300 border-violet-400/45', delay: 0.8 },
  { label: 'Tech Enthusiast', icon: Rocket, accent: 'text-emerald-300 border-emerald-400/45', delay: 1.2 },
];

export function HeroSection() {
  const [identityIndex, setIdentityIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIdentityIndex((prev) => (prev + 1) % PORTFOLIO_CONFIG.identities.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden pb-16 pt-28 sm:pt-32"
    >
      {/* Ambient Hero Glows */}
      <div className="pointer-events-none absolute -left-32 top-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-96 w-96 rounded-full bg-violet-600/15 blur-[130px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Kinetic Typography & 10-second Story */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-200"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span>B.Tech CSBS • TKIET Warananagar</span>
              <span className="text-slate-500">|</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3 w-3 text-cyan-400" />
                Maharashtra, India
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {PORTFOLIO_CONFIG.displayName.split(' ')[0]}{' '}
              <span className="text-gradient">
                {PORTFOLIO_CONFIG.displayName.split(' ')[1]}
              </span>
            </motion.h1>

            {/* Animated Rotating Identity */}
            <div className="mt-4 flex min-h-[38px] items-center gap-2.5">
              <Terminal className="h-5 w-5 shrink-0 text-cyan-400" />
              <div className="relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={identityIndex}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35 }}
                    className="font-mono text-base font-medium text-cyan-200 sm:text-xl"
                  >
                    {PORTFOLIO_CONFIG.identities[identityIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18, duration: 0.55 }}
              className="mt-5 max-w-2xl text-xl font-medium text-slate-200 sm:text-xl"
            >
              {PORTFOLIO_CONFIG.heroTagline}
            </motion.p>

            {/* Concise 10-second Judge Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.55 }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400"
            >
              B.Tech CSBS student,{' '}
              <span className="text-slate-200 font-medium">
                Technical Lead at GDG on Campus TKIET (2026–27)
              </span>
              , with{' '}
              <span className="text-slate-200 font-medium">
                9+ state &amp; national-level competition recognitions
              </span>
              . Passionate about AI and software development, transforming innovative ideas into impactful solutions through projects like{' '}
              <span className="text-cyan-300 font-medium">IntelliHire</span> and{' '}
              <span className="text-cyan-300 font-medium">DEXA</span>.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.55 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.32)] transition hover:scale-[1.02] hover:shadow-[0_0_36px_rgba(34,211,238,0.5)]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={PORTFOLIO_CONFIG.resumePdfUrl}
                download={PORTFOLIO_CONFIG.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
              >
                <FileDown className="h-4 w-4 text-cyan-300" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-5 py-3.5 text-sm font-medium text-slate-300 transition hover:border-violet-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-violet-400" />
                <span>Contact Me</span>
              </button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.42, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Connect
              </span>
              <a
                href={PORTFOLIO_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-400/50 hover:text-blue-300"
              >
                <LinkedinIcon className="h-4 w-4 text-blue-400" />
                <span>LinkedIn</span>
              </a>

              {PORTFOLIO_CONFIG.socials.github ? (
                <a
                  href={PORTFOLIO_CONFIG.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  <GithubIcon className="h-4 w-4 text-cyan-300" />
                  <span>GitHub</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  title="Editable placeholder: set socials.github in src/data/portfolioData.ts"
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-amber-400/35 bg-amber-400/5 px-3.5 py-2 text-xs font-medium text-amber-200/90 transition hover:border-amber-300"
                >
                  <GithubIcon className="h-4 w-4 text-amber-300" />
                  <span>GitHub (Add URL)</span>
                </button>
              )}

              {PORTFOLIO_CONFIG.socials.email ? (
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    PORTFOLIO_CONFIG.socials.email
                  )}&su=${encodeURIComponent('Portfolio Inquiry')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/50 hover:text-violet-300"
                >
                  <Mail className="h-4 w-4 text-violet-400" />
                  <span>E-Mail</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-400/50 hover:text-violet-300"
                >
                  <Mail className="h-4 w-4 text-violet-400" />
                  <span>E-Mail</span>
                </button>
              )}
            </motion.div>
          </div>

          {/* Right Column: Circular Glowing Halo Portrait + Floating Badges + Nameplate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:col-span-5"
          >
            <div
              id="hero-profile-card"
              className="relative flex w-full max-w-[480px] flex-col items-center pt-4"
            >
              {/* Soft Deep Indigo-Violet Ambient Backlight */}
              <div className="pointer-events-none absolute top-4 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-600/20 via-indigo-500/15 to-violet-600/25 blur-3xl" />

              {/* Subtle Floating Code Symbols */}
              <motion.span
                animate={{ y: [-4, 4, -4], opacity: [0.35, 0.75, 0.35] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-4 top-6 font-mono text-xs text-cyan-300/75"
              >
                &lt;/&gt;
              </motion.span>


              {/* Circle + Right Floating Badges Row */}
              <div className="relative flex w-full items-center justify-center">
                {/* Crisp Gradient Rim Portrait */}
                <div className="relative flex items-center justify-center sm:-translate-x-1">
                  {/* Thin 1px Orbit Ring with 2 Smooth Gliding Satellite Nodes */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                    className="pointer-events-none absolute -inset-4 rounded-full border border-indigo-400/20"
                  >
                    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
                    <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_12px_#a78bfa]" />
                  </motion.div>

                  {/* Sharp 2px Gradient Rim (No Blurry Sky-Blue Halo) */}
                  <div className="relative rounded-full bg-gradient-to-tr from-cyan-400/80 via-blue-500/75 to-violet-500/85 p-[2px] shadow-[0_0_40px_rgba(99,102,241,0.28)]">
                    <div className="relative h-64 w-64 overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.18)_0%,rgba(12,18,40,0.92)_62%,rgba(5,8,20,0.98)_100%)] sm:h-72 sm:w-72">
                      {/* Subtle Dot Matrix Inside */}
                      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-25" />

                      {PORTFOLIO_CONFIG.profileImageUrl ? (
                        <img
                          src={PORTFOLIO_CONFIG.profileImageUrl}
                          alt="Somnath Uttam Desai"
                          className="relative z-10 h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="relative z-10 flex h-full w-full items-center justify-center font-display text-5xl font-bold text-gradient">
                          SUD
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-14 bg-gradient-to-t from-[#050814]/80 to-transparent" />
                    </div>
                  </div>
                </div>

                {/* Right-Side 4 Floating Glowing Pills (Shifted Right, Clear of Portrait) */}
                <div className="hidden flex-col gap-2.5 sm:flex sm:-ml-4 sm:z-30">
                  {FLOATING_BADGES.map((badge, i) => {
                    const Icon = badge.icon;
                    return (
                      <motion.div
                        key={badge.label}
                        animate={{ y: [-3, 3, -3] }}
                        transition={{
                          duration: 3.6,
                          repeat: Infinity,
                          delay: badge.delay,
                          ease: 'easeInOut',
                        }}
                        style={{ marginLeft: i === 1 || i === 2 ? '16px' : '0px' }}
                        className={`glass-pill inline-flex items-center gap-2.5 rounded-full border px-4 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(34,211,238,0.4)] ${badge.accent}`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" />
                        <span className="whitespace-nowrap font-display text-xs font-semibold text-white">
                          {badge.label}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Compact Row for the 4 Pills */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
                {FLOATING_BADGES.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <span
                      key={badge.label}
                      className={`glass-pill inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold text-white ${badge.accent}`}
                    >
                      <Icon className="h-3 w-3" />
                      {badge.label}
                    </span>
                  );
                })}
              </div>

              {/* Centered Transparent Frosted Glass Nameplate Card */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.55 }}
                className="relative z-10 -mt-7 w-full max-w-[440px] rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 px-5 py-4 text-center shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition duration-300 hover:border-cyan-400/60 hover:shadow-[0_0_30px_rgba(34,211,238,0.22)]"
              >
                <div className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent" />

                <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  <span className="text-gradient">Somnath</span> Uttam Desai
                </h2>
                <p className="mt-1 whitespace-nowrap text-[11px] font-medium text-slate-200 sm:text-xs">
                  AI &amp; Software Developer | Technical Leader | Problem Solver
                </p>

                <div className="my-3 h-[1px] w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-200 transition hover:border-cyan-400/45">
                    <MapPin className="h-3 w-3 text-cyan-400" />
                    TKIET, Warananagar
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-200 transition hover:border-violet-400/45">
                    <MapPin className="h-3 w-3 text-violet-400" />
                    Maharashtra, India
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* 10-Second Verified Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.6 }}
          className="mt-14 grid grid-cols-2 gap-3.5 sm:gap-5 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="glass-panel group rounded-2xl p-4 transition hover:border-cyan-400/35 sm:p-5"
            >
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                <span className="text-gradient">
                  <AnimatedCounter
                    target={metric.value}
                    suffix={metric.suffix}
                    decimals={metric.decimals ?? 0}
                  />
                </span>
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-200 sm:text-sm">
                {metric.label}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                {metric.detail}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
