import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ExternalLink, Terminal } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';
import { usePortfolio } from '../../contexts/PortfolioContext';
import { PWAInstallButton } from '../shared/PWAInstallButton';

export const Footer: React.FC = () => {
  const { navigateToSection, setTerminalOpen, playSound, reducedMotion } =
    usePortfolio();
  const footerRef = useRef<HTMLElement | null>(null);
  const [arrived, setArrived] = useState(false);
  const currentYear = new Date().getFullYear();

  // Subtle arrival particle pulse Easter Egg when scrolling to footer
  useEffect(() => {
    const el = footerRef.current;
    if (!el || reducedMotion) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setArrived(true);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-slate-200 bg-white pt-14 pb-10 dark:border-[#91A7C5]/15 dark:bg-[#030712]"
    >
      {/* Subtle Animated Energy Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] overflow-hidden bg-slate-200 dark:bg-[#071426]"
      >
        <div className="energy-line-beam h-full w-1/3 bg-gradient-to-r from-transparent via-[#00C8FF] to-transparent" />
      </div>

      {/* Tasteful arrival particles Easter egg */}
      {arrived && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2 flex justify-around opacity-60"
        >
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className="h-1 w-1 rounded-full bg-[#00C8FF] shadow-[0_0_8px_#00F0FF]"
            />
          ))}
        </div>
      )}

      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5 space-y-3">
            <p className="font-orbitron text-base font-bold tracking-[0.16em] text-slate-950 dark:text-[#F0F8FF]">
              {PROFILE.brandName}
            </p>
            <p className="font-display text-xs tracking-[0.14em] text-[#0072D6] dark:text-[#00C8FF]">
              {PROFILE.tagline}
            </p>
            <p className="max-w-sm text-xs leading-relaxed text-slate-600 dark:text-[#91A7C5]">
              B.E. Artificial Intelligence &amp; Machine Learning student at
              E.G.S. Pillay Engineering College, Nagapattinam.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <PWAInstallButton compact />
              <button
                type="button"
                onClick={() => {
                  playSound('open');
                  setTerminalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]"
              >
                <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Terminal</span>
              </button>
            </div>
          </div>

          {/* Section Navigation */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-900 dark:text-[#F0F8FF]">
              Sections
            </p>
            <nav
              aria-label="Footer section links"
              className="mt-3 grid grid-cols-2 gap-y-2 gap-x-4 text-xs"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToSection(item.id);
                  }}
                  className="text-slate-600 transition-colors hover:text-[#0072D6] dark:text-[#91A7C5] dark:hover:text-[#00F0FF]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social & Back to Top */}
          <div className="md:col-span-3 flex flex-col justify-between gap-4">
            <div className="space-y-2 text-xs">
              <p className="font-semibold text-slate-900 dark:text-[#F0F8FF]">
                Connect
              </p>
              <a
                href={PROFILE.contact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0072D6] hover:underline dark:text-[#00F0FF]"
              >
                <span>LinkedIn Profile</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <p className="text-slate-500 dark:text-[#6F89AB]">
                GitHub: Placeholder (to be added)
              </p>
              <p className="text-slate-500 dark:text-[#6F89AB]">
                Email: Placeholder (to be configured)
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                window.scrollTo({
                  top: 0,
                  behavior: reducedMotion ? 'auto' : 'smooth',
                });
              }}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#0072D6] hover:text-[#0072D6] dark:border-[#00C8FF]/30 dark:text-[#F0F8FF] dark:hover:border-[#00F0FF]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-[#91A7C5]/15 dark:text-[#6F89AB]">
          <p>
            © {currentYear} {PROFILE.fullName}. All rights reserved.
          </p>
          <p className="font-mono-code">
            Press Ctrl+K for Command Palette · Alt+T for Terminal
          </p>
        </div>
      </div>
    </footer>
  );
};
