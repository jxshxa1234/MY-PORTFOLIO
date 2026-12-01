import React, { useEffect, useState } from 'react';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { PortfolioProvider, usePortfolio } from './contexts/PortfolioContext';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { AboutSection } from './components/about/AboutSection';
import { EducationSection } from './components/education/EducationSection';
import { SkillConstellation } from './components/skills/SkillConstellation';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { PlaygroundSection } from './components/playground/PlaygroundSection';
import { CertificationsSection } from './components/certifications/CertificationsSection';
import { AchievementsSection } from './components/achievements/AchievementsSection';
import { VisionSection } from './components/vision/VisionSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/footer/Footer';
import { CommandPalette } from './components/shared/CommandPalette';
import { DeveloperTerminal } from './components/terminal/DeveloperTerminal';
import { ProjectCaseStudyModal } from './components/projects/ProjectCaseStudyModal';
import { DigitalResumeModal } from './components/resume/DigitalResumeModal';
import { SecretNexusModal } from './components/shared/SecretNexusModal';
import { CustomCursor } from './components/shared/CustomCursor';
import { OfflineIndicator } from './components/shared/PWAInstallButton';
import { NotFoundPage } from './components/shared/NotFoundPage';

const INTRO_SEEN_KEY = 'jw-intro-seen-session';

const PortfolioShell: React.FC = () => {
  const { toastMessage, reducedMotion } = usePortfolio();
  const [isNotFound, setIsNotFound] = useState(() => {
    if (typeof window === 'undefined') return false;
    const p = window.location.pathname;
    return p !== '/' && p !== '/index.html';
  });

  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (reducedMotion && showIntro) {
      setShowIntro(false);
    }
  }, [reducedMotion, showIntro]);

  const handleIntroComplete = () => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  if (isNotFound) {
    return (
      <NotFoundPage
        onReturnHome={() => {
          window.history.pushState({}, '', '/');
          setIsNotFound(false);
        }}
      />
    );
  }

  return (
    <div
      data-testid="portfolio-universe-root"
      className="min-h-screen bg-[#F2F8FF] text-[#07192F] transition-colors duration-200 dark:bg-[#030712] dark:text-[#F0F8FF]"
    >
      {/* Skip to Main Content Link for Keyboard & Screen Reader Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#008CFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {showIntro && <CinematicIntro onComplete={handleIntroComplete} />}

      <CustomCursor />
      <Navbar />

      <main id="main-content" className="pt-14">
        <HeroSection />
        <AboutSection />
        <EducationSection />
        <SkillConstellation />
        <ProjectsSection />
        <PlaygroundSection />
        <CertificationsSection />
        <AchievementsSection />
        <VisionSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Overlays & Modals */}
      <CommandPalette />
      <DeveloperTerminal />
      <ProjectCaseStudyModal />
      <DigitalResumeModal />
      <SecretNexusModal />
      <OfflineIndicator />

      {/* Subtle Live Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-xl border border-[#00C8FF]/40 bg-[#071426] px-4 py-2.5 text-xs font-medium text-[#F0F8FF] shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioProvider>
        <PortfolioShell />
      </PortfolioProvider>
    </ErrorBoundary>
  );
}
