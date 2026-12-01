import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  FileText,
  Mail,
  Moon,
  Search,
  Sliders,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { usePortfolio } from '../../contexts/PortfolioContext';
import { AICore3D } from './AICore3D';
import { PWAInstallButton } from '../shared/PWAInstallButton';

export const HeroSection: React.FC = () => {
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    ambientEnabled,
    toggleAmbient,
    sfxVolume,
    setSfxVolume,
    ambientVolume,
    setAmbientVolume,
    navigateToSection,
    setCommandPaletteOpen,
    setTerminalOpen,
    setResumeOpen,
    setSecretNexusOpen,
    showToast,
    playSound,
    reducedMotion,
  } = usePortfolio();

  const [roleIdx, setRoleIdx] = useState(0);
  const [coreClicks, setCoreClicks] = useState(0);
  const [audioControlsOpen, setAudioControlsOpen] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  const handleCoreClick = () => {
    playSound('open');
    const next = coreClicks + 1;
    setCoreClicks(next);
    if (next >= 5) {
      setCoreClicks(0);
      setSecretNexusOpen(true);
      showToast('Hidden NEXUS Core Archive unlocked');
    }
  };

  return (
    <section
      id="home"
      aria-label="Hero — Digital Identity"
      className="relative overflow-hidden border-b border-slate-200/80 cyber-grid-bg dark:border-[#91A7C5]/12"
    >
      {/* Dynamic subtle blue ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 h-[540px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(0,140,255,0.16)_0%,rgba(0,200,255,0.05)_48%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(0,140,255,0.22)_0%,rgba(0,200,255,0.08)_45%,transparent_72%)]"
      />

      <div className="mx-auto max-w-[1380px] px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        {/* Split-screen hero with balanced columns */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy & working CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              <span className="font-orbitron tracking-[0.18em]">
                {PROFILE.brandName}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-600 dark:text-[#91A7C5]">
                {PROFILE.education.level} B.E. AI &amp; ML · {PROFILE.location}
              </span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl xl:text-[3.75rem] xl:leading-[1.06] dark:text-[#F0F8FF]">
              {PROFILE.heroHeadlineTop}
              <br />
              <span className="bg-gradient-to-r from-[#0072D6] via-[#0099CC] to-[#00B8E6] bg-clip-text text-transparent dark:from-[#008CFF] dark:via-[#00C8FF] dark:to-[#00F0FF]">
                {PROFILE.heroHeadlineBottom}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg dark:text-[#91A7C5]">
              {PROFILE.heroSubtitle}
            </p>

            {/* Animated Role Cycler */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="font-mono-code text-xs text-slate-500 dark:text-[#6F89AB]">
                Focus:
              </span>
              <span
                key={roleIdx}
                className="font-display font-semibold text-slate-900 dark:text-[#00F0FF]"
              >
                {PROFILE.roles[roleIdx]}
              </span>
            </div>

            {/* Working CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigateToSection('about')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0072D6] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0072D6]/20 transition-all hover:-translate-y-0.5 hover:bg-[#005EB3] dark:bg-[#008CFF] dark:shadow-[#008CFF]/25 dark:hover:bg-[#0074D6] whitespace-nowrap shrink-0"
              >
                <span>Explore My Universe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateToSection('projects')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-all hover:-translate-y-0.5 hover:border-[#0072D6] hover:text-[#0072D6] dark:border-[#00C8FF]/35 dark:bg-[#071426] dark:text-[#F0F8FF] dark:hover:border-[#00F0FF] dark:hover:text-[#00F0FF] whitespace-nowrap shrink-0"
              >
                <span>View My Projects</span>
              </button>

              <button
                type="button"
                onClick={() => navigateToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200/70 hover:text-slate-950 dark:text-[#91A7C5] dark:hover:bg-white/5 dark:hover:text-[#F0F8FF] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get In Touch</span>
              </button>
            </div>

            {/* Subtle real code fragment strip */}
            <div className="pt-2 font-mono-code text-xs text-slate-500 dark:text-[#6F89AB]">
              <span>Python</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>JavaScript</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Node.js</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Generative AI</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Expected 2030</span>
            </div>
          </div>

          {/* Right column: Interactive 3D AI Core */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-white via-[#EBF4FF] to-[#E1EFFE] shadow-lg dark:border-[#00C8FF]/22 dark:from-[#071426] dark:via-[#050E1E] dark:to-[#030712]">
              <AICore3D onCoreClick={handleCoreClick} clickCount={coreClicks} />
            </div>
          </div>
        </div>

        {/* Full-width Command & Experience Toolbar below hero split */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white/90 p-3.5 shadow-sm dark:border-[#91A7C5]/18 dark:bg-[#071426]/90">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  playSound('open');
                  setCommandPaletteOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#F0F8FF] dark:hover:border-[#00C8FF] whitespace-nowrap shrink-0"
              >
                <Search className="h-3.5 w-3.5 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
                <span>Command Palette (Ctrl+K)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('open');
                  setTerminalOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#F0F8FF] dark:hover:border-[#00C8FF] whitespace-nowrap shrink-0"
              >
                <Terminal className="h-3.5 w-3.5 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
                <span>Developer Terminal</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('open');
                  setResumeOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#F0F8FF] dark:hover:border-[#00C8FF] whitespace-nowrap shrink-0"
              >
                <FileText className="h-3.5 w-3.5 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
                <span>Digital Resume</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'Futuristic Light Blue' : 'Deep Space Neon Blue'} theme`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#F0F8FF] dark:hover:border-[#00C8FF] whitespace-nowrap shrink-0"
              >
                {theme === 'dark' ? (
                  <Sun className="h-3.5 w-3.5 text-[#00C8FF]" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5 text-[#0072D6]" aria-hidden="true" />
                )}
                <span>
                  {theme === 'dark' ? 'Light Blue Theme' : 'Deep Space Theme'}
                </span>
              </button>

              <div className="relative flex items-center gap-1">
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={soundEnabled ? 'Mute interactive audio' : 'Enable interactive audio'}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#F0F8FF] dark:hover:border-[#00C8FF] whitespace-nowrap shrink-0"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5 text-[#0072D6] dark:text-[#00F0FF]" aria-hidden="true" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5 text-slate-500 dark:text-[#91A7C5]" aria-hidden="true" />
                  )}
                  <span>{soundEnabled ? 'Audio On' : 'Audio Muted'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAudioControlsOpen((prev) => !prev)}
                  aria-label="Configure audio volume and ambient synth"
                  aria-expanded={audioControlsOpen}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#91A7C5] dark:hover:border-[#00C8FF]"
                >
                  <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <PWAInstallButton compact />
            </div>
          </div>

          {/* Expandable Independent Audio Controls */}
          {audioControlsOpen && (
            <div className="mt-3 grid grid-cols-1 gap-4 border-t border-slate-200 pt-3.5 sm:grid-cols-3 dark:border-[#91A7C5]/15">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="sfx-volume-range" className="font-medium text-slate-700 dark:text-[#F0F8FF]">
                    Interaction SFX Volume
                  </label>
                  <span className="font-mono-code text-slate-500 dark:text-[#91A7C5]">
                    {Math.round(sfxVolume * 100)}%
                  </span>
                </div>
                <input
                  id="sfx-volume-range"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={sfxVolume}
                  onChange={(e) => setSfxVolume(parseFloat(e.target.value))}
                  className="w-full accent-[#008CFF]"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="ambient-volume-range" className="font-medium text-slate-700 dark:text-[#F0F8FF]">
                    Ambient Synth Volume
                  </label>
                  <span className="font-mono-code text-slate-500 dark:text-[#91A7C5]">
                    {Math.round(ambientVolume * 100)}%
                  </span>
                </div>
                <input
                  id="ambient-volume-range"
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={ambientVolume}
                  onChange={(e) => setAmbientVolume(parseFloat(e.target.value))}
                  className="w-full accent-[#008CFF]"
                />
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3">
                <span className="text-xs text-slate-600 dark:text-[#91A7C5]">
                  Optional Background Synth
                </span>
                <button
                  type="button"
                  onClick={toggleAmbient}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    ambientEnabled
                      ? 'bg-[#0072D6] text-white dark:bg-[#008CFF]'
                      : 'border border-slate-300 bg-white text-slate-700 dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#91A7C5]'
                  }`}
                >
                  {ambientEnabled ? 'Ambient Playing' : 'Enable Ambient'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
