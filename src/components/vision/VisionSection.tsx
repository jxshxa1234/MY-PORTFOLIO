import React from 'react';
import { PROFILE } from '../../data/profile';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const VisionSection: React.FC = () => {
  const { sectionFlash } = usePortfolio();
  const { aveniq } = PROFILE;

  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className={`relative overflow-hidden border-b border-slate-200/80 bg-[#E8F2FE]/50 py-20 transition-colors lg:py-28 dark:border-[#91A7C5]/12 dark:bg-[#040B18] ${
        sectionFlash === 'vision' ? 'ring-2 ring-[#00F0FF]/40 ring-inset' : ''
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Distinctive AVENIQ Brand Identity & Animated Data-Lattice Emblem */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#030712] via-[#071832] to-[#041022] p-8 text-[#F0F8FF] shadow-xl dark:border-[#00C8FF]/30">
              <div className="flex items-center justify-between text-xs font-mono-code text-[#00C8FF]">
                <span>08. Entrepreneurial Vision</span>
                <span>Future Venture Concept</span>
              </div>

              {/* Animated Company-Style Geometric Emblem */}
              <div className="my-8 flex items-center justify-center">
                <svg
                  viewBox="0 0 220 220"
                  className="h-44 w-44"
                  aria-hidden="true"
                >
                  <circle
                    cx="110"
                    cy="110"
                    r="94"
                    fill="none"
                    stroke="#008CFF"
                    strokeOpacity="0.3"
                    strokeDasharray="6 6"
                    className="animate-orbit-slow origin-center"
                  />
                  <polygon
                    points="110,24 184,67 184,153 110,196 36,153 36,67"
                    fill="none"
                    stroke="#00C8FF"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                  {/* Stylized A-lattice mark */}
                  <path
                    d="M110 46 L158 158 L138 158 L127 132 L93 132 L82 158 L62 158 Z M110 86 L99 114 L121 114 Z"
                    fill="#00F0FF"
                    fillOpacity="0.92"
                  />
                </svg>
              </div>

              <div className="text-center">
                <h2
                  id="vision-heading"
                  className="font-orbitron text-3xl font-extrabold tracking-[0.22em] text-[#F0F8FF]"
                >
                  {aveniq.name}
                </h2>
                <p className="mt-2 font-display text-xs tracking-[0.18em] text-[#00C8FF]">
                  {aveniq.tagline}
                </p>
                <p className="mt-4 border-t border-white/10 pt-4 font-mono-code text-[11px] text-[#91A7C5]">
                  {aveniq.statusNote}
                </p>
              </div>
            </div>
          </div>

          {/* Vision, Mission Concept & Future Possibilities */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 dark:border-[#91A7C5]/18 dark:bg-[#071426]">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                  <p className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                    Long-Term Vision
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                    {aveniq.vision}
                  </p>
                </div>
                <div>
                  <p className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                    Mission Concept
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                    {aveniq.missionConcept}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-5 dark:border-[#91A7C5]/15">
                <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                  Technology Interests Shaping This Vision
                </p>
                <p className="mt-2 font-mono-code text-xs leading-7 text-slate-800 dark:text-[#F0F8FF]">
                  {aveniq.technologyInterests.join(' · ')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {aveniq.futurePossibilities.map((item, idx) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-[#91A7C5]/18 dark:bg-[#071426]"
                >
                  <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                    0{idx + 1}. Future Direction
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-bold text-slate-950 dark:text-[#F0F8FF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
