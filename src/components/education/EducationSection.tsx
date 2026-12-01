import React, { useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const EducationSection: React.FC = () => {
  const { playSound } = usePortfolio();
  const [expandedStageId, setExpandedStageId] = useState<string>(
    PROFILE.education.stages[0].id,
  );

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-b border-slate-200/80 bg-[#E8F2FE]/45 py-20 lg:py-28 dark:border-[#91A7C5]/12 dark:bg-[#050C1A]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              02. Academic Trajectory
            </p>
            <h2
              id="education-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              Education &amp; Academic Progression
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
            Represented honestly as an ongoing undergraduate journey in
            Artificial Intelligence and Machine Learning—focused on building
            depth year by year.
          </p>
        </div>

        {/* Primary Degree Card */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0072D6]/12 text-[#0072D6] dark:bg-[#008CFF]/18 dark:text-[#00F0FF]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 sm:text-2xl dark:text-[#F0F8FF]">
                  {PROFILE.education.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-slate-700 dark:text-[#91A7C5]">
                  {PROFILE.education.college}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-code text-xs text-slate-600 dark:text-[#91A7C5]">
              <span className="inline-flex items-center gap-1.5 text-[#0072D6] dark:text-[#00F0FF]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.education.level} · Expected Graduation:{' '}
                {PROFILE.education.expectedGraduation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {PROFILE.education.location}
              </span>
            </div>
          </div>

          {/* Animated Progression Track */}
          <div className="mt-8">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#6F89AB]">
              <span>Degree Timeline (2026 – 2030)</span>
              <span className="font-mono-code text-[#0072D6] dark:text-[#00C8FF]">
                Current Stage: First Year
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-[#030712]">
              <div
                className="h-full w-1/4 rounded-full bg-gradient-to-r from-[#0072D6] via-[#00C8FF] to-[#00F0FF]"
                aria-label="First year of four-year degree program"
              />
            </div>
          </div>
        </div>

        {/* Interactive Academic Timeline Nodes */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PROFILE.education.stages.map((stage, idx) => {
            const isExpanded = expandedStageId === stage.id;
            const isCurrent = idx === 0;
            return (
              <article
                key={stage.id}
                className={`rounded-2xl border p-6 transition-all ${
                  isExpanded
                    ? 'border-[#0072D6]/50 bg-white shadow-md dark:border-[#00C8FF]/45 dark:bg-[#0B1D36]'
                    : 'border-slate-200 bg-white/85 hover:border-slate-300 dark:border-[#91A7C5]/18 dark:bg-[#071426] dark:hover:border-[#00C8FF]/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono-code font-medium text-[#0072D6] dark:text-[#00C8FF]">
                    {stage.phase}
                  </span>
                  <span
                    className={`font-medium ${
                      isCurrent
                        ? 'text-[#0072D6] dark:text-[#00F0FF]'
                        : 'text-slate-500 dark:text-[#6F89AB]'
                    }`}
                  >
                    {stage.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold text-slate-950 dark:text-[#F0F8FF]">
                  {stage.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                  {stage.summary}
                </p>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => {
                    playSound('click');
                    setExpandedStageId(isExpanded ? '' : stage.id);
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0072D6] hover:underline dark:text-[#00C8FF]"
                >
                  <span>{isExpanded ? 'Hide focus areas' : 'Explore focus areas'}</span>
                  {isExpanded ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>

                {isExpanded && (
                  <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-700 dark:border-[#91A7C5]/15 dark:text-[#91A7C5]">
                    {stage.details.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0072D6] dark:bg-[#00C8FF]"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
