import { motion } from 'framer-motion';
import { ExternalLink, FileDown } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

export function ResumeSection() {
  return (
    <section id="resume" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Heading & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300">
              <span>09</span>
              <span className="h-[1px] w-8 bg-gradient-to-r from-cyan-400 to-violet-400" />
              <span>RESUME</span>
            </div>

            <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Everything,{' '}
              <span className="text-gradient">on one page.</span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Grab a copy of my resume for a concise overview of my education,
              projects, training and achievements.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={PORTFOLIO_CONFIG.resumePdfUrl}
                download={PORTFOLIO_CONFIG.resumeFileName}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.28)] transition hover:scale-[1.02]"
              >
                <FileDown className="h-4 w-4" />
                <span>Download Resume</span>
              </a>

              <a
                href={PORTFOLIO_CONFIG.resumePdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:bg-cyan-400/10"
              >
                <span>Open Resume</span>
                <ExternalLink className="h-4 w-4 text-cyan-300" />
              </a>
            </div>

            <div className="mt-6">
              <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-400/10 px-4 py-1.5 font-mono text-[11px] text-emerald-300">
                OnlineSomnath_RESUME.pdf &bull; Ready to Download
              </span>
            </div>
          </motion.div>

          {/* Right Column: Tilted Floating Resume Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 26, rotate: 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2.5 }}
            whileHover={{ rotate: 0, scale: 1.02 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ type: 'spring', stiffness: 240, damping: 20 }}
            className="flex justify-center lg:col-span-6 lg:justify-end"
          >
            <a
              href={PORTFOLIO_CONFIG.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Resume PDF"
              className="group relative block w-full max-w-[440px]"
            >
              {/* Soft ambient shadow behind sheet */}
              <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-cyan-500/15 via-blue-500/10 to-violet-500/15 blur-2xl" />

              <div className="glass-panel relative min-h-[460px] rounded-3xl p-7 sm:min-h-[520px] sm:p-9">
                {/* Resume Header */}
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {PORTFOLIO_CONFIG.fullName}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-cyan-300">
                  AI &amp; Software Development Enthusiast
                </p>

                {/* Gradient Divider */}
                <div className="my-5 h-[2px] w-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500" />

                {/* Structured Resume Preview Bars & Verified Highlights */}
                <div className="space-y-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Education
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-200">
                      B.Tech CSBS • TKIET Warananagar | Diploma: 89.88% (BSIET)
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-2.5 w-11/12 rounded-full bg-white/[0.06]" />
                      <div className="h-2.5 w-9/12 rounded-full bg-white/[0.05]" />
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Projects &amp; Training
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-200">
                      IntelliHire • DEXA Voice Assistant • iGAP 12-Wk AI Training
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-2.5 w-full rounded-full bg-white/[0.06]" />
                      <div className="h-2.5 w-10/12 rounded-full bg-white/[0.05]" />
                      <div className="h-2.5 w-8/12 rounded-full bg-white/[0.04]" />
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      Leadership &amp; Recognitions
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-200">
                      GDG on Campus Technical Lead • 9+ State &amp; National Awards
                    </p>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-2.5 w-11/12 rounded-full bg-white/[0.06]" />
                      <div className="h-2.5 w-7/12 rounded-full bg-white/[0.05]" />
                      <div className="h-2.5 w-9/12 rounded-full bg-white/[0.04]" />
                    </div>
                  </div>

                  <div className="pt-2 space-y-1.5 opacity-60">
                    <div className="h-2.5 w-10/12 rounded-full bg-white/[0.05]" />
                    <div className="h-2.5 w-6/12 rounded-full bg-white/[0.04]" />
                  </div>
                </div>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
