import React from 'react';
import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onReturnHome }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F2F8FF] dark:bg-[#030712] text-slate-900 dark:text-[#F0F8FF] p-6 cyber-grid-bg">
      <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-[#00C8FF]/25 bg-white dark:bg-[#071426] p-8 text-center shadow-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#0072D6]/10 dark:bg-[#008CFF]/15 text-[#0072D6] dark:text-[#00C8FF]">
          <Compass className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="font-mono-code text-sm font-semibold text-[#0072D6] dark:text-[#00C8FF]">
          404 · Uncharted Coordinates
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold">
          This route does not exist
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-[#91A7C5] leading-relaxed">
          The page you navigated to is outside Joshua Wellington&apos;s Digital
          Universe. Return to the main interface to explore projects, skills,
          and interactive playgrounds.
        </p>
        <button
          type="button"
          onClick={onReturnHome}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0072D6] dark:bg-[#008CFF] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005EB3] dark:hover:bg-[#0074D6]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Return to Universe
        </button>
      </div>
    </div>
  );
};
