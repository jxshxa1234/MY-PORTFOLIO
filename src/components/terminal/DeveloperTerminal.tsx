import React, { useEffect, useRef, useState } from 'react';
import { CornerDownLeft, Terminal, Trash2, X } from 'lucide-react';
import {
  TERMINAL_COMMANDS,
  executeTerminalCommand,
  getTerminalSuggestions,
  type TerminalEntry,
} from '../../utils/terminalEngine';
import { usePortfolio } from '../../contexts/PortfolioContext';

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 'welcome',
    command: 'welcome',
    tone: 'accent',
    lines: [
      'JOSHUA WELLINGTON — PORTFOLIO NAVIGATION TERMINAL',
      'Safe interactive portfolio shell (does not execute OS commands).',
      'Type "help" to list commands, or tap a quick command below.',
    ],
  },
];

export const DeveloperTerminal: React.FC = () => {
  const {
    terminalOpen,
    setTerminalOpen,
    navigateToSection,
    setActiveProjectId,
    toggleTheme,
    toggleSound,
    setResumeOpen,
    playSound,
  } = usePortfolio();

  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState(-1);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const suggestions = getTerminalSuggestions(input).slice(0, 6);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries]);

  useEffect(() => {
    if (!terminalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [terminalOpen, setTerminalOpen]);

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    playSound('click');
    const result = executeTerminalCommand(trimmed);
    setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
    setHistoryCursor(-1);
    setInput('');

    if (result.clear) {
      setEntries([]);
      return;
    }

    setEntries((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${Math.random()}`,
        command: trimmed,
        lines: result.lines,
        tone: result.tone,
      },
    ]);

    if (result.toggleTheme) toggleTheme();
    if (result.toggleSound) toggleSound();
    if (result.navigateTo) navigateToSection(result.navigateTo);
    if (result.openProjectId) {
      setActiveProjectId(result.openProjectId);
    }
    if (result.openResume) {
      setResumeOpen(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      if (suggestions.length > 0) {
        setInput(suggestions[0]);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyCursor + 1);
      setHistoryCursor(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput('');
      } else {
        const next = historyCursor - 1;
        setHistoryCursor(next);
        setInput(history[next]);
      }
    }
  };

  if (!terminalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive developer portfolio terminal"
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/80 p-3 sm:p-6"
      onClick={() => setTerminalOpen(false)}
    >
      <div
        className="flex h-[82vh] max-h-[680px] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#00C8FF]/35 bg-[#030712] text-[#F0F8FF] shadow-[0_0_50px_rgba(0,140,255,0.22)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#00C8FF]/20 bg-[#071426] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <Terminal className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
            <span className="font-mono-code text-xs font-semibold text-[#F0F8FF]">
              joshua@digital-universe:~
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Clear terminal screen"
              onClick={() => setEntries([])}
              className="inline-flex items-center gap-1 rounded-md border border-[#91A7C5]/25 px-2.5 py-1 font-mono-code text-[11px] text-[#91A7C5] hover:border-[#00C8FF] hover:text-white"
            >
              <Trash2 className="h-3 w-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
            <button
              type="button"
              aria-label="Close developer terminal"
              onClick={() => setTerminalOpen(false)}
              className="rounded-md p-1.5 text-[#91A7C5] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Output History */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 font-mono-code text-xs leading-relaxed sm:p-5 space-y-4"
        >
          {entries.length === 0 ? (
            <p className="text-[#6F89AB]">
              Terminal cleared. Type &ldquo;help&rdquo; to see available
              portfolio commands.
            </p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className="space-y-1.5">
                {entry.command !== 'welcome' && (
                  <p className="text-[#00F0FF]">
                    <span className="text-[#008CFF]">$</span> {entry.command}
                  </p>
                )}
                <div
                  className={
                    entry.tone === 'error'
                      ? 'text-rose-300'
                      : entry.tone === 'accent'
                        ? 'text-[#00C8FF]'
                        : 'text-[#D7E8FA]'
                  }
                >
                  {entry.lines.map((line, i) => (
                    <p key={i} className="whitespace-pre-wrap break-words">
                      {line || '\u00A0'}
                    </p>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Mobile-friendly Quick Command Suggestions */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#91A7C5]/15 bg-[#050D1C] px-4 py-2">
          {(input.trim() ? suggestions : TERMINAL_COMMANDS.slice(0, 8)).map(
            (cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => runCommand(cmd)}
                className="rounded-md border border-[#00C8FF]/25 bg-[#071426] px-2.5 py-1 font-mono-code text-[11px] text-[#00C8FF] transition-colors hover:border-[#00F0FF] hover:text-[#00F0FF]"
              >
                {cmd}
              </button>
            ),
          )}
        </div>

        {/* Command Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
          }}
          className="flex items-center gap-2 border-t border-[#00C8FF]/20 bg-[#071426] px-4 py-3"
        >
          <span className="font-mono-code text-sm font-bold text-[#00F0FF]">
            $
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command (help, about, skills, projects, nexus, clear)..."
            aria-label="Portfolio terminal command input"
            autoComplete="off"
            spellCheck={false}
            className="w-full bg-transparent font-mono-code text-xs text-[#F0F8FF] placeholder:text-[#6F89AB] focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Execute command"
            className="inline-flex items-center gap-1 rounded-lg bg-[#008CFF] px-3 py-1.5 font-mono-code text-xs font-semibold text-white hover:bg-[#0074D6]"
          >
            <span>Run</span>
            <CornerDownLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
};
