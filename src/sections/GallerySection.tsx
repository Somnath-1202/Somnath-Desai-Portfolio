import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2,
  X,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { GALLERY_ITEMS, type GalleryItem } from '../data/portfolioData';

const GALLERY_CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Awards & Stage',
  'Hackathon',
  'Events & Bootcamps',
  'Inspiration',
];

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [expanded, setExpanded] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const filtered =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filtered.length]);

  const scrollRow = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = dir === 'left' ? -360 : 360;
    scrollRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Visual Moments"
            title="Inspirational &"
            highlight="Moments Gallery"
            icon={Camera}
          />

          <div className="mb-12 flex items-center gap-2.5">
            {!expanded && (
              <div className="hidden items-center gap-1.5 sm:flex">
                <button
                  type="button"
                  onClick={() => scrollRow('left')}
                  aria-label="Scroll gallery left"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRow('right')}
                  aria-label="Scroll gallery right"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>{expanded ? 'Show Horizontal' : 'View All'}</span>
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                activeCategory === cat
                  ? 'border border-cyan-400/50 bg-cyan-400/15 text-cyan-200'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Horizontal Scrollable Strip OR Expanded Vertical Grid */}
        <div
          ref={scrollRef}
          className={
            expanded
              ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
              : 'flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4'
          }
        >
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: idx * 0.04, duration: 0.4 }}
              onClick={() => setLightboxIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              className={`glass-panel group relative cursor-pointer overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-cyan-400/45 ${
                expanded
                  ? ''
                  : 'w-[290px] shrink-0 snap-start sm:w-[340px]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#060b1b]">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-[#050814]/80 px-3 py-1 font-mono text-[10px] text-cyan-200 backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#050814]/80 text-slate-200 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 p-4">
                <h3 className="truncate font-display text-base font-bold text-white group-hover:text-cyan-200">
                  {item.title}
                </h3>
                <span className="shrink-0 font-mono text-xs text-slate-400">
                  {item.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-3xl overflow-hidden rounded-3xl p-5 sm:p-7"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#050814]/80 text-slate-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#060b1b]">
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.title}
                  className="h-full w-full object-contain"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filtered.length) % filtered.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050814]/80 text-white hover:border-cyan-400/50"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filtered.length)
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#050814]/80 text-white hover:border-cyan-400/50"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-white">
                  {currentItem.title}
                </h3>
                <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-300">
                  {currentItem.category} &bull; {currentItem.year}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
