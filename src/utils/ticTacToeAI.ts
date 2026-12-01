export type PlayerMark = 'X' | 'O';
export type CellValue = PlayerMark | null;
export type BoardState = CellValue[];
export type AIDifficulty = 'easy' | 'medium' | 'unbeatable';

export interface WinEvaluation {
  winner: PlayerMark | 'draw' | null;
  line: number[] | null;
}

export const WINNING_LINES: readonly number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function createEmptyBoard(): BoardState {
  return Array<CellValue>(9).fill(null);
}

export function evaluateBoard(board: BoardState): WinEvaluation {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: 'draw', line: null };
  }
  return { winner: null, line: null };
}

function getAvailableMoves(board: BoardState): number[] {
  const moves: number[] = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === null) moves.push(i);
  }
  return moves;
}

function minimax(
  board: BoardState,
  depth: number,
  isMaximizing: boolean,
  aiMark: PlayerMark,
  humanMark: PlayerMark,
): number {
  const { winner } = evaluateBoard(board);
  if (winner === aiMark) return 10 - depth;
  if (winner === humanMark) return depth - 10;
  if (winner === 'draw') return 0;

  const moves = getAvailableMoves(board);

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (const move of moves) {
      board[move] = aiMark;
      const score = minimax(board, depth + 1, false, aiMark, humanMark);
      board[move] = null;
      if (score > bestScore) bestScore = score;
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (const move of moves) {
      board[move] = humanMark;
      const score = minimax(board, depth + 1, true, aiMark, humanMark);
      board[move] = null;
      if (score < bestScore) bestScore = score;
    }
    return bestScore;
  }
}

export interface AIMoveResult {
  index: number;
  reason: string;
}

export function chooseAIMove(
  board: BoardState,
  difficulty: AIDifficulty,
  aiMark: PlayerMark = 'O',
): AIMoveResult | null {
  const available = getAvailableMoves(board);
  if (available.length === 0) return null;

  const humanMark: PlayerMark = aiMark === 'O' ? 'X' : 'O';
  const copy = [...board];

  // Check immediate winning move (used in medium & unbeatable)
  if (difficulty !== 'easy') {
    for (const move of available) {
      copy[move] = aiMark;
      if (evaluateBoard(copy).winner === aiMark) {
        return { index: move, reason: 'Completed a winning three-in-a-row line.' };
      }
      copy[move] = null;
    }
    // Check immediate defensive block
    for (const move of available) {
      copy[move] = humanMark;
      if (evaluateBoard(copy).winner === humanMark) {
        return { index: move, reason: 'Blocked your immediate winning threat.' };
      }
      copy[move] = null;
    }
  }

  if (difficulty === 'easy') {
    const choice = available[Math.floor(Math.random() * available.length)];
    return { index: choice, reason: 'Selected an open cell (Casual mode).' };
  }

  if (difficulty === 'medium') {
    if (available.includes(4)) {
      return { index: 4, reason: 'Claimed center control.' };
    }
    const corners = [0, 2, 6, 8].filter((c) => available.includes(c));
    if (corners.length > 0) {
      const choice = corners[Math.floor(Math.random() * corners.length)];
      return { index: choice, reason: 'Secured a strategic corner position.' };
    }
    const choice = available[Math.floor(Math.random() * available.length)];
    return { index: choice, reason: 'Selected an available edge square.' };
  }

  // Unbeatable Minimax
  if (available.length === 9) {
    return { index: 4, reason: 'Opened with optimal center square.' };
  }

  let bestScore = -Infinity;
  let bestMove = available[0];
  for (const move of available) {
    copy[move] = aiMark;
    const score = minimax(copy, 0, false, aiMark, humanMark);
    copy[move] = null;
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  const reason =
    bestMove === 4
      ? 'Minimax selected optimal center control.'
      : [0, 2, 6, 8].includes(bestMove)
        ? 'Minimax secured an optimal corner fork/defense.'
        : 'Minimax balanced board symmetry to prevent a fork.';

  return { index: bestMove, reason };
}
