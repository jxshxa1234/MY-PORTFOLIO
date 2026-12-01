import React, { useEffect } from 'react';
import { Cpu, Layers, Sparkles, Terminal, X } from 'lucide-react';
import { usePortfolio } from '../../contexts/PortfolioContext';

export const SecretNexusModal: React.FC = () => {
  const {
    secretNexusOpen,
    setSecretNexusOpen,
    setActiveProjectId,
    setTerminalOpen,
    navigateToSection,
  } = usePortfolio();

  useEffect(() => {
    if (!secretNexusOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSecretNexusOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [secretNexusOpen, setSecretNexusOpen]);

  if (!secretNexusOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="secret-nexus-title"
      className="fixed inset-0 z-[85] flex items-center justify-center bg-[#030712]/85 p-4"
      onClick={() => setSecretNexusOpen(false)}
    >
      <div
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#00F0FF]/40 bg-[#071426] p-7 text-[#F0F8FF] shadow-[0_0_60px_rgba(0,140,255,0.28)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#008CFF]/20 text-[#00F0FF]">
              <Cpu className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono-code text-xs text-[#00C8FF]">
                Hidden Core Interface Unlocked
              </p>
              <h3
                id="secret-nexus-title"
                className="font-orbitron text-lg font-bold tracking-wide"
              >
                NEXUS CORE ARCHIVE
              </h3>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close hidden NEXUS interface"
            onClick={() => setSecretNexusOpen(false)}
            className="rounded-lg p-1.5 text-[#91A7C5] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[#91A7C5]">
          You discovered the hidden developer node inside Joshua Wellington&apos;s
          3D AI Core. Every experiment in this portfolio—from local Qwen2.5
          prototyping to browser AI opponents—starts with curiosity and patient
          iteration.
        </p>

        <div className="mt-5 rounded-xl border border-[#00C8FF]/20 bg-[#030712]/80 p-4 font-mono-code text-xs text-[#00C8FF] space-y-1.5">
          <p>&gt; builder: Joshua Wellington (B.E. AI &amp; ML · Class of 2030)</p>
          <p>&gt; flagship_concept: NEXUS AI (Python · Ollama · Qwen2.5 · PySide6 · SQLite)</p>
          <p>&gt; future_venture_concept: AVENIQ — AI Data Solutions</p>
          <p>&gt; shortcut_hint: Press Ctrl+K for Command Palette · Alt+T for Terminal</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setSecretNexusOpen(false);
              navigateToSection('projects');
              setActiveProjectId('nexus-ai');
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#008CFF] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0074D6]"
          >
            <Layers className="h-4 w-4" aria-hidden="true" />
            Inspect NEXUS Case Study
          </button>
          <button
            type="button"
            onClick={() => {
              setSecretNexusOpen(false);
              setTerminalOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#00C8FF]/30 px-4 py-2 text-sm font-medium text-[#00F0FF] transition-colors hover:bg-[#00C8FF]/10"
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Launch Portfolio Terminal
          </button>
          <button
            type="button"
            onClick={() => {
              setSecretNexusOpen(false);
              navigateToSection('playground');
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-[#F0F8FF] transition-colors hover:bg-white/10"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Open Playground
          </button>
        </div>
      </div>
    </div>
  );
};
