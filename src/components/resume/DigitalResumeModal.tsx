import React, { useEffect } from 'react';
import { Copy, Download, Printer, Share2, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { SKILLS } from '../../data/skills';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const DigitalResumeModal: React.FC = () => {
  const { resumeOpen, setResumeOpen, showToast, playSound } = usePortfolio();

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resumeOpen, setResumeOpen]);

  if (!resumeOpen) return null;

  const profileSummaryText = `${PROFILE.fullName} — ${PROFILE.identitySummary}\nEducation: ${PROFILE.education.degree}, ${PROFILE.education.college} (${PROFILE.education.level}, Expected Graduation: ${PROFILE.education.expectedGraduation})\nLocation: ${PROFILE.location}\nLinkedIn: ${PROFILE.contact.linkedInUrl}`;

  const handleCopySummary = async () => {
    playSound('success');
    try {
      await navigator.clipboard.writeText(profileSummaryText);
      showToast('Profile summary copied to clipboard');
    } catch {
      showToast('Unable to copy automatically — please copy manually');
    }
  };

  const handleShare = async () => {
    playSound('click');
    const url = window.location.origin + window.location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({
          title: PROFILE.projectTitle,
          text: `${PROFILE.fullName} — ${PROFILE.identitySummary}`,
          url,
        });
        return;
      } catch {
        // User canceled native share dialog
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      showToast('Portfolio link copied to clipboard');
    } catch {
      showToast('Share URL ready in your browser address bar');
    }
  };

  const handlePrint = () => {
    playSound('click');
    window.print();
  };

  const skillsByCategory = Array.from(
    SKILLS.reduce((map, skill) => {
      const list = map.get(skill.category) ?? [];
      list.push(skill.name);
      map.set(skill.category, list);
      return map;
    }, new Map<string, string[]>()).entries(),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="digital-resume-title"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-3 sm:p-6"
      onClick={() => setResumeOpen(false)}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action Header (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-6 py-4 dark:border-[#91A7C5]/20">
          <div>
            <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
              Interactive Digital Resume · Print-Friendly
            </p>
            <h2
              id="digital-resume-title"
              className="font-display text-lg font-bold"
            >
              {PROFILE.fullName}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0072D6] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Resume</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:text-[#F0F8FF]"
            >
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Summary</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:text-[#F0F8FF]"
            >
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Share Profile</span>
            </button>

            {PROFILE.contact.resumePdfUrl && (
              <a
                href={PROFILE.contact.resumePdfUrl}
                download
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 dark:border-[#91A7C5]/25 dark:text-[#F0F8FF]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            )}

            <button
              type="button"
              aria-label="Close digital resume"
              onClick={() => setResumeOpen(false)}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-[#91A7C5] dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Document Body */}
        <div
          id="printable-resume-root"
          className="overflow-y-auto p-6 sm:p-8 space-y-7"
        >
          {/* Resume Masthead */}
          <div className="border-b border-slate-200 pb-5 dark:border-[#91A7C5]/20">
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              {PROFILE.fullName}
            </h1>
            <p className="mt-1 text-sm font-medium text-[#0072D6] dark:text-[#00C8FF]">
              {PROFILE.identitySummary}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-[#91A7C5]">
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.contact.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-[#0072D6] dark:hover:text-[#00F0FF]"
              >
                {PROFILE.contact.linkedInHandle}
              </a>
              <span aria-hidden="true">·</span>
              <span>
                {PROFILE.contact.emailAddress ??
                  'Email: To be configured'}
              </span>
            </div>
          </div>

          {/* Introduction */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
              PROFILE SUMMARY
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
              {PROFILE.introduction.join(' ')}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
              EDUCATION
            </h3>
            <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
              <div>
                <p className="font-display text-base font-bold">
                  {PROFILE.education.degree}
                </p>
                <p className="text-sm text-slate-600 dark:text-[#91A7C5]">
                  {PROFILE.education.college} · {PROFILE.education.location}
                </p>
              </div>
              <p className="font-mono-code text-xs text-slate-500 dark:text-[#91A7C5]">
                {PROFILE.education.level} · Expected Graduation{' '}
                {PROFILE.education.expectedGraduation}
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
              TECHNICAL SKILLS &amp; EXPLORATIONS
            </h3>
            <div className="mt-3 space-y-2 text-sm">
              {skillsByCategory.map(([cat, list]) => (
                <p key={cat} className="text-slate-700 dark:text-[#91A7C5]">
                  <strong className="text-slate-950 dark:text-[#F0F8FF]">
                    {cat}:
                  </strong>{' '}
                  {list.join(', ')}
                </p>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
              PROJECTS &amp; CONCEPTS
            </h3>
            <div className="mt-3 space-y-4">
              {PROJECTS.map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm font-bold">
                      {project.title} — {project.subtitle}
                    </p>
                    <span className="font-mono-code text-[11px] text-slate-500 dark:text-[#6F89AB]">
                      {project.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                    {project.summary}
                  </p>
                  <p className="mt-1 font-mono-code text-[11px] text-slate-500 dark:text-[#6F89AB]">
                    Technologies: {project.technologies.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Certifications */}
          <div>
            <h3 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
              CERTIFICATIONS
            </h3>
            <p className="mt-2 text-xs text-slate-600 dark:text-[#91A7C5]">
              Verified certifications will be listed here once officially earned.
            </p>
          </div>

          {/* Honest Notice on Downloadable PDF */}
          {!PROFILE.contact.resumePdfUrl && (
            <p className="no-print border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-[#91A7C5]/15 dark:text-[#6F89AB]">
              Use <strong>Print Resume</strong> (Save as PDF in your browser
              print dialog) for a clean PDF copy. A direct downloadable PDF
              button will activate automatically once a hosted resume file is
              added in <code>src/data/profile.ts</code>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
