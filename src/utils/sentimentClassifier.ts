export type SentimentLabel = 'Positive' | 'Negative' | 'Neutral' | 'Mixed';

export interface TokenAnalysis {
  word: string;
  weight: number;
  negated: boolean;
  intensified: boolean;
}

export interface SentimentResult {
  input: string;
  label: SentimentLabel;
  /** Polarity score normalized roughly to [-1, 1] */
  polarity: number;
  /** Only populated when matched lexical tokens provide a computable coverage ratio */
  lexicalConfidence: number | null;
  matchedTokens: TokenAnalysis[];
  explanation: string;
  isDemonstration: true;
}

const POSITIVE_LEXICON: Record<string, number> = {
  amazing: 0.9,
  awesome: 0.9,
  brilliant: 0.9,
  clean: 0.5,
  clear: 0.45,
  creative: 0.65,
  delightful: 0.85,
  effective: 0.6,
  elegant: 0.75,
  enjoy: 0.65,
  enjoyable: 0.7,
  excellent: 0.95,
  excited: 0.75,
  exciting: 0.75,
  fantastic: 0.9,
  fast: 0.45,
  friendly: 0.6,
  future: 0.25,
  good: 0.6,
  great: 0.85,
  happy: 0.8,
  helpful: 0.7,
  impressive: 0.85,
  innovative: 0.75,
  inspiring: 0.8,
  intelligent: 0.65,
  interesting: 0.55,
  intuitive: 0.7,
  love: 0.95,
  loved: 0.9,
  loving: 0.85,
  meaningful: 0.65,
  nice: 0.55,
  outstanding: 0.95,
  passionate: 0.75,
  polished: 0.7,
  positive: 0.7,
  powerful: 0.65,
  practical: 0.5,
  promising: 0.65,
  reliable: 0.7,
  remarkable: 0.85,
  responsive: 0.6,
  seamless: 0.75,
  smart: 0.6,
  smooth: 0.6,
  solid: 0.55,
  strong: 0.55,
  superb: 0.9,
  thoughtful: 0.65,
  useful: 0.65,
  wonderful: 0.9,
};

const NEGATIVE_LEXICON: Record<string, number> = {
  annoying: -0.75,
  awful: -0.95,
  bad: -0.7,
  boring: -0.65,
  broken: -0.85,
  buggy: -0.75,
  clunky: -0.65,
  cluttered: -0.6,
  confusing: -0.7,
  crash: -0.85,
  crashed: -0.85,
  difficult: -0.45,
  disappointed: -0.8,
  disappointing: -0.8,
  dreadful: -0.9,
  error: -0.5,
  fail: -0.75,
  failed: -0.8,
  failure: -0.85,
  frustrating: -0.8,
  frustration: -0.75,
  glitchy: -0.7,
  hard: -0.35,
  hate: -0.95,
  hated: -0.9,
  horrible: -0.95,
  incomplete: -0.45,
  laggy: -0.65,
  messy: -0.6,
  negative: -0.7,
  painful: -0.75,
  poor: -0.75,
  problem: -0.45,
  sad: -0.75,
  slow: -0.55,
  stuck: -0.5,
  terrible: -0.95,
  ugly: -0.7,
  unclear: -0.55,
  unhelpful: -0.7,
  unusable: -0.9,
  weak: -0.55,
  worse: -0.8,
  worst: -0.95,
  wrong: -0.6,
};

const NEGATIONS = new Set([
  'not',
  'no',
  'never',
  'neither',
  'nor',
  "don't",
  "doesn't",
  "didn't",
  "isn't",
  "aren't",
  "wasn't",
  "weren't",
  "can't",
  "cannot",
  "won't",
  'hardly',
  'barely',
]);

const INTENSIFIERS = new Set([
  'very',
  'extremely',
  'really',
  'truly',
  'incredibly',
  'super',
  'so',
  'deeply',
  'remarkably',
  'genuinely',
  'totally',
]);

/**
 * Local illustrative lexicon classifier for the Sentiment Analysis Playground.
 * Explicitly labeled as a demonstration — not a trained machine learning model.
 */
export function analyzeSentimentDemo(rawText: string): SentimentResult {
  const input = rawText.trim();
  const tokens = input
    .toLowerCase()
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const matchedTokens: TokenAnalysis[] = [];
  let positiveSum = 0;
  let negativeSum = 0;

  for (let i = 0; i < tokens.length; i++) {
    const word = tokens[i];
    const baseWeight =
      POSITIVE_LEXICON[word] ?? NEGATIVE_LEXICON[word] ?? 0;

    if (baseWeight === 0) continue;

    const prev1 = i >= 1 ? tokens[i - 1] : '';
    const prev2 = i >= 2 ? tokens[i - 2] : '';

    const negated = NEGATIONS.has(prev1) || NEGATIONS.has(prev2);
    const intensified = INTENSIFIERS.has(prev1) || INTENSIFIERS.has(prev2);

    let weight = baseWeight;
    if (intensified) weight *= 1.3;
    if (negated) weight *= -0.85;

    weight = Math.max(-1, Math.min(1, Number(weight.toFixed(2))));

    matchedTokens.push({ word, weight, negated, intensified });
    if (weight > 0) positiveSum += weight;
    else negativeSum += Math.abs(weight);
  }

  const totalSignal = positiveSum + negativeSum;
  const netScore = positiveSum - negativeSum;

  let polarity = 0;
  if (totalSignal > 0) {
    polarity = Number((netScore / Math.max(totalSignal, 1)).toFixed(2));
  }

  let label: SentimentLabel = 'Neutral';
  if (matchedTokens.length === 0) {
    label = 'Neutral';
  } else if (positiveSum > 0.35 && negativeSum > 0.35 && Math.abs(polarity) < 0.3) {
    label = 'Mixed';
  } else if (polarity >= 0.15) {
    label = 'Positive';
  } else if (polarity <= -0.15) {
    label = 'Negative';
  } else {
    label = 'Neutral';
  }

  // Only provide lexical confidence when signal tokens were actually matched
  const lexicalConfidence =
    matchedTokens.length === 0
      ? null
      : Number(
          Math.min(
            0.95,
            0.45 +
              (Math.abs(netScore) / Math.max(totalSignal, 1)) * 0.35 +
              Math.min(matchedTokens.length, 4) * 0.04,
          ).toFixed(2),
        );

  let explanation: string;
  if (matchedTokens.length === 0) {
    explanation =
      'No sentiment-bearing lexicon terms were matched in this illustrative local check, so the sentence is classified as Neutral without a calculated confidence score.';
  } else {
    const tokenSummary = matchedTokens
      .map((t) => {
        const mods: string[] = [];
        if (t.negated) mods.push('negated');
        if (t.intensified) mods.push('intensified');
        const modText = mods.length > 0 ? ` (${mods.join(', ')})` : '';
        const sign = t.weight > 0 ? '+' : '';
        return `"${t.word}"${modText} [${sign}${t.weight.toFixed(2)}]`;
      })
      .join(', ');

    explanation = `Local illustrative lexicon check matched ${matchedTokens.length} signal term${
      matchedTokens.length === 1 ? '' : 's'
    }: ${tokenSummary}. Net polarity index is ${polarity >= 0 ? '+' : ''}${polarity.toFixed(
      2,
    )}, yielding a ${label} demonstration classification.`;
  }

  return {
    input,
    label,
    polarity,
    lexicalConfidence,
    matchedTokens,
    explanation,
    isDemonstration: true,
  };
}
