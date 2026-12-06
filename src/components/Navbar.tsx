import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'experience', label: 'Experience' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showNavAvatar, setShowNavAvatar] = useState(false);
  const [isLight, setIsLight] = useState(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('light');
  });

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    if (nextLight) {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
      try {
        localStorage.setItem('sud_theme', 'light');
      } catch {
        // Ignore storage errors
      }
    } else {
      document.documentElement.classList.remove('light');
      document.documentElement.classList.add('dark');
      try {
        localStorage.setItem('sud_theme', 'dark');
      } catch {
        // Ignore storage errors
      }
    }
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const heroCard = document.getElementById('hero-profile-card');
    if (!heroCard) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show mini profile image in navbar once the hero profile photo scrolls out of view
        setShowNavAvatar(!entry.isIntersecting && window.scrollY > 120);
      },
      { threshold: 0.1 }
    );

    observer.observe(heroCard);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', ...NAV_LINKS.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed left-0 right-0 top-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
      />

      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
              scrolled
                ? 'glass-pill shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
                : 'border border-white/5 bg-[#050814]/40 backdrop-blur-md'
            }`}
          >
            {/* Brand Logo / Scroll-Triggered Profile Avatar */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="group flex items-center gap-2.5"
            >
              <div className="relative h-9 w-9 shrink-0">
                <AnimatePresence mode="wait">
                  {showNavAvatar ? (
                    <motion.div
                      key="nav-avatar"
                      initial={{ opacity: 0, scale: 0.65, rotate: -10 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={{ opacity: 0, scale: 0.65, rotate: 10 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-cyan-400/70 bg-gradient-to-br from-cyan-500/20 via-blue-600/25 to-violet-600/25 shadow-[0_0_16px_rgba(34,211,238,0.4)]"
                    >
                      {PORTFOLIO_CONFIG.profileImageUrl ? (
                        <img
                          src={PORTFOLIO_CONFIG.profileImageUrl}
                          alt={PORTFOLIO_CONFIG.fullName}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center font-display text-xs font-bold text-cyan-200">
                          {PORTFOLIO_CONFIG.initials}
                        </div>
                      )}
                      <span
                        title="Somnath Desai"
                        className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-[#050814] bg-emerald-400"
                      />
                    </motion.div>
                  ) : (
                    <motion.span
                      key="nav-monogram"
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.75 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-400/10 font-display text-sm font-bold tracking-wider text-cyan-300 transition group-hover:border-cyan-300 group-hover:shadow-[0_0_16px_rgba(34,211,238,0.35)]"
                    >
                      {PORTFOLIO_CONFIG.initials}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <div className="hidden sm:block">
                <p className="font-display text-sm font-semibold tracking-wide text-white">
                  Somnath Desai
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  CSBS • GDG Tech Lead
                </p>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`relative rounded-xl px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/30 bg-cyan-400/10"
                      />
                    )}
                    {link.label}
                  </a>
                );
              })}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2.5">
              <motion.button
                type="button"
                onClick={toggleTheme}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                className={`group relative inline-flex items-center gap-1.5 overflow-hidden rounded-full border px-3.5 py-1.5 text-xs font-semibold transition duration-300 ${
                  isLight
                    ? 'border-indigo-500/35 bg-indigo-500/10 text-indigo-700 shadow-[0_0_18px_rgba(99,102,241,0.22)] hover:border-indigo-500/60 hover:bg-indigo-500/20'
                    : 'border-amber-300/50 bg-gradient-to-r from-amber-400/15 via-orange-400/10 to-cyan-400/15 text-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.28)] hover:border-amber-300 hover:shadow-[0_0_28px_rgba(251,191,36,0.45)]'
                }`}
              >
                <motion.span
                  animate={{ rotate: isLight ? [0, -10, 0] : [0, 360] }}
                  transition={
                    isLight
                      ? { duration: 3, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 10, repeat: Infinity, ease: 'linear' }
                  }
                  className="inline-flex"
                >
                  {isLight ? (
                    <Moon className="h-3.5 w-3.5 text-indigo-600" />
                  ) : (
                    <Sun className="h-3.5 w-3.5 text-amber-300 drop-shadow-[0_0_6px_rgba(251,191,36,0.9)]" />
                  )}
                </motion.span>
                <span>{isLight ? 'Dark' : 'Light'}</span>
              </motion.button>

              <a
                href={PORTFOLIO_CONFIG.resumePdfUrl}
                download={PORTFOLIO_CONFIG.resumeFileName}
                className="hidden items-center gap-2 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-cyan-500/15 to-blue-600/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:from-cyan-500/25 hover:to-blue-600/25 sm:inline-flex"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileOpen}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-cyan-400/40 lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          {/* Mobile Drawer */}
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="glass-panel mt-2 rounded-2xl p-4 lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                      activeId === link.id
                        ? 'bg-cyan-400/15 text-cyan-300'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={PORTFOLIO_CONFIG.resumePdfUrl}
                  download={PORTFOLIO_CONFIG.resumeFileName}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              </div>
            </motion.div>
          )}
        </div>
      </header>
    </>
  );
}

