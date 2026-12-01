import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  Code2,
  Compass,
  Cpu,
  FileText,
  FolderKanban,
  Search,
  Sparkles,
  SunMoon,
  Terminal,
  Volume2,
  X,
} from 'lucide-react';
import { usePortfolio } from '../../contexts/PortfolioContext';
import {
  buildSearchIndex,
  searchPortfolio,
  type SearchCategory,
  type SearchItem,
} from '../../utils/globalSearch';

function highlightMatch(text: string, query: string): React.ReactNode {
  const clean = query.trim();
  if (!clean) return text;
  const escaped = clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escaped})`, 'ig');
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    part.toLowerCase() === clean.toLowerCase() ? (
      <mark
        key={idx}
        className="rounded bg-[#008CFF]/25 px-0.5 text-sky-950 dark:bg-[#00C8FF]/25 dark:text-[#00F0FF]"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

function getCategoryIcon(category: SearchCategory, item: SearchItem) {
  if (item.action.type === 'theme') return SunMoon;
  if (item.action.type === 'sound') return Volume2;
  if (item.action.type === 'terminal') return Terminal;
  if (item.action.type === 'resume') return FileText;
  if (item.action.type === 'top') return ArrowUp;
  switch (category) {
    case 'Projects':
      return FolderKanban;
    case 'Skills & Tech':
      return Cpu;
    case 'Education':
      return BookOpen;
    case 'Achievements':
      return Sparkles;
    case 'About & Vision':
      return Compass;
    default:
      return Code2;
  }
}

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    navigateToSection,
    setActiveProjectId,
    setActiveSkillId,
    toggleTheme,
    toggleSound,
    setTerminalOpen,
    setResumeOpen,
    playSound,
  } = usePortfolio();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const index = useMemo(() => buildSearchIndex(), []);
  const results = useMemo(() => searchPortfolio(query, index), [query, index]);

  const grouped = useMemo(() => {
    const map = new Map<SearchCategory, SearchItem[]>();
    for (const item of results) {
      const list = map.get(item.category) ?? [];
      list.push(item);
      map.set(item.category, list);
    }
    return Array.from(map.entries());
  }, [results]);

  const flatResults = useMemo(
    () => grouped.flatMap(([, items]) => items),
    [grouped],
  );

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, commandPaletteOpen]);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [commandPaletteOpen]);

  const executeItem = (item: SearchItem) => {
    playSound('click');
    setCommandPaletteOpen(false);
    switch (item.action.type) {
      case 'section':
        navigateToSection(item.action.sectionId);
        break;
      case 'project':
        navigateToSection('projects');
        setActiveProjectId(item.action.projectId);
        break;
      case 'skill':
        setActiveSkillId(item.action.skillId);
        navigateToSection('skills');
        break;
      case 'theme':
        toggleTheme();
        break;
      case 'sound':
        toggleSound();
        break;
      case 'terminal':
        setTerminalOpen(true);
        break;
      case 'resume':
        setResumeOpen(true);
        break;
      case 'top':
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
    }
  };

  useEffect(() => {
    if (!commandPaletteOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setCommandPaletteOpen(false);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          flatResults.length > 0 ? (prev + 1) % flatResults.length : 0,
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          flatResults.length > 0
            ? (prev - 1 + flatResults.length) % flatResults.length
            : 0,
        );
      } else if (e.key === 'Enter' && flatResults[selectedIndex]) {
        e.preventDefault();
        executeItem(flatResults[selectedIndex]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [commandPaletteOpen, flatResults, selectedIndex]);

  if (!commandPaletteOpen) return null;

  let runningIndex = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette and global search"
      className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-950/75 px-4 pt-[10vh] pb-8"
      onClick={() => setCommandPaletteOpen(false)}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-[#00C8FF]/30 dark:bg-[#071426] dark:text-[#F0F8FF]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-[#91A7C5]/20">
          <Search
            className="h-5 w-5 shrink-0 text-[#0072D6] dark:text-[#00C8FF]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search commands, projects, skills, education, or AVENIQ..."
            aria-label="Search commands and portfolio content"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-[#F0F8FF] dark:placeholder:text-[#6F89AB]"
          />
          <button
            type="button"
            aria-label="Close command palette"
            onClick={() => setCommandPaletteOpen(false)}
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 dark:text-[#91A7C5] dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {flatResults.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-base font-medium text-slate-800 dark:text-[#F0F8FF]">
                No matches for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-[#91A7C5]">
                Try searching for NEXUS, Python, PayPilot, Education, Theme, or
                AVENIQ.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {grouped.map(([category, items]) => (
                <div key={category}>
                  <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    {category}
                  </p>
                  <div className="space-y-1">
                    {items.map((item) => {
                      runningIndex += 1;
                      const currentIdx = runningIndex;
                      const isSelected = currentIdx === selectedIndex;
                      const Icon = getCategoryIcon(category, item);

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(currentIdx)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            isSelected
                              ? 'bg-[#0072D6]/10 text-slate-950 dark:bg-[#008CFF]/20 dark:text-white'
                              : 'text-slate-700 hover:bg-slate-100 dark:text-[#91A7C5] dark:hover:bg-white/5'
                          }`}
                        >
                          <Icon
                            className={`h-4 w-4 shrink-0 ${
                              isSelected
                                ? 'text-[#0072D6] dark:text-[#00F0FF]'
                                : 'text-slate-400 dark:text-[#6F89AB]'
                            }`}
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">
                              {highlightMatch(item.title, query)}
                            </p>
                            <p className="truncate text-xs text-slate-500 dark:text-[#91A7C5]">
                              {highlightMatch(item.subtitle, query)}
                            </p>
                          </div>
                          {isSelected && (
                            <span className="shrink-0 font-mono-code text-[11px] text-[#0072D6] dark:text-[#00C8FF]">
                              Enter
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-4 py-2.5 text-xs text-slate-500 dark:border-[#91A7C5]/20 dark:text-[#6F89AB]">
          <span>Use ↑ ↓ to navigate · Enter to execute · Esc to close</span>
          <span className="font-mono-code">{flatResults.length} results</span>
        </div>
      </div>
    </div>
  );
};
