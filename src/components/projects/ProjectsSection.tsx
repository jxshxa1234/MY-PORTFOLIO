import React, { useMemo, useState } from 'react';
import { ArrowUpRight, FlaskConical, Search, X } from 'lucide-react';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from '../../data/projects';
import { usePortfolio } from '../../contexts/PortfolioContext';
import { ProjectVisual } from './ProjectVisuals';

interface TiltCardProps {
  project: ProjectItem;
  onOpen: () => void;
  onOpenPlayground?: () => void;
  reducedMotion: boolean;
}

const ProjectCard: React.FC<TiltCardProps> = ({
  project,
  onOpen,
  onOpenPlayground,
  reducedMotion,
}) => {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 5, ry: px * 5 });
  };

  return (
    <article
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={
        reducedMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:border-[#0072D6]/60 hover:shadow-lg dark:border-[#91A7C5]/18 dark:bg-[#071426] dark:hover:border-[#00C8FF]/45"
    >
      <ProjectVisual visualId={project.visualId} />

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-mono-code font-medium text-[#0072D6] dark:text-[#00C8FF]">
              Project {project.number} · {project.category}
            </span>
            <span className="text-slate-500 dark:text-[#6F89AB]">
              {project.status}
            </span>
          </div>

          <h3 className="mt-2.5 font-display text-xl font-bold text-slate-950 dark:text-[#F0F8FF]">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-slate-600 dark:text-[#91A7C5]">
            {project.subtitle}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
            {project.summary}
          </p>

          {/* Clean unboxed technology list */}
          <p className="mt-4 font-mono-code text-[11px] leading-relaxed text-slate-500 dark:text-[#6F89AB]">
            {project.technologies.join(' · ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-[#91A7C5]/15">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0072D6] transition-colors hover:text-[#005EB3] dark:text-[#00F0FF] dark:hover:text-[#00C8FF]"
          >
            <span>Inspect Case Study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>

          {project.playgroundTab && onOpenPlayground && (
            <button
              type="button"
              onClick={onOpenPlayground}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]"
            >
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Try in Playground</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection: React.FC = () => {
  const {
    setActiveProjectId,
    setActivePlaygroundTab,
    navigateToSection,
    sectionFlash,
    playSound,
    reducedMotion,
  } = usePortfolio();

  const [category, setCategory] = useState<ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (featuredOnly && !p.featured) return false;
      if (!q) return true;
      const haystack = `${p.title} ${p.subtitle} ${p.summary} ${p.category} ${p.status} ${p.technologies.join(' ')}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [category, searchQuery, featuredOnly]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className={`relative border-b border-slate-200/80 bg-[#E8F2FE]/45 py-20 transition-colors lg:py-28 dark:border-[#91A7C5]/12 dark:bg-[#050C1A] ${
        sectionFlash === 'projects' ? 'ring-2 ring-[#00F0FF]/40 ring-inset' : ''
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              04. Project Lab — Central Showcase
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              ENGINEERING IDEAS INTO REALITY.
            </h2>
          </div>

          {/* Live Project Search */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-[#6F89AB]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects or tech..."
                aria-label="Search projects"
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#071426] dark:text-[#F0F8FF] dark:placeholder:text-[#6F89AB] dark:focus:border-[#00C8FF]"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear project search"
                  onClick={() => setSearchQuery('')}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              aria-pressed={featuredOnly}
              onClick={() => {
                playSound('click');
                setFeaturedOnly((prev) => !prev);
              }}
              className={`rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                featuredOnly
                  ? 'border-[#0072D6] bg-[#0072D6] text-white dark:border-[#00C8FF] dark:bg-[#008CFF]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:bg-[#071426] dark:text-[#91A7C5]'
              }`}
            >
              Featured Only
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap items-center gap-1.5"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  playSound('click');
                  setCategory(cat);
                }}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0072D6] text-white dark:bg-[#008CFF]'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#071426] dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center dark:border-[#91A7C5]/20 dark:bg-[#071426]">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-[#F0F8FF]">
              No matching projects found
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#91A7C5]">
              Clear your search filter or switch back to All categories to view
              all six projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All');
                setSearchQuery('');
                setFeaturedOnly(false);
              }}
              className="mt-4 rounded-lg bg-[#0072D6] px-4 py-2 text-xs font-semibold text-white dark:bg-[#008CFF]"
            >
              Reset Project Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                reducedMotion={reducedMotion}
                onOpen={() => {
                  playSound('open');
                  setActiveProjectId(project.id);
                }}
                onOpenPlayground={
                  project.playgroundTab
                    ? () => {
                        playSound('open');
                        setActivePlaygroundTab(project.playgroundTab!);
                        navigateToSection('playground');
                      }
                    : undefined
                }
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
