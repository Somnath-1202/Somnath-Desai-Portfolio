import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Building2,
  Calendar,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  ExternalLink,
  FileBadge2,
  GraduationCap,
  MapPin,
  Sparkles,
  X,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import {
  EDUCATION,
  EXPERIENCES,
  GOOGLE_MILESTONES,
  HACKATHON_EXPERIENCE,
  PORTFOLIO_CONFIG,
  RESEARCH_PAPER,
} from '../data/portfolioData';

interface ModalCredential {
  title: string;
  issuer: string;
  meta: string;
  imageUrl?: string;
  credentialUrl?: string;
}

export function ExperienceEducationSection() {
  const [modalItem, setModalItem] = useState<ModalCredential | null>(null);
  const [activeHackPhoto, setActiveHackPhoto] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHackPhoto((prev) => (prev + 1) % HACKATHON_EXPERIENCE.photos.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Experience & Industrial Training */}
        <SectionHeading
          eyebrow="Training & Experience"
          title="Experience, Hackathons &"
          highlight="Research"
          description="Industrial AI training, hands-on hackathons, published research, and Google Cloud milestones."
          icon={Cpu}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="glass-panel flex flex-col justify-between rounded-3xl p-5 transition hover:border-cyan-400/35 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-400/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-200">
                    <BadgeCheck className="h-3 w-3 text-emerald-400" />
                    {exp.type}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-cyan-300">
                    <Calendar className="h-3 w-3" />
                    {exp.duration}
                  </span>
                </div>

                <h3 className="mt-3.5 font-display text-xl font-bold text-white">
                  {exp.title}
                </h3>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                  <Building2 className="h-3.5 w-3.5" />
                  {exp.organization}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {exp.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.areas.map((area) => (
                    <span
                      key={area}
                      className="rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                {/* Balanced Training Milestone Summary */}
                <div className="mt-4 rounded-2xl border border-white/8 bg-[#060b1b]/80 p-3.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-300">
                    {exp.id === 'igap-training' ? 'Program Focus' : 'Bootcamp Impact'}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {exp.id === 'igap-training'
                      ? 'Built practical ML & Deep Learning models across a structured 12-week industrial curriculum.'
                      : 'Coordinated visiting CDAC Pune AI sessions and guided hands-on student participation at BSIET.'}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
                {exp.certificateUrl ? (
                  <button
                    type="button"
                    onClick={() =>
                      setModalItem({
                        title: exp.title,
                        issuer: exp.organization,
                        meta: exp.duration,
                        imageUrl: exp.certificateUrl,
                        credentialUrl: exp.credentialUrl,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 transition hover:text-cyan-200"
                  >
                    <FileBadge2 className="h-4 w-4" />
                    <span>Preview Certificate</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300">
                    <BadgeCheck className="h-4 w-4" />
                    <span>12 Weeks Completed</span>
                  </span>
                )}
                <span className="font-mono text-[10px] text-slate-400">
                  Verified
                </span>
              </div>
            </motion.div>
          ))}

          {/* Compact Hackathon Experience Card (3rd Column) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ delay: 0.16, duration: 0.5 }}
            className="glass-panel flex flex-col justify-between rounded-3xl p-5 transition hover:border-violet-400/40 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] text-violet-200">
                  <Code2 className="h-3 w-3" />
                  Hackathon
                </span>
                <span className="font-mono text-[11px] text-cyan-300">
                  Team Prototyping
                </span>
              </div>

              <h3 className="mt-3.5 font-display text-xl font-bold text-white">
                {HACKATHON_EXPERIENCE.title}
              </h3>
              <p className="mt-1 text-xs font-semibold text-blue-300">
                {HACKATHON_EXPERIENCE.subtitle}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {HACKATHON_EXPERIENCE.description}
              </p>

              {/* Featured Auto-Cycling Hackathon Photo + 4-Thumbnail Selector */}
              <div className="mt-4 space-y-2">
                <div
                  onClick={() =>
                    setModalItem({
                      title: `Hackathon Moment #${activeHackPhoto + 1}`,
                      issuer: 'Hackathon Experience',
                      meta: 'Gallery Photo',
                      imageUrl: HACKATHON_EXPERIENCE.photos[activeHackPhoto],
                    })
                  }
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setModalItem({
                        title: `Hackathon Moment #${activeHackPhoto + 1}`,
                        issuer: 'Hackathon Experience',
                        meta: 'Gallery Photo',
                        imageUrl: HACKATHON_EXPERIENCE.photos[activeHackPhoto],
                      });
                    }
                  }}
                  className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-violet-400/30 bg-[#060b1b]"
                >
                  <img
                    src={HACKATHON_EXPERIENCE.photos[activeHackPhoto]}
                    alt={`Hackathon moment ${activeHackPhoto + 1}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded-full border border-white/15 bg-[#050814]/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                    {activeHackPhoto + 1} / {HACKATHON_EXPERIENCE.photos.length} &bull; Zoom
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  {HACKATHON_EXPERIENCE.photos.map((photo, idx) => (
                    <button
                      key={photo}
                      type="button"
                      onClick={() => setActiveHackPhoto(idx)}
                      aria-label={`Show hackathon photo ${idx + 1}`}
                      className={`relative aspect-[16/10] overflow-hidden rounded-lg border transition ${
                        activeHackPhoto === idx
                          ? 'border-cyan-400 ring-1 ring-cyan-400/60'
                          : 'border-white/10 opacity-65 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo}
                        alt={`Hackathon thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5">
              <button
                type="button"
                onClick={() =>
                  setModalItem({
                    title: 'Hackathon Certificate',
                    issuer: 'Hackathon Experience',
                    meta: 'Verified Participation',
                    imageUrl: HACKATHON_EXPERIENCE.certificateUrl,
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 transition hover:text-violet-200"
              >
                <FileBadge2 className="h-4 w-4" />
                <span>View Certificate</span>
              </button>
              <span className="font-mono text-[10px] text-slate-400">
                Click photos to zoom
              </span>
            </div>
          </motion.div>
        </div>

        {/* Research & Publications (Editorial 2-Column Showcase) */}
        <motion.div
          id="research"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.55 }}
          className="mt-14 grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Side: Research Paper Certificate */}
          <div className="lg:col-span-6">
            <div
              onClick={() =>
                setModalItem({
                  title: 'Research Paper Certificate',
                  issuer: RESEARCH_PAPER.subtitle,
                  meta: 'Published Paper',
                  imageUrl: RESEARCH_PAPER.certificateImageUrl,
                  credentialUrl: RESEARCH_PAPER.url,
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setModalItem({
                    title: 'Research Paper Certificate',
                    issuer: RESEARCH_PAPER.subtitle,
                    meta: 'Published Paper',
                    imageUrl: RESEARCH_PAPER.certificateImageUrl,
                    credentialUrl: RESEARCH_PAPER.url,
                  });
                }
              }}
              className="glass-panel group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl transition hover:border-cyan-400/50"
            >
              <img
                src={RESEARCH_PAPER.certificateImageUrl}
                alt="Research & Publications Certificate"
                className="h-full w-full bg-[#060b1b] object-contain p-2 transition duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Right Side: All Research Info + Links */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Research Publication &middot; 01
            </p>

            <h3 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              {RESEARCH_PAPER.title}
            </h3>

            <p className="mt-1.5 text-sm font-medium text-slate-400 sm:text-base">
              {RESEARCH_PAPER.subtitle}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {RESEARCH_PAPER.description}
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {RESEARCH_PAPER.highlights.map((item) => (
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
              {RESEARCH_PAPER.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={RESEARCH_PAPER.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_26px_rgba(34,211,238,0.35)] transition hover:scale-[1.02]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Read Published Paper</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() =>
                  setModalItem({
                    title: 'Published Paper Web View',
                    issuer: RESEARCH_PAPER.subtitle,
                    meta: 'MAT Journals',
                    imageUrl: RESEARCH_PAPER.previewImageUrl,
                    credentialUrl: RESEARCH_PAPER.url,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <span>Preview Paper Page</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Google Cloud Skill Badges & Arcade Games */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.5 }}
          className="mt-10 glass-panel rounded-3xl p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/35 bg-cyan-400/10 text-cyan-300">
                <Cloud className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Google Cloud Skill Badges &amp; Arcade Games
                </h3>
                <p className="text-xs text-slate-400">
                  Completed Google Cloud skill badges, labs &amp; Google Cloud Arcade games
                </p>
              </div>
            </div>

            <a
              href={PORTFOLIO_CONFIG.googleCloudProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              <span>Google Cloud Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-6 grid items-stretch gap-5 lg:grid-cols-12">
            {/* Uploaded Google Skills Showcase Photo (Matched Height, Full Image) */}
            <div className="lg:col-span-5">
              <div
                onClick={() =>
                  setModalItem({
                    title: 'Google Cloud Skill Badges & Arcade',
                    issuer: 'Google Cloud Skills Boost',
                    meta: 'Verified Public Profile',
                    imageUrl: '/assets/gallery/Google Skills.png',
                    credentialUrl: PORTFOLIO_CONFIG.googleCloudProfileUrl,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setModalItem({
                      title: 'Google Cloud Skill Badges & Arcade',
                      issuer: 'Google Cloud Skills Boost',
                      meta: 'Verified Public Profile',
                      imageUrl: '/assets/gallery/Google Skills.png',
                      credentialUrl: PORTFOLIO_CONFIG.googleCloudProfileUrl,
                    });
                  }
                }}
                className="group relative flex h-full min-h-[148px] cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/30 bg-[#060b1b] p-2 transition hover:border-cyan-400/70"
              >
                <img
                  src="/assets/gallery/Google Skills.png"
                  alt="Google Cloud Skill Badges & Arcade Games"
                  className="max-h-[140px] w-full rounded-xl object-contain transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 rounded-full border border-white/15 bg-[#050814]/85 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                  Zoom
                </span>
              </div>
            </div>

            {/* Skill Badge & Arcade Game Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {GOOGLE_MILESTONES.map((badge) => (
                <a
                  key={badge.id}
                  href={badge.credentialUrl || PORTFOLIO_CONFIG.googleCloudProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block rounded-2xl border border-cyan-400/25 bg-[#060b1b] p-5 transition hover:-translate-y-0.5 hover:border-cyan-400/60 hover:shadow-[0_0_24px_rgba(34,211,238,0.16)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                      {badge.type}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-cyan-300 transition group-hover:translate-x-0.5" />
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-white group-hover:text-cyan-200">
                    {badge.title}
                  </h4>
                  <p className="mt-1 text-xs text-blue-300">{badge.program}</p>
                  <p className="mt-2 font-mono text-[11px] text-slate-400">
                    {badge.dateOrTier}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Academic Progression */}
        <div id="education" className="mt-20">
          <SectionHeading
            eyebrow="Academic Track"
            title="Education &"
            highlight="Milestones"
            description="Strong academic consistency from Diploma in Computer Engineering to B.Tech in Computer Science and Business Systems."
            icon={GraduationCap}
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ delay: idx * 0.08, duration: 0.5 }}
                className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200">
                      {edu.status}
                    </span>
                    {edu.aggregate && (
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-400/15 px-3 py-1 font-mono text-xs font-semibold text-emerald-200">
                        Aggregate: {edu.aggregate}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-blue-300">
                    {edu.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                    {edu.location}
                  </p>

                  {edu.highlight && (
                    <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-400/10 px-3.5 py-2.5 text-xs font-medium text-amber-200">
                      <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
                      <span>{edu.highlight}</span>
                    </div>
                  )}

                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {edu.details.map((d) => (
                      <li key={d} className="leading-relaxed">
                        &bull; {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Credential / Photo Preview Modal */}
      <AnimatePresence>
        {modalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setModalItem(null)}
                aria-label="Close preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="font-display text-2xl font-bold text-white">
                {modalItem.title}
              </h3>
              <p className="mt-1 text-sm text-blue-300">
                {modalItem.issuer} &bull; {modalItem.meta}
              </p>

              {modalItem.imageUrl ? (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#060b1b]">
                  <img
                    src={modalItem.imageUrl}
                    alt={modalItem.title}
                    className="mx-auto max-h-[65vh] w-full object-contain"
                  />
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#060b1b] p-6 text-center">
                  <Award className="mx-auto h-9 w-9 text-cyan-300/75" />
                </div>
              )}

              {modalItem.credentialUrl && (
                <a
                  href={modalItem.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950"
                >
                  <span>Open Link</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
