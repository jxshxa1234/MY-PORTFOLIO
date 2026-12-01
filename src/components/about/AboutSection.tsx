import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Sparkles } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const AboutSection: React.FC = () => {
  const { playSound } = usePortfolio();
  const [selectedPanelId, setSelectedPanelId] = useState<string>(
    PROFILE.aboutPanels[0].id,
  );
  const [expandedTimelineIdx, setExpandedTimelineIdx] = useState<number>(0);

  const activePanel =
    PROFILE.aboutPanels.find((p) => p.id === selectedPanelId) ??
    PROFILE.aboutPanels[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative border-b border-slate-200/80 py-20 lg:py-28 dark:border-[#91A7C5]/12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
            01. Personal Intelligence Profile
          </p>
          <h2
            id="about-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
          >
            THE MIND BEHIND THE CODE.
          </h2>
        </div>

        {/* Asymmetric Split: Orbital Identity Visual + Honest Intro & Interactive Panels */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left: Orbital Rings & Profile Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#00C8FF]/20 dark:bg-[#071426]">
              {/* Animated Orbital Rings Graphic */}
              <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
                <svg
                  viewBox="0 0 240 240"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="102"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="4 8"
                    strokeWidth="1.2"
                    className="animate-orbit-slow origin-center text-[#0072D6]/35 dark:text-[#00C8FF]/35"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="76"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray="16 8"
                    strokeWidth="1.4"
                    className="animate-orbit-reverse origin-center text-[#0072D6]/55 dark:text-[#008CFF]/55"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-[#0072D6] dark:text-[#00F0FF]"
                  />
                  {/* Floating technology markers along rings */}
                  <circle cx="120" cy="18" r="4" fill="#00C8FF" />
                  <circle cx="204" cy="154" r="4" fill="#008CFF" />
                  <circle cx="38" cy="146" r="3.5" fill="#00F0FF" />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-orbitron text-xl font-bold tracking-wider text-slate-950 dark:text-[#F0F8FF]">
                    JW
                  </span>
                  <span className="mt-1 font-mono-code text-[11px] text-[#0072D6] dark:text-[#00C8FF]">
                    AI &amp; ML · 2030
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-3 border-t border-slate-200 pt-5 dark:border-[#91A7C5]/15">
                {PROFILE.introduction.map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-[#91A7C5]/15 dark:text-[#91A7C5]">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#0072D6] dark:text-[#00C8FF]" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* Right: 4 Interactive Profile Panels + Personal Journey Timeline */}
          <div className="lg:col-span-7 space-y-8">
            {/* Interactive Panel Selector */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#91A7C5]/18 dark:bg-[#071426]">
              <div
                role="tablist"
                aria-label="Personal intelligence profile panels"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {PROFILE.aboutPanels.map((panel) => {
                  const selected = panel.id === activePanel.id;
                  return (
                    <button
                      key={panel.id}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      onClick={() => {
                        playSound('click');
                        setSelectedPanelId(panel.id);
                      }}
                      className={`rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-all ${
                        selected
                          ? 'bg-[#0072D6] text-white shadow-sm dark:bg-[#008CFF] dark:text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#030712] dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]'
                      }`}
                    >
                      {panel.title}
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" className="mt-6 space-y-4">
                <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                  {activePanel.kicker}
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                  {activePanel.title}
                </h3>
                <p className="text-base font-medium leading-relaxed text-slate-800 dark:text-[#F0F8FF]/90">
                  {activePanel.summary}
                </p>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                  {activePanel.expanded}
                </p>

                {/* When Interests tab is active, surface all 9 personal interests cleanly without pills */}
                {activePanel.id === 'interests' && (
                  <div className="mt-4 border-t border-slate-200 pt-4 dark:border-[#91A7C5]/15">
                    <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                      Core Technical &amp; Creative Interests
                    </p>
                    <p className="mt-2 text-sm leading-7 text-slate-800 dark:text-[#F0F8FF]">
                      {PROFILE.interests.join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Personal Journey Timeline */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-[#91A7C5]/18 dark:bg-[#071426]">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F0F8FF]">
                  Personal Journey Timeline
                </h3>
                <span className="inline-flex items-center gap-1.5 font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Interactive
                </span>
              </div>

              <div className="mt-5 divide-y divide-slate-200 dark:divide-[#91A7C5]/15">
                {PROFILE.journeyTimeline.map((step, idx) => {
                  const isOpen = expandedTimelineIdx === idx;
                  return (
                    <div key={step.title} className="py-3.5 first:pt-0 last:pb-0">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => {
                          playSound('click');
                          setExpandedTimelineIdx(isOpen ? -1 : idx);
                        }}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <div>
                          <span className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                            {step.period}
                          </span>
                          <p className="mt-0.5 font-display text-sm font-semibold text-slate-900 dark:text-[#F0F8FF]">
                            {step.title}
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-slate-500 dark:text-[#91A7C5]" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-slate-500 dark:text-[#91A7C5]" />
                        )}
                      </button>

                      {isOpen && (
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
