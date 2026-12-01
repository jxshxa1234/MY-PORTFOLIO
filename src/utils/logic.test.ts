import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSentimentDemo } from './sentimentClassifier';
import { chooseAIMove, createEmptyBoard, evaluateBoard } from './ticTacToeAI';
import { executeTerminalCommand, getTerminalSuggestions } from './terminalEngine';
import { searchPortfolio } from './globalSearch';

test('sentiment classifier detects positive, negative, negated, and neutral sentences honestly', () => {
  const pos = analyzeSentimentDemo('This interface is genuinely brilliant and responsive!');
  assert.equal(pos.label, 'Positive');
  assert.equal(pos.isDemonstration, true);
  assert.ok(pos.polarity > 0.5);
  assert.ok(pos.lexicalConfidence !== null && pos.lexicalConfidence > 0.5);

  const neg = analyzeSentimentDemo('The app was slow and frustrating with broken controls.');
  assert.equal(neg.label, 'Negative');
  assert.ok(neg.polarity < -0.5);

  const negated = analyzeSentimentDemo('This build is not good at all.');
  assert.equal(negated.label, 'Negative');
  assert.equal(negated.matchedTokens[0]?.negated, true);

  const neutral = analyzeSentimentDemo('The table sits beside the window.');
  assert.equal(neutral.label, 'Neutral');
  assert.equal(neutral.lexicalConfidence, null);
});

test('tic tac toe AI detects wins, blocks threats, and plays optimally in unbeatable mode', () => {
  const board = createEmptyBoard();
  board[0] = 'X';
  board[1] = 'X';
  const block = chooseAIMove(board, 'unbeatable', 'O');
  assert.ok(block !== null);
  assert.equal(block.index, 2);

  const winBoard = createEmptyBoard();
  winBoard[3] = 'O';
  winBoard[4] = 'O';
  winBoard[0] = 'X';
  const winMove = chooseAIMove(winBoard, 'medium', 'O');
  assert.ok(winMove !== null);
  assert.equal(winMove.index, 5);

  winBoard[5] = 'O';
  const evalResult = evaluateBoard(winBoard);
  assert.equal(evalResult.winner, 'O');
  assert.deepEqual(evalResult.line, [3, 4, 5]);
});

test('portfolio terminal returns accurate info, blocks arbitrary OS commands, and autocompletes', () => {
  const help = executeTerminalCommand('help');
  assert.ok(help.lines.some((l) => l.includes('projects')));

  const edu = executeTerminalCommand('education');
  assert.equal(edu.navigateTo, 'education');
  assert.ok(edu.lines.some((l) => l.includes('2030')));

  const nexus = executeTerminalCommand('nexus');
  assert.equal(nexus.openProjectId, 'nexus-ai');

  const blocked = executeTerminalCommand('rm -rf /');
  assert.equal(blocked.tone, 'error');
  assert.ok(blocked.lines.some((l) => l.includes('OS commands are disabled')));

  const suggestions = getTerminalSuggestions('pr');
  assert.deepEqual(suggestions, ['projects']);
});

test('global search finds projects, skills, education, and AVENIQ vision', () => {
  const paypilot = searchPortfolio('PayPilot');
  assert.ok(paypilot.some((r) => r.id === 'proj-paypilot-ai'));

  const python = searchPortfolio('Python');
  assert.ok(python.some((r) => r.id === 'skill-python'));

  const aveniq = searchPortfolio('AVENIQ');
  assert.ok(aveniq.some((r) => r.id === 'vision-aveniq'));

  const empty = searchPortfolio('xyznonexistenttoken999');
  assert.equal(empty.length, 0);
});
