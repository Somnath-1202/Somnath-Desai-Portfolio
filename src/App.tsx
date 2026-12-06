import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { IntroExperience } from './components/IntroExperience';
import { Navbar } from './components/Navbar';
import { ParticleBackground } from './components/ParticleBackground';
import { AboutSection } from './sections/AboutSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ContactSection } from './sections/ContactSection';
import { ExperienceEducationSection } from './sections/ExperienceEducationSection';
import { GallerySection } from './sections/GallerySection';
import { HeroSection } from './sections/HeroSection';
import { LeadershipSection } from './sections/LeadershipSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ResumeSection } from './sections/ResumeSection';
import { SkillsSection } from './sections/SkillsSection';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);

  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#050814] text-slate-100">
        <CustomCursor />
        <ParticleBackground />

        {showIntro && <IntroExperience onComplete={handleIntroComplete} />}

        <Navbar />

        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <AchievementsSection />
          <LeadershipSection />
          <ExperienceEducationSection />
          <GallerySection />
          <ResumeSection />
          <ContactSection />
        </main>

        <Footer onReplayIntro={handleReplayIntro} />

        {/* Floating Back-to-Top Button */}
        {showFloatingTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="glass-pill fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full text-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.28)] transition hover:scale-110 hover:border-cyan-400/60"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
