import React, { useState } from 'react';
import {
  Brain,
  Cpu,
  Gamepad2,
  Info,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  analyzeSentimentDemo,
  type SentimentResult,
} from '../../utils/sentimentClassifier';
import {
  chooseAIMove,
  createEmptyBoard,
  evaluateBoard,
  type AIDifficulty,
  type BoardState,
} from '../../utils/ticTacToeAI';
import { NEXUS_MODULES } from '../../data/projects';
import { usePortfolio, type PlaygroundTab } from '../../contexts/PortfolioContext';

const SAMPLE_SENTENCES = [
  'Building intelligent software with clean architecture feels genuinely inspiring and exciting!',
  'The experience was slow, confusing, and frustrating when controls broke.',
  'The build is not bad, though the layout is slightly cluttered.',
  'The notebook rests on the desk beside the monitor.',
];

export const PlaygroundSection: React.FC = () => {
  const { activePlaygroundTab, setActivePlaygroundTab, playSound } =
    usePortfolio();

  // --- A. Sentiment Analysis Playground State ---
  const [sentimentInput, setSentimentInput] = useState('');
  const [sentimentError, setSentimentError] = useState('');
  const [sentimentResult, setSentimentResult] =
    useState<SentimentResult | null>(null);

  const handleAnalyzeSentiment = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = sentimentInput.trim();
    if (!trimmed) {
      setSentimentError('Please enter a sentence to inspect its sentiment polarity.');
      setSentimentResult(null);
      return;
    }
    setSentimentError('');
    playSound('success');
    setSentimentResult(analyzeSentimentDemo(trimmed));
  };

  const handleResetSentiment = () => {
    playSound('click');
    setSentimentInput('');
    setSentimentError('');
    setSentimentResult(null);
  };

  // --- B. Tic Tac Toe by NEXUS State ---
  const [board, setBoard] = useState<BoardState>(() => createEmptyBoard());
  const [difficulty, setDifficulty] = useState<AIDifficulty>('unbeatable');
  const [aiNote, setAiNote] = useState(
    'You play as X. Select any square to challenge NEXUS AI.',
  );
  const [scores, setScores] = useState({ player: 0, ai: 0, draws: 0 });
  const evaluation = evaluateBoard(board);

  const handleCellClick = (index: number) => {
    if (board[index] !== null || evaluation.winner !== null) return;
    playSound('click');

    const nextBoard = [...board];
    nextBoard[index] = 'X';
    const afterHuman = evaluateBoard(nextBoard);

    if (afterHuman.winner === 'X') {
      setBoard(nextBoard);
      setScores((s) => ({ ...s, player: s.player + 1 }));
      setAiNote('You won this round! Clean tactical sequence.');
      playSound('success');
      return;
    }
    if (afterHuman.winner === 'draw') {
      setBoard(nextBoard);
      setScores((s) => ({ ...s, draws: s.draws + 1 }));
      setAiNote('Draw game — balanced play across all squares.');
      return;
    }

    const aiDecision = chooseAIMove(nextBoard, difficulty, 'O');
    if (aiDecision) {
      nextBoard[aiDecision.index] = 'O';
      const afterAI = evaluateBoard(nextBoard);
      setBoard(nextBoard);
      if (afterAI.winner === 'O') {
        setScores((s) => ({ ...s, ai: s.ai + 1 }));
        setAiNote(`NEXUS AI wins — ${aiDecision.reason}`);
      } else if (afterAI.winner === 'draw') {
        setScores((s) => ({ ...s, draws: s.draws + 1 }));
        setAiNote(`Draw — ${aiDecision.reason}`);
      } else {
        setAiNote(`NEXUS AI played cell ${aiDecision.index + 1}: ${aiDecision.reason}`);
      }
    } else {
      setBoard(nextBoard);
    }
  };

  const handleResetGame = (nextDiff?: AIDifficulty) => {
    playSound('click');
    if (nextDiff) setDifficulty(nextDiff);
    setBoard(createEmptyBoard());
    setAiNote(
      `New round (${nextDiff ?? difficulty} mode). You play as X.`,
    );
  };

  // --- C. NEXUS Concept Explorer State ---
  const [selectedModuleId, setSelectedModuleId] = useState<string>(
    NEXUS_MODULES[0].id,
  );
  const [moduleFilter, setModuleFilter] = useState<
    'All' | 'Implemented Concept' | 'Planned Capability'
  >('All');

  const visibleModules = NEXUS_MODULES.filter((m) =>
    moduleFilter === 'All' ? true : m.status === moduleFilter,
  );
  const activeModule =
    NEXUS_MODULES.find((m) => m.id === selectedModuleId) ?? NEXUS_MODULES[0];

  const tabs: { id: PlaygroundTab; label: string; icon: typeof Gamepad2 }[] = [
    { id: 'tictactoe', label: 'Tic Tac Toe by NEXUS', icon: Gamepad2 },
    { id: 'sentiment', label: 'Sentiment Analysis Demo', icon: Brain },
    { id: 'nexus', label: 'NEXUS Concept Explorer', icon: Cpu },
  ];

  return (
    <section
      id="playground"
      aria-labelledby="playground-heading"
      className="relative border-b border-slate-200/80 py-20 lg:py-28 dark:border-[#91A7C5]/12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono-code text-xs font-medium text-[#0072D6] dark:text-[#00C8FF]">
              05. Project Playground — Live Experimentation Lab
            </p>
            <h2
              id="playground-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl dark:text-[#F0F8FF]"
            >
              Interactive Experimentation Area
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose interactive playground"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5 dark:border-[#91A7C5]/20 dark:bg-[#071426]"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activePlaygroundTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => {
                    playSound('click');
                    setActivePlaygroundTab(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0072D6] text-white dark:bg-[#008CFF]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#91A7C5] dark:hover:text-[#F0F8FF]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PLAYGROUND A: SENTIMENT ANALYSIS DEMO */}
        {activePlaygroundTab === 'sentiment' && (
          <div
            role="tabpanel"
            aria-label="Sentiment Analysis Playground"
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
              <div className="flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50/80 p-3.5 text-xs text-sky-900 dark:border-[#00C8FF]/30 dark:bg-[#008CFF]/10 dark:text-[#00F0FF]">
                <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Transparent Demonstration Notice:</strong> This
                  playground runs a disclosed local illustrative lexicon
                  classifier in your browser—not a trained machine learning
                  model. The real Sentiment Analysis ML project is newly started.
                </p>
              </div>

              <form onSubmit={handleAnalyzeSentiment} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="sentiment-textarea"
                    className="block text-sm font-semibold text-slate-900 dark:text-[#F0F8FF]"
                  >
                    Enter a sentence to analyze
                  </label>
                  <textarea
                    id="sentiment-textarea"
                    rows={4}
                    value={sentimentInput}
                    onChange={(e) => {
                      setSentimentInput(e.target.value);
                      if (sentimentError) setSentimentError('');
                    }}
                    placeholder="Type a sentence, e.g. 'This portfolio feels genuinely inspiring and thoughtful.'"
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0072D6] focus:outline-none dark:border-[#91A7C5]/25 dark:bg-[#030712] dark:text-[#F0F8FF] dark:placeholder:text-[#6F89AB] dark:focus:border-[#00C8FF]"
                  />
                  {sentimentError && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
                    >
                      {sentimentError}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0072D6] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF] dark:hover:bg-[#0074D6]"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Analyze Sentiment</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetSentiment}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-[#91A7C5]/25 dark:text-[#91A7C5] dark:hover:bg-white/5"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>
              </form>

              <div className="mt-6 border-t border-slate-200 pt-4 dark:border-[#91A7C5]/15">
                <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                  Sample sentences to try
                </p>
                <div className="mt-2.5 flex flex-col gap-2">
                  {SAMPLE_SENTENCES.map((sample) => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => {
                        setSentimentInput(sample);
                        setSentimentError('');
                        playSound('click');
                        setSentimentResult(analyzeSentimentDemo(sample));
                      }}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs text-slate-700 transition-colors hover:border-[#0072D6] dark:border-[#91A7C5]/15 dark:bg-[#030712] dark:text-[#91A7C5] dark:hover:border-[#00C8FF] dark:hover:text-[#F0F8FF]"
                    >
                      &ldquo;{sample}&rdquo;
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Sentiment Output Panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
              {!sentimentResult ? (
                <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
                  <Brain
                    className="h-10 w-10 text-slate-300 dark:text-[#6F89AB]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-[#F0F8FF]">
                    Ready for Illustrative Polarity Check
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-[#91A7C5]">
                    Enter any sentence or select a sample prompt to inspect
                    matched lexicon weights, negation flips, and polarity output.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                      Illustrative Demonstration Output
                    </p>
                    <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm italic text-slate-800 dark:border-[#91A7C5]/15 dark:bg-[#030712] dark:text-[#F0F8FF]">
                      &ldquo;{sentimentResult.input}&rdquo;
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#91A7C5]/15 dark:bg-[#030712]">
                      <p className="text-xs text-slate-500 dark:text-[#6F89AB]">
                        Predicted Sentiment
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-[#00F0FF]">
                        {sentimentResult.label}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#91A7C5]/15 dark:bg-[#030712]">
                      <p className="text-xs text-slate-500 dark:text-[#6F89AB]">
                        Polarity Index
                      </p>
                      <p className="mt-1 font-mono-code text-xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                        {sentimentResult.polarity >= 0 ? '+' : ''}
                        {sentimentResult.polarity.toFixed(2)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#91A7C5]/15 dark:bg-[#030712]">
                      <p className="text-xs text-slate-500 dark:text-[#6F89AB]">
                        Lexical Confidence
                      </p>
                      <p className="mt-1 font-mono-code text-xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                        {sentimentResult.lexicalConfidence !== null
                          ? `${Math.round(sentimentResult.lexicalConfidence * 100)}%`
                          : 'N/A'}
                      </p>
                    </div>
                  </div>

                  {/* Polarity Spectrum Bar */}
                  <div>
                    <div className="flex justify-between font-mono-code text-xs text-slate-500 dark:text-[#6F89AB]">
                      <span>Negative (-1.0)</span>
                      <span>Neutral (0.0)</span>
                      <span>Positive (+1.0)</span>
                    </div>
                    <div className="relative mt-2 h-3 w-full rounded-full bg-slate-200 dark:bg-[#030712]">
                      <div
                        className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-slate-400 dark:bg-[#6F89AB]"
                        aria-hidden="true"
                      />
                      <div
                        className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#0072D6] shadow dark:border-[#071426] dark:bg-[#00F0FF]"
                        style={{
                          left: `${((sentimentResult.polarity + 1) / 2) * 100}%`,
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                      Output Explanation
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                      {sentimentResult.explanation}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* PLAYGROUND B: TIC TAC TOE BY NEXUS */}
        {activePlaygroundTab === 'tictactoe' && (
          <div
            role="tabpanel"
            aria-label="Tic Tac Toe by NEXUS Playground"
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 sm:p-8 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
              <div className="mb-5 flex w-full max-w-[320px] items-center justify-between text-xs font-mono-code">
                <span className="text-[#0072D6] dark:text-[#00F0FF]">
                  You (X): {scores.player}
                </span>
                <span className="text-slate-500 dark:text-[#91A7C5]">
                  Draws: {scores.draws}
                </span>
                <span className="text-sky-700 dark:text-[#00C8FF]">
                  NEXUS (O): {scores.ai}
                </span>
              </div>

              <div
                role="grid"
                aria-label="Tic Tac Toe game board"
                className="grid w-full max-w-[320px] grid-cols-3 gap-2.5"
              >
                {board.map((cell, idx) => {
                  const isWinCell = evaluation.line?.includes(idx) ?? false;
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={cell !== null || evaluation.winner !== null}
                      onClick={() => handleCellClick(idx)}
                      aria-label={`Board square ${idx + 1}${cell ? `, marked ${cell}` : ', empty'}`}
                      className={`flex aspect-square items-center justify-center rounded-xl border font-orbitron text-3xl font-bold transition-all ${
                        isWinCell
                          ? 'border-[#0072D6] bg-[#0072D6]/15 text-[#0072D6] dark:border-[#00F0FF] dark:bg-[#008CFF]/25 dark:text-[#00F0FF]'
                          : cell === 'X'
                            ? 'border-slate-300 bg-slate-50 text-[#0072D6] dark:border-[#00C8FF]/35 dark:bg-[#030712] dark:text-[#00F0FF]'
                            : cell === 'O'
                              ? 'border-slate-300 bg-slate-50 text-sky-700 dark:border-[#008CFF]/35 dark:bg-[#030712] dark:text-[#008CFF]'
                              : 'border-slate-200 bg-slate-50 hover:border-[#0072D6] hover:bg-sky-50/70 dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:hover:border-[#00C8FF] dark:hover:bg-[#0B1D36]'
                      }`}
                    >
                      {cell}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => handleResetGame()}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0072D6] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#005EB3] dark:bg-[#008CFF] dark:hover:bg-[#0074D6]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>New Round</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-6 sm:p-8 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
              <div>
                <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                  Live Playable Build · Project 02
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                  Tic Tac Toe by NEXUS
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#91A7C5]">
                  Challenge the embedded AI opponent directly in your browser.
                  Switch between Casual, Strategic, and Unbeatable Minimax
                  search modes.
                </p>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    AI Opponent Mode
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(['easy', 'medium', 'unbeatable'] as AIDifficulty[]).map(
                      (mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => handleResetGame(mode)}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition-colors ${
                            difficulty === mode
                              ? 'border-[#0072D6] bg-[#0072D6] text-white dark:border-[#00C8FF] dark:bg-[#008CFF]'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0072D6] dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#91A7C5]'
                          }`}
                        >
                          {mode}
                        </button>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#00C8FF]/20 dark:bg-[#030712]">
                  <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                    Match Status
                  </p>
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-1.5 text-sm font-medium text-slate-900 dark:text-[#F0F8FF]"
                  >
                    {aiNote}
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-4 font-mono-code text-xs text-slate-500 dark:border-[#91A7C5]/15 dark:text-[#6F89AB]">
                Engine: Deterministic Minimax evaluation tree + immediate win/block heuristic
              </p>
            </div>
          </div>
        )}

        {/* PLAYGROUND C: NEXUS CONCEPT EXPLORER */}
        {activePlaygroundTab === 'nexus' && (
          <div
            role="tabpanel"
            aria-label="NEXUS Concept Explorer Playground"
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                    Architecture Map · Implemented vs. Planned
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                    NEXUS Modular Blueprint
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      'All',
                      'Implemented Concept',
                      'Planned Capability',
                    ] as const
                  ).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setModuleFilter(f);
                      }}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        moduleFilter === f
                          ? 'bg-[#0072D6] text-white dark:bg-[#008CFF]'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-[#91A7C5]/20 dark:bg-[#030712] dark:text-[#91A7C5]'
                      }`}
                    >
                      {f === 'All' ? 'All Modules' : f}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visibleModules.map((mod) => {
                  const selected = mod.id === activeModule.id;
                  const isConcept = mod.status === 'Implemented Concept';
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setSelectedModuleId(mod.id);
                      }}
                      className={`rounded-xl border p-4 text-left transition-all ${
                        selected
                          ? 'border-[#0072D6] bg-[#0072D6]/8 shadow-sm dark:border-[#00F0FF] dark:bg-[#008CFF]/15'
                          : 'border-slate-200 bg-slate-50 hover:border-[#0072D6]/50 dark:border-[#91A7C5]/18 dark:bg-[#030712] dark:hover:border-[#00C8FF]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono-code">
                        <span className="text-slate-500 dark:text-[#6F89AB]">
                          {mod.layer}
                        </span>
                        <span
                          className={
                            isConcept
                              ? 'font-semibold text-[#0072D6] dark:text-[#00F0FF]'
                              : 'text-amber-700 dark:text-amber-300'
                          }
                        >
                          {mod.status}
                        </span>
                      </div>
                      <p className="mt-2 font-display text-sm font-bold text-slate-950 dark:text-[#F0F8FF]">
                        {mod.name}
                      </p>
                      <p className="mt-1 font-mono-code text-[11px] text-slate-500 dark:text-[#91A7C5]">
                        {mod.tech}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5 dark:border-[#00C8FF]/22 dark:bg-[#071426]">
              <div>
                <p className="font-mono-code text-xs text-[#0072D6] dark:text-[#00C8FF]">
                  {activeModule.layer} Layer · {activeModule.status}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-950 dark:text-[#F0F8FF]">
                  {activeModule.name}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-[#91A7C5]">
                  {activeModule.description}
                </p>

                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-[#91A7C5]/15 dark:bg-[#030712]">
                  <p className="text-xs font-semibold text-slate-500 dark:text-[#6F89AB]">
                    Technologies Explored
                  </p>
                  <p className="mt-1 font-mono-code text-sm text-slate-900 dark:text-[#F0F8FF]">
                    {activeModule.tech}
                  </p>
                </div>
              </div>

              <p className="mt-6 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500 dark:border-[#91A7C5]/15 dark:text-[#6F89AB]">
                Status labels distinguish early implemented desktop concepts
                from planned capabilities in the NEXUS AI roadmap.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
