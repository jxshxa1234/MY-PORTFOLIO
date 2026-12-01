import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FlaskConical,
  Github,
  X,
} from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { usePortfolio } from '../../contexts/PortfolioContext';
import { ProjectVisual } from './ProjectVisuals';

export const ProjectCaseStudyModal: React.FC = () => {
  const {
    activeProjectId,
    setActiveProjectId,
    setActivePlaygroundTab,
    navigateToSection,
    playSound,
  } = usePortfolio();

  const currentIdx = PROJECTS.findIndex((p) => p.id === activeProjectId);
  const project = currentIdx >= 0 ? PROJECTS[currentIdx] : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProjectId(null);
      } else if (e.key === 'ArrowRight') {
        const next = PROJECTS[(currentIdx + 1) % PROJECTS.length];
        setActiveProjectId(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev =
          PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
        setActiveProjectId(prev.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, currentIdx, setActiveProjectId]);

  if (!project) return null;

  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];
  const relatedProjects = PROJECTS.filter((p) =>
    project.relatedIds.includes(p.id),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-[75] flex items-center justify-center bg-slate-950/80 p-3 sm:p-6"
      onClick={() => setActiveProjectId(null)}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-[#91A7C5]/20">
          <div className="min-w-0">
            <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
              Project {project.number} · {project.category} · {project.status}
            </p>
            <h3
              id="case-study-title"
              className="truncate font-display text-xl font-bold sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            aria-label="Close project case study"
            onClick={() => setActiveProjectId(null)}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-[#91A7C5] dark:hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Case Study Content */}
        <div className="overflow-y-auto p-6 space-y-6">
          <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-[#91A7C5]/20">
            <ProjectVisual visualId={project.visualId} />
          </div>

          {/* Action Links (honest: only renders GitHub/Live Demo when real URLs exist) */}
          <div className="flex flex-wrap items-center gap-3">
            {project.playgroundTab && (
              <button
                type="button"
                onClick={() => {
                  playSound('open');
                  setActivePlaygroundTab(project.playgroundTab!);
                  setActiveProjectId(null);
                  navigateToSection('playground');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0072D6] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF] dark:hover:bg-[#0074D6]"
              >
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open Interactive Playground</span>
              </button>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium hover:border-[#0072D6] dark:border-[#91A7C5]/30"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
            )}

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium hover:border-[#0072D6] dark:border-[#91A7C5]/30"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            {!project.githubUrl && !project.liveDemoUrl && (
              <span className="text-xs text-slate-500 dark:text-[#6F89AB]">
                Repository &amp; external deployment links will appear here once
                published.
              </span>
            )}
          </div>

          {/* Structured Case Study Sections */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                OVERVIEW
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                {project.caseStudy.overview}
              </p>
            </div>

            <div>
              <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                PROBLEM
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                {project.caseStudy.problem}
              </p>
            </div>

            <div>
              <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                APPROACH
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                {project.caseStudy.approach}
              </p>
            </div>

            <div>
              <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                TECHNOLOGIES
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                {project.caseStudy.technologiesDetail}
              </p>
              <p className="mt-2 font-mono-code text-xs text-slate-900 dark:text-[#F0F8FF]">
                {project.technologies.join(' · ')}
              </p>
            </div>

            <div>
              <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                IMPLEMENTATION
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                {project.caseStudy.implementation}
              </p>
            </div>

            <div>
              <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
                CURRENT STATUS
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                {project.caseStudy.currentStatus}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 dark:border-[#91A7C5]/15">
            <h4 className="font-mono-code text-xs font-semibold text-[#0072D6] dark:text-[#00C8FF]">
              FUTURE IMPROVEMENTS
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-[#91A7C5]">
              {project.caseStudy.futureImprovements.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0072D6] dark:bg-[#00C8FF]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="border-t border-slate-200 pt-5 dark:border-[#91A7C5]/15">
              <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                Related Projects
              </p>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {relatedProjects.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setActiveProjectId(rel.id);
                    }}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:hover:border-[#00C8FF]"
                  >
                    <p className="font-mono-code text-[11px] text-[#0072D6] dark:text-[#00C8FF]">
                      Project {rel.number} · {rel.category}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-slate-950 dark:text-[#F0F8FF]">
                      {rel.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Previous / Next Navigation Footer */}
        <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-6 py-3.5 dark:border-[#91A7C5]/20">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              setActiveProjectId(prevProject.id);
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#0072D6] dark:text-[#91A7C5] dark:hover:text-[#00F0FF]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              Prev: {prevProject.number} {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              setActiveProjectId(nextProject.id);
            }}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#0072D6] dark:text-[#91A7C5] dark:hover:text-[#00F0FF]"
          >
            <span>
              Next: {nextProject.number} {nextProject.title}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
