import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Cpu, Layers } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
} from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const SkillConstellation: React.FC = () => {
  const {
    activeSkillId,
    setActiveSkillId,
    setActiveProjectId,
    navigateToSection,
    playSound,
    reducedMotion,
  } = usePortfolio();

  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === selectedCategory);
  }, [selectedCategory]);

  const activeSkill = useMemo(() => {
    return (
      SKILLS.find((s) => s.id === activeSkillId) ??
      filteredSkills[0] ??
      SKILLS[0]
    );
  }, [activeSkillId, filteredSkills]);

  const relatedProjects = useMemo(() => {
    return PROJECTS.filter((p) => activeSkill.relatedProjectIds.includes(p.id));
  }, [activeSkill]);

  // Unique undirected connections between visible skills
  const visibleEdges = useMemo(() => {
    const visibleIds = new Set(filteredSkills.map((s) => s.id));
    const seen = new Set<string>();
    const edges: { from: (typeof SKILLS)[number]; to: (typeof SKILLS)[number] }[] =
      [];

    for (const skill of filteredSkills) {
      for (const targetId of skill.connections) {
        if (!visibleIds.has(targetId)) continue;
        const pairKey = [skill.id, targetId].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        const target = filteredSkills.find((s) => s.id === targetId);
        if (target) edges.push({ from: skill, to: target });
      }
    }
    return edges;
  }, [filteredSkills]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-b border-slate-200/80 py-20 lg:py-28 dark:border-[#91A7C5]/12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              03. Skill Constellation
            </p>
            <h2
              id="skills-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              Interactive Technology Universe
            </h2>
          </div>

          {/* Animated Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-[#91A7C5]/20 dark:bg-[#071426]"
          >
            {SKILL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    playSound('click');
                    setSelectedCategory(category);
                    const firstInCat =
                      category === 'All'
                        ? SKILLS[0]
                        : SKILLS.find((s) => s.category === category);
                    if (firstInCat) setActiveSkillId(firstInCat.id);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0072D6] text-white dark:bg-[#008CFF]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Constellation Canvas + Detail Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive 3D-style Spatial Constellation */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setParallax({ x: 0, y: 0 })}
            className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-[#EEF6FF] to-[#E3F0FE] p-4 shadow-sm lg:col-span-7 dark:border-[#00C8FF]/22 dark:from-[#071426] dark:via-[#040B18] dark:to-[#030712]"
          >
            {/* Desktop / Tablet Spatial Constellation (SVG + Nodes share exact coordinate box) */}
            <div className="relative hidden h-[430px] w-full sm:block">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.22"
                  strokeDasharray="1.5 1.5"
                  className="text-sky-500/25 dark:text-[#00C8FF]/20"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.22"
                  strokeDasharray="2 2"
                  className="text-sky-500/20 dark:text-[#008CFF]/20"
                />
                {visibleEdges.map(({ from, to }) => {
                  const isConnectedToActive =
                    from.id === activeSkill.id || to.id === activeSkill.id;
                  const x1 = from.x + parallax.x * from.z * 1.4;
                  const y1 = from.y + parallax.y * from.z * 1.4;
                  const x2 = to.x + parallax.x * to.z * 1.4;
                  const y2 = to.y + parallax.y * to.z * 1.4;
                  return (
                    <line
                      key={`${from.id}-${to.id}`}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isConnectedToActive ? '#00C8FF' : '#64748B'}
                      strokeOpacity={isConnectedToActive ? 0.8 : 0.22}
                      strokeWidth={isConnectedToActive ? 0.48 : 0.22}
                    />
                  );
                })}
              </svg>

              {filteredSkills.map((skill) => {
                const isSelected = skill.id === activeSkill.id;
                const isNeighbor = activeSkill.connections.includes(skill.id);
                const xPct = skill.x + parallax.x * skill.z * 1.4;
                const yPct = skill.y + parallax.y * skill.z * 1.4;

                return (
                  <button
                    key={skill.id}
                    type="button"
                    aria-label={`${skill.name} (${skill.category})`}
                    onClick={() => {
                      playSound('click');
                      setActiveSkillId(skill.id);
                    }}
                    style={{
                      left: `${xPct}%`,
                      top: `${yPct}%`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className={`absolute rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                      isSelected
                        ? 'z-20 border-[#0072D6] bg-[#0072D6] text-white shadow-lg shadow-[#008CFF]/35 scale-105 dark:border-[#00F0FF] dark:bg-[#008CFF]'
                        : isNeighbor
                          ? 'z-10 border-[#0072D6]/50 bg-white text-slate-900 shadow-sm dark:border-[#00C8FF]/55 dark:bg-[#0B1D36] dark:text-[#00F0FF]'
                          : 'z-0 border-slate-300/80 bg-white/95 text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/25 dark:bg-[#071426]/95 dark:text-[#91A7C5] dark:hover:border-[#00C8FF] dark:hover:text-[#F0F8FF]'
                    }`}
                  >
                    {skill.shortLabel}
                  </button>
                );
              })}
            </div>

            {/* Mobile Touch-Friendly Node Grid */}
            <div className="grid grid-cols-2 gap-2.5 sm:hidden">
              {filteredSkills.map((skill) => {
                const isSelected = skill.id === activeSkill.id;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setActiveSkillId(skill.id);
                    }}
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'border-[#0072D6] bg-[#0072D6] text-white dark:border-[#00F0FF] dark:bg-[#008CFF]'
                        : 'border-slate-300 bg-white text-slate-800 dark:border-[#91A7C5]/25 dark:bg-[#071426] dark:text-[#F0F8FF]'
                    }`}
                  >
                    <span className="block truncate">{skill.shortLabel}</span>
                    <span className="mt-0.5 block text-[10px] opacity-75">
                      {skill.category}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-200/80 pt-3 text-[11px] text-slate-500 dark:border-[#91A7C5]/15 dark:text-[#6F89AB]">
              <span>Select any node to inspect role &amp; project context</span>
              <span className="font-mono-code">
                {filteredSkills.length} technologies shown
              </span>
            </div>
          </div>

          {/* Right: Skill Detail Inspector (Zero fabricated percentages) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 sm:p-7 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                  {activeSkill.category}
                </span>
                <Cpu
                  className="h-4 w-4 text-[#0072D6] dark:text-[#00C8FF]"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                {activeSkill.name}
              </h3>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    Explanation
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                    {activeSkill.explanation}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    Role in My Stack
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-[#F0F8FF]">
                    {activeSkill.role}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    Learning &amp; Implementation Context
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                    {activeSkill.context}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    Related Projects
                  </p>
                  {relatedProjects.length > 0 ? (
                    <div className="mt-2 flex flex-col gap-2">
                      {relatedProjects.map((project) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => {
                            playSound('open');
                            navigateToSection('projects');
                            setActiveProjectId(project.id);
                          }}
                          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-left transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:hover:border-[#00C8FF]"
                        >
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-[#F0F8FF]">
                              {project.number}. {project.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-[#91A7C5]">
                              {project.subtitle}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-[#0072D6] dark:text-[#00C8FF]"
                            aria-hidden="true"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1.5 text-sm text-slate-600 dark:text-[#91A7C5]">
                      Practiced through first-year engineering coursework and
                      foundational problem-solving exercises.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 dark:border-[#91A7C5]/15 dark:text-[#6F89AB]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Connected to:{' '}
                {activeSkill.connections
                  .map((id) => SKILLS.find((s) => s.id === id)?.name)
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
