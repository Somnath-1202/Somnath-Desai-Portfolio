import { motion } from 'framer-motion';
import { Briefcase, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { LEADERSHIP_TIMELINE } from '../data/portfolioData';

export function LeadershipSection() {
  return (
    <section id="leadership" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Leadership Timeline"
          title="Leadership &"
          highlight="Responsibilities"
          description="Driving developer communities, coding clubs, AI bootcamps, and departmental initiatives through active technical leadership."
          icon={Compass}
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Vertical Spine */}
          <div className="absolute bottom-0 left-5 top-2 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-violet-500/30 sm:left-7" />

          <div className="space-y-8">
            {LEADERSHIP_TIMELINE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline Node */}
                <div className="absolute left-1.5 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/50 bg-[#070d1f] shadow-[0_0_20px_rgba(34,211,238,0.3)] sm:left-3.5">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                </div>

                <div className="glass-panel rounded-3xl p-6 transition hover:border-cyan-400/35 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                      <Briefcase className="h-3 w-3" />
                      {item.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-blue-300">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

