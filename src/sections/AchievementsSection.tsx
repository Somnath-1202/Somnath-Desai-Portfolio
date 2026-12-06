import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  FileBadge2,
  LayoutGrid,
  Medal,
  ShieldCheck,
  Trophy,
  X,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type AchievementItem,
  type CertificationItem,
} from '../data/portfolioData';

const RANK_STYLES: Record<
  AchievementItem['rankTier'],
  { border: string; badge: string; iconColor: string; glow: string; topBar: string; iconBg: string }
> = {
  gold: {
    border: 'border-amber-400/35 hover:border-amber-300/75 hover:shadow-[0_0_32px_rgba(251,191,36,0.18)]',
    badge: 'border-amber-400/45 bg-amber-400/15 text-amber-200',
    iconColor: 'text-amber-300',
    glow: 'from-amber-400/18 via-transparent to-transparent',
    topBar: 'from-amber-300 via-yellow-400 to-orange-400',
    iconBg: 'border-amber-400/35 bg-amber-400/10 text-amber-300',
  },
  silver: {
    border: 'border-cyan-400/30 hover:border-cyan-300/70 hover:shadow-[0_0_32px_rgba(34,211,238,0.16)]',
    badge: 'border-cyan-400/40 bg-cyan-400/12 text-cyan-200',
    iconColor: 'text-cyan-300',
    glow: 'from-cyan-400/15 via-transparent to-transparent',
    topBar: 'from-cyan-300 via-blue-400 to-indigo-400',
    iconBg: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300',
  },
  bronze: {
    border: 'border-violet-400/30 hover:border-violet-300/70 hover:shadow-[0_0_32px_rgba(167,139,250,0.16)]',
    badge: 'border-violet-400/40 bg-violet-400/12 text-violet-200',
    iconColor: 'text-violet-300',
    glow: 'from-violet-400/15 via-transparent to-transparent',
    topBar: 'from-violet-400 via-fuchsia-400 to-indigo-400',
    iconBg: 'border-violet-400/35 bg-violet-400/10 text-violet-300',
  },
};

export function AchievementsSection() {
  const [filter, setFilter] = useState<'All' | AchievementItem['category']>('All');
  const [selectedAward, setSelectedAward] = useState<AchievementItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [expandCerts, setExpandCerts] = useState(false);
  const certScrollRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === filter);

  const scrollCerts = (dir: 'left' | 'right') => {
    if (!certScrollRef.current) return;
    certScrollRef.current.scrollBy({
      left: dir === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Recognition Gallery"
          title="Achievements &"
          highlight="Recognitions"
          description="9+ verified recognitions across state and national-level project presentations, coding competitions, paper presentations, and technical contests."
          icon={Trophy}
        />

        {/* 20+ Technical Event Participations Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-200"
        >
          <Activity className="h-4 w-4 text-cyan-300" />
          <span>20+ Technical Event Participations</span>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {(['All', 'National', 'State', 'Contest & Event'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                filter === cat
                  ? 'border border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Trophy & Award Photo Cards Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {filtered.map((award, idx) => {
            const style = RANK_STYLES[award.rankTier];
            return (
              <motion.div
                key={award.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: idx * 0.04, duration: 0.45 }}
                onClick={() => setSelectedAward(award)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedAward(award);
                  }
                }}
                className={`glass-panel group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl p-5 transition duration-300 hover:-translate-y-1.5 ${style.border}`}
              >
                {/* Metallic Rank Top Accent Strip */}
                <div
                  className={`absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r ${style.topBar} opacity-80 transition group-hover:opacity-100`}
                />
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${style.glow} opacity-55 transition group-hover:opacity-100`}
                />

                <div>
                  <div className="relative flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold ${style.badge}`}
                      >
                        {award.rankTier === 'gold' ? (
                          <Crown className="h-3 w-3" />
                        ) : (
                          <Medal className="h-3 w-3" />
                        )}
                        <span>{award.rank}</span>
                      </span>
                      <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {award.level} &bull; {award.year}
                      </p>
                    </div>

                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border transition group-hover:scale-110 ${style.iconBg}`}
                    >
                      {award.rankTier === 'gold' ? (
                        <Trophy className="h-5 w-5" />
                      ) : (
                        <Medal className="h-5 w-5" />
                      )}
                    </div>
                  </div>

                  <div className="relative mt-3.5">
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-100">
                      {award.competition}
                    </h3>
                    <p className={`mt-0.5 text-xs font-semibold ${style.iconColor}`}>
                      {award.title}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                      {award.description}
                    </p>
                  </div>
                </div>

                <div className="relative mt-4 flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    Verified
                  </span>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-semibold text-cyan-300 transition group-hover:bg-cyan-400/20">
                    View Photo &rarr;
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications Showcase (Uploaded Certificates) */}
        <div id="certifications" className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-cyan-300">
                <FileBadge2 className="h-3.5 w-3.5" />
                <span>Verified Credentials</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                Certifications &amp; <span className="text-gradient">Credentials</span>
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {!expandCerts && (
                <div className="hidden items-center gap-1.5 sm:flex">
                  <button
                    type="button"
                    onClick={() => scrollCerts('left')}
                    aria-label="Scroll certificates left"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCerts('right')}
                    aria-label="Scroll certificates right"
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setExpandCerts((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                <span>{expandCerts ? 'Show Horizontal' : 'View All'}</span>
              </button>
            </div>
          </div>

          <div
            ref={certScrollRef}
            className={
              expandCerts
                ? 'mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'
                : 'mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4'
            }
          >
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: idx * 0.04, duration: 0.4 }}
                onClick={() => setSelectedCert(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCert(cert);
                  }
                }}
                className={`glass-panel group cursor-pointer overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-cyan-400/45 ${
                  expandCerts ? '' : 'w-[270px] shrink-0 snap-start sm:w-[300px]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#060b1b]">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#050814]/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                    {cert.category}
                  </span>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-display text-sm font-bold text-white group-hover:text-cyan-200">
                      {cert.title}
                    </h4>
                    <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                  </div>
                  <p className="mt-1 text-xs text-blue-300">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Award Photo Modal */}
      <AnimatePresence>
        {selectedAward && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedAward(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                aria-label="Close award modal"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3 py-1 font-mono text-xs font-semibold text-amber-200">
                <Trophy className="h-3.5 w-3.5" />
                {selectedAward.rank} &bull; {selectedAward.year}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {selectedAward.competition}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                {selectedAward.title} ({selectedAward.level})
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {selectedAward.description}
              </p>

              {selectedAward.awardPhotoUrl && (
                <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#060b1b]">
                  <img
                    src={selectedAward.awardPhotoUrl}
                    alt={`${selectedAward.competition} Award`}
                    className="mx-auto max-h-80 w-full object-contain"
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-2xl rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                {selectedCert.category}
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">
                {selectedCert.title}
              </h3>
              <p className="mt-1 text-sm text-blue-300">
                {selectedCert.issuer} &bull; {selectedCert.dateOrDuration}
              </p>

              <div className="mt-5 overflow-hidden rounded-2xl border border-white/10 bg-[#060b1b]">
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="mx-auto max-h-[65vh] w-full object-contain"
                />
              </div>

              {selectedCert.credentialUrl && (
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-xs font-semibold text-slate-950"
                >
                  <span>Open Published Link</span>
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
