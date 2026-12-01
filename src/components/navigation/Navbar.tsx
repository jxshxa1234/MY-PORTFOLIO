import React, { useEffect, useState } from 'react';
import {
  Compass,
  Menu,
  Moon,
  Search,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { useActiveSection } from '../../hooks/useActiveSection';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const Navbar: React.FC = () => {
  const { activeSection, scrollProgress } = useActiveSection();
  const {
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    setCommandPaletteOpen,
    setTerminalOpen,
    navigateToSection,
    playSound,
  } = usePortfolio();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    navigateToSection(sectionId);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-200/80 bg-[#F2F8FF]/92 backdrop-blur-md transition-colors dark:border-[#91A7C5]/15 dark:bg-[#030712]/90">
        {/* Scroll Progress Indicator */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-transparent overflow-hidden"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#0072D6] via-[#00C8FF] to-[#00F0FF] transition-transform duration-75"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-orbitron text-sm font-bold tracking-[0.14em] text-slate-950 transition-colors hover:text-[#0072D6] dark:text-[#F0F8FF] dark:hover:text-[#00F0FF] whitespace-nowrap shrink-0"
          >
            {PROFILE.brandName}
          </a>

          {/* Zone 2: Desktop Single-Line Navigation */}
          <nav
            aria-label="Primary portfolio sections"
            className="hidden xl:flex items-center gap-5"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0072D6] dark:text-[#00F0FF]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#0072D6] dark:bg-[#00F0FF] transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Compact Command Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playSound('open');
                setCommandPaletteOpen(true);
              }}
              aria-label="Open command palette and search (Ctrl+K)"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#0072D6] hover:text-[#0072D6] dark:border-[#00C8FF]/25 dark:bg-[#071426] dark:text-[#F0F8FF] dark:hover:border-[#00F0FF] whitespace-nowrap shrink-0"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline font-mono-code text-[10px] text-slate-500 dark:text-[#91A7C5]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => {
                playSound('click');
                setMobileMenuOpen((prev) => !prev);
              }}
              className="inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:bg-[#071426] dark:text-[#F0F8FF]"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation drawer"
          className="fixed inset-0 z-[70] xl:hidden bg-slate-950/65"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="ml-auto flex h-full w-full max-w-xs flex-col justify-between border-l border-slate-200 bg-[#F2F8FF] p-6 text-slate-900 shadow-2xl dark:border-[#00C8FF]/25 dark:bg-[#071426] dark:text-[#F0F8FF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-[#91A7C5]/20">
                <span className="font-orbitron text-xs font-bold tracking-[0.16em]">
                  NAVIGATION
                </span>
                <button
                  type="button"
                  aria-label="Close drawer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-200 dark:text-[#91A7C5] dark:hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col gap-1" aria-label="Drawer sections">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#0072D6]/12 text-[#0072D6] dark:bg-[#008CFF]/20 dark:text-[#00F0FF]'
                          : 'text-slate-700 hover:bg-slate-200/70 dark:text-[#91A7C5] dark:hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="font-mono-code text-[11px]">Active</span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 border-t border-slate-200 pt-4 dark:border-[#91A7C5]/20">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF]"
                >
                  {theme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                  <span>{theme === 'dark' ? 'Light Blue' : 'Deep Space'}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-800 dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF]"
                >
                  {soundEnabled ? (
                    <Volume2 className="h-3.5 w-3.5" />
                  ) : (
                    <VolumeX className="h-3.5 w-3.5" />
                  )}
                  <span>{soundEnabled ? 'Sound On' : 'Muted'}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTerminalOpen(true);
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0072D6] px-4 py-2.5 text-xs font-semibold text-white dark:bg-[#008CFF]"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Developer Terminal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Quick-Navigation Button on smaller screens */}
      <button
        type="button"
        onClick={() => {
          playSound('click');
          setMobileMenuOpen(true);
        }}
        aria-label="Open quick navigation menu"
        className="fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-[#00C8FF]/40 bg-[#071426] text-[#00F0FF] shadow-lg transition-transform hover:scale-105 xl:hidden"
      >
        <Compass className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  );
};
