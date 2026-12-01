import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../../hooks/usePWAInstall';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const PWAInstallButton: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { showToast, playSound } = usePortfolio();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  const handleClick = async () => {
    playSound('click');
    if (isInstallable) {
      const ok = await install();
      if (ok) showToast('App installed to your device.');
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-lg border border-sky-500/30 bg-sky-500/10 font-medium text-sky-700 transition-colors hover:bg-sky-500/20 dark:border-[#00C8FF]/30 dark:bg-[#008CFF]/12 dark:text-[#00F0FF] dark:hover:bg-[#008CFF]/22 whitespace-nowrap shrink-0 ${
          compact ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
        }`}
      >
        {isIOS ? (
          <Smartphone className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Download className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{isInstallable ? 'Install App' : 'Install PWA'}</span>
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-slate-950/70 p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3
                  id="pwa-guide-title"
                  className="font-display text-lg font-semibold"
                >
                  Install Joshua Wellington&apos;s Portfolio
                </h3>
                <p className="mt-1 text-xs text-slate-500 dark:text-[#91A7C5]">
                  Progressive Web App with offline caching
                </p>
              </div>
              <button
                type="button"
                aria-label="Close install instructions"
                onClick={() => setShowGuide(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-[#91A7C5] dark:hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-700 dark:text-[#91A7C5]">
              {isIOS ? (
                <>
                  <p>
                    1. Tap the <strong>Share</strong> icon in Safari&apos;s
                    toolbar.
                  </p>
                  <p>
                    2. Scroll down and select{' '}
                    <strong>Add to Home Screen</strong>.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    1. Open your browser&apos;s address bar install icon or menu
                    (Chrome, Edge, Brave, or Android browser).
                  </p>
                  <p>
                    2. Choose <strong>Install App</strong> or{' '}
                    <strong>Add to Home Screen</strong> to launch in standalone
                    mode.
                  </p>
                </>
              )}
              <p className="text-xs text-slate-500 dark:text-[#6F89AB]">
                Service worker precaching is configured so static assets remain
                available offline after your first visit.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 w-full rounded-lg bg-[#0072D6] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF] dark:hover:bg-[#0074D6]"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-4 z-[80] flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-950/95 px-3.5 py-2 text-xs font-medium text-amber-100 shadow-lg"
    >
      <WifiOff className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
      <span>Offline Mode — Serving cached portfolio assets</span>
    </div>
  );
};
