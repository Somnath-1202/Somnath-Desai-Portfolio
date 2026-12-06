import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  FolderGit2,
  Layers,
  LayoutGrid,
  Mic,
  Sparkles,
  X,
} from 'lucide-react';
import { GithubIcon } from '../components/BrandIcons';
import { SectionHeading } from '../components/SectionHeading';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

function ProjectVisualCard({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  if (project.imageUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#060b1b]">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="h-full w-full object-cover object-top brightness-[1.04] contrast-[1.05] transition duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#070d1f]/60 to-transparent" />
      </div>
    );
  }

  const isVoice = project.visualType === 'dexa';
  const isPlaceholder = project.visualType === 'placeholder';

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0b132b] via-[#070d1f] to-[#130d29] text-center ${
        compact ? 'p-5' : 'p-8'
      }`}
    >
      <div className="grid-pattern absolute inset-0 opacity-45" />
      <div
        className={`pointer-events-none absolute h-40 w-40 rounded-full blur-[65px] ${
          isVoice
            ? 'bg-violet-500/25'
            : isPlaceholder
            ? 'bg-amber-500/15'
            : 'bg-cyan-400/25'
        }`}
      />

      <div className="relative flex flex-col items-center">
        <div
          className={`mb-3 flex items-center justify-center rounded-2xl border ${
            compact ? 'h-12 w-12' : 'h-14 w-14'
          } ${
            isVoice
              ? 'border-violet-400/40 bg-violet-500/15 text-violet-300'
              : isPlaceholder
              ? 'border-amber-400/40 bg-amber-500/10 text-amber-300'
              : 'border-cyan-400/40 bg-cyan-400/15 text-cyan-300'
          }`}
        >
          {isVoice ? (
            <Mic className={compact ? 'h-6 w-6' : 'h-7 w-7'} />
          ) : isPlaceholder ? (
            <FolderGit2 className={compact ? 'h-6 w-6' : 'h-7 w-7'} />
          ) : (
            <Cpu className={compact ? 'h-6 w-6' : 'h-7 w-7'} />
          )}
        </div>

        <h3
          className={`font-display font-bold tracking-tight text-white ${
            compact ? 'text-xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {project.title}
        </h3>

        <span className="mt-2.5 rounded-full border border-dashed border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[10px] text-amber-200">
          {project.isPlaceholder
            ? 'Add verified project details & screenshot'
            : 'Screenshot slot (public/assets/projects/)'}
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [expandedAll, setExpandedAll] = useState(true);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollRow = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -390 : 390,
      behavior: 'smooth',
    });
  };

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Software Showcase"
            title="Software I've"
            highlight="shipped."
            description="Applied AI systems and accessible software solutions engineered to solve real-world problems."
            icon={Layers}
          />

          <div className="mb-12 flex items-center gap-2.5">
            {!expandedAll && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollRow('left')}
                  aria-label="Scroll projects left"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRow('right')}
                  aria-label="Scroll projects right"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setExpandedAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{expandedAll ? 'Show Horizontal' : 'View All'}</span>
            </button>
          </div>
        </div>

        {/* DEFAULT: Horizontal Scrollable Project Cards */}
        {!expandedAll ? (
          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {PROJECTS.map((project, idx) => {
              const indexLabel = String(idx + 1).padStart(2, '0');
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: idx * 0.06, duration: 0.45 }}
                  className={`glass-panel group flex w-[86vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:border-cyan-400/60 hover:shadow-[0_0_36px_rgba(34,211,238,0.22)] sm:w-[365px] lg:w-[400px] ${
                    project.isPlaceholder ? 'border-dashed border-amber-400/30' : ''
                  }`}
                >
                  {/* Visual Preview Header */}
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="relative h-[248px] w-full cursor-pointer overflow-hidden border-b border-white/10"
                  >
                    <ProjectVisualCard project={project} compact />

                    {/* Hover Pop-up Button to Switch to Vertical View */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedAll(true);
                      }}
                      className="glass-pill absolute bottom-3 right-3 inline-flex translate-y-2 items-center gap-1.5 rounded-full border border-cyan-400/50 px-3 py-1.5 font-mono text-[11px] font-semibold text-cyan-200 opacity-0 shadow-[0_0_20px_rgba(34,211,238,0.35)] transition duration-200 hover:bg-cyan-400/20 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                      <span>Vertical View</span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300/90">
                        {project.badge} &middot; {indexLabel}
                      </p>
                      <h3 className="mt-0.5 font-display text-xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-cyan-300">
                        {project.subtitle}
                      </p>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                        {project.description}
                      </p>

                      {/* Tech Pills */}
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                              project.isPlaceholder
                                ? 'border border-dashed border-amber-400/40 bg-amber-400/10 text-amber-200'
                                : 'border border-white/10 bg-white/[0.04] text-slate-300'
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Primary Action: Shiny Live Demo for IntelliHire, View Project Details for others */}
                    <div className="mt-3.5 flex flex-col gap-2 border-t border-white/10 pt-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.45)] transition hover:scale-[1.02] hover:shadow-[0_0_42px_rgba(34,211,238,0.7)]"
                        >
                          <motion.span
                            aria-hidden="true"
                            animate={{ x: ['-130%', '230%'] }}
                            transition={{
                              repeat: Infinity,
                              repeatDelay: 2.2,
                              duration: 1.35,
                              ease: 'easeInOut',
                            }}
                            className="pointer-events-none absolute inset-y-0 left-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                          />
                          <Sparkles className="relative h-4 w-4" />
                          <span className="relative">Live Demo</span>
                          <ExternalLink className="relative h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="group/btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.34)] transition hover:scale-[1.02] hover:shadow-[0_0_34px_rgba(34,211,238,0.55)]"
                        >
                          <Sparkles className="h-4 w-4" />
                          <span>View Project Details</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </button>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        {project.liveUrl && (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-400/10 px-3 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                          >
                            <span>View Details</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}

                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50"
                          >
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-dashed border-amber-400/30 bg-amber-400/5 px-3 py-2 font-mono text-[10px] text-amber-200/90">
                            <GithubIcon className="h-3.5 w-3.5" />
                            <span>{project.repoStatusText ?? 'Repo link pending'}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* EXPANDED: Alternating Zig-Zag Editorial Rows */
          <div className="space-y-16 lg:space-y-24">
            {PROJECTS.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
                >
                  <div
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className={`glass-panel group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl transition hover:border-cyan-400/45 lg:col-span-6 ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    } ${project.isPlaceholder ? 'border-dashed border-amber-400/30' : ''}`}
                  >
                    <ProjectVisualCard project={project} />
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                      {project.badge} &middot; {indexLabel}
                    </p>

                    <h3 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-slate-400 sm:text-base">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {project.description}
                    </p>

                    <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] ${
                            project.isPlaceholder
                              ? 'border border-dashed border-amber-400/40 bg-amber-400/10 text-amber-200'
                              : 'border border-white/10 bg-white/[0.04] text-slate-300'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.45)] transition hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(34,211,238,0.7)]"
                        >
                          <motion.span
                            aria-hidden="true"
                            animate={{ x: ['-130%', '230%'] }}
                            transition={{
                              repeat: Infinity,
                              repeatDelay: 2.2,
                              duration: 1.35,
                              ease: 'easeInOut',
                            }}
                            className="pointer-events-none absolute inset-y-0 left-0 w-14 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                          />
                          <Sparkles className="relative h-3.5 w-3.5" />
                          <span className="relative">Live Demo</span>
                          <ExternalLink className="relative h-3.5 w-3.5" />
                        </a>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                          project.liveUrl
                            ? 'border border-cyan-400/40 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20'
                            : 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.32)] hover:scale-[1.03]'
                        }`}
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>View Project Details</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </button>

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50"
                        >
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>GitHub Repo</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-amber-400/35 bg-amber-400/5 px-4 py-2 font-mono text-[11px] text-amber-200/90">
                          <GithubIcon className="h-3.5 w-3.5" />
                          <span>{project.repoStatusText ?? 'Repo link pending'}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Detailed Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                <Sparkles className="h-3.5 w-3.5" />
                {selectedProject.badge}
              </span>

              <h3 className="mt-4 font-display text-3xl font-bold text-white">
                {selectedProject.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {selectedProject.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              {selectedProject.wakeWord && (
                <div className="mt-4 rounded-xl border border-violet-400/30 bg-violet-500/10 px-4 py-2.5 font-mono text-xs text-violet-200">
                  Wake Word Trigger: <strong className="text-white">{selectedProject.wakeWord}</strong>
                </div>
              )}

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Key Capabilities &amp; Features
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950"
                  >
                    <span>Open Live Project</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
