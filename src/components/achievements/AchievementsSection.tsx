import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import {
  MILESTONES,
  MILESTONE_CATEGORIES,
  type MilestoneCategory,
} from '../../data/milestones';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const AchievementsSection: React.FC = () => {
  const { playSound } = usePortfolio();
  const [selectedCategory, setSelectedCategory] =
    useState<MilestoneCategory>('All');
  const [expandedId, setExpandedId] = useState<string>(MILESTONES[0].id);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return MILESTONES;
    return MILESTONES.filter((m) => m.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative border-b border-slate-200/80 py-20 lg:py-28 dark:border-[#91A7C5]/12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              07. Achievements &amp; Milestones
            </p>
            <h2
              id="achievements-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              Milestones in Motion
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter milestones by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-[#91A7C5]/20 dark:bg-[#071426]"
          >
            {MILESTONE_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    playSound('click');
                    setSelectedCategory(cat);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0072D6] text-white dark:bg-[#008CFF]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Milestone Timeline */}
        <div className="relative mt-12 space-y-5 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-slate-200 sm:before:left-6 dark:before:bg-[#00C8FF]/25">
          {filtered.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="relative pl-12 sm:pl-16"
              >
                {/* Glowing Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-6 left-3 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:left-4 ${
                    isOpen
                      ? 'border-[#0072D6] bg-[#0072D6] shadow-[0_0_12px_rgba(0,140,255,0.6)] dark:border-[#00F0FF] dark:bg-[#00F0FF]'
                      : 'border-[#0072D6]/60 bg-white dark:border-[#00C8FF]/60 dark:bg-[#030712]'
                  }`}
                />

                <div
                  className={`rounded-2xl border p-6 transition-all ${
                    isOpen
                      ? 'border-[#0072D6]/45 bg-white shadow-md dark:border-[#00C8FF]/45 dark:bg-[#0B1D36]'
                      : 'border-slate-200 bg-white/90 hover:border-slate-300 dark:border-[#91A7C5]/18 dark:bg-[#071426]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono-code text-[#0072D6] dark:text-[#00C8FF]">
                      0{idx + 1} · {item.category} · {item.period}
                    </span>
                  </div>

                  <div className="mt-2 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950 sm:text-xl dark:text-[#F0F8FF]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={
                        isOpen
                          ? `Collapse details for ${item.title}`
                          : `Expand details for ${item.title}`
                      }
                      onClick={() => {
                        playSound('click');
                        setExpandedId(isOpen ? '' : item.id);
                      }}
                      className="shrink-0 rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:border-[#0072D6] hover:text-[#0072D6] dark:border-[#91A7C5]/20 dark:text-[#91A7C5] dark:hover:border-[#00C8FF] dark:hover:text-[#00F0FF]"
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {isOpen && (
                    <div className="mt-4 border-t border-slate-200 pt-4 dark:border-[#91A7C5]/15">
                      <p className="text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                        {item.details}
                      </p>
                      <p className="mt-3 font-mono-code text-xs text-slate-500 dark:text-[#6F89AB]">
                        {item.focusAreas.join(' · ')}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
