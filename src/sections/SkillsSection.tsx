import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Globe,
  Layers,
  Users,
  Wrench,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  web: Globe,
  ai: BrainCircuit,
  tools: Wrench,
  professional: Users,
};

const ACCENT_CLASSES: Record<SkillCategory['accent'], string> = {
  cyan: 'border-cyan-400/25 bg-cyan-400/10 text-cyan-300',
  blue: 'border-blue-400/25 bg-blue-400/10 text-blue-300',
  violet: 'border-violet-400/25 bg-violet-400/10 text-violet-300',
  emerald: 'border-emerald-400/25 bg-emerald-400/10 text-emerald-300',
  amber: 'border-amber-400/25 bg-amber-400/10 text-amber-300',
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="relative py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Dashboard"
            title="Skills &"
            highlight="Capabilities"
            icon={Cpu}
          />

          {/* Compact Filter Bar */}
          <div className="mb-8 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition duration-300 ${
                selectedCategory === 'all'
                  ? 'border border-cyan-400/60 bg-cyan-400/20 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.28)]'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(34,211,238,0.22)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>All</span>
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] ?? Code2;
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition duration-300 ${
                    active
                      ? 'border border-cyan-400/60 bg-cyan-400/20 text-cyan-200 shadow-[0_0_20px_rgba(34,211,238,0.28)]'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(34,211,238,0.22)]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact High-Density Bento Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            const accentBadge = ACCENT_CLASSES[category.accent];

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.04, duration: 0.4 }}
                className={`glass-panel group/card rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-[0_0_34px_rgba(34,211,238,0.22)] ${
                  category.id === 'professional' && selectedCategory === 'all'
                    ? 'sm:col-span-2 lg:col-span-2'
                    : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${accentBadge}`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {category.title}
                      </h3>
                      <p className="text-[11px] text-slate-400">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compact Interactive Skill Pills */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      title={item.context}
                      className="group inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#060b1b]/85 px-3 py-2 transition duration-300 hover:border-cyan-400/60 hover:bg-cyan-400/[0.1] hover:shadow-[0_0_18px_rgba(34,211,238,0.26)]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/70 transition group-hover:scale-125 group-hover:bg-cyan-300" />
                      <span className="font-display text-xs font-semibold text-white group-hover:text-cyan-200">
                        {item.name}
                      </span>
                      <span className="hidden text-[11px] text-slate-400 xl:inline">
                        &middot; {item.context}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
