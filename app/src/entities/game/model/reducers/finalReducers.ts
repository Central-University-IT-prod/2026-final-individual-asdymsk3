import type { PayloadAction } from '@reduxjs/toolkit';
import type { GameState } from '../types';
import { finalQuestion } from '../data';
import { checkAnswer } from '../../../../shared/lib/validation';

export const checkRoundComplete = (state: GameState) => {
  const board = state.currentRound === 1 ? state.round1Board : state.round2Board;
  if (!board) return;

  const allPlayed = board.topics.every(topic =>
    topic.questions.every(q => q.played)
  );

  if (allPlayed) {
    if (state.currentRound === 1) {
      state.phase = 'round1_complete';
    } else {
      const eligiblePlayers = state.players.filter(p => p.score > 0);
      if (eligiblePlayers.length > 0) {
        state.phase = 'final';
        state.finalRound = {
          topic: { en: 'Programming', ru: 'Программирование' },
          question: finalQuestion,
          bets: {},
          answers: {},
          currentAnsweringPlayerId: null,
        };
      } else {
        state.phase = 'results';
      }
    }
  }
};

export const proceedToRound2 = (state: GameState) => {
  if (state.phase !== 'round1_complete') return;
  state.phase = 'round2';
  state.currentRound = 2;
  const lowestScorePlayer = [...state.players].sort((a, b) => a.score - b.score)[0];
  state.currentPlayerId = lowestScorePlayer?.id || state.players[0].id;
  state.players.forEach(p => p.attemptedCurrentQuestion = false);
};

export const placeFinalBet = (
  state: GameState,
  action: PayloadAction<{ playerId: string; bet: number }>
) => {
  if (state.phase !== 'final' || !state.finalRound) return;
  state.finalRound.bets[action.payload.playerId] = action.payload.bet;
};

export const startFinalAnswer = (state: GameState, action: PayloadAction<string>) => {
  if (state.phase !== 'final' || !state.finalRound) return;
  state.finalRound.currentAnsweringPlayerId = action.payload;
};

export const submitFinalAnswer = (
  state: GameState,
  action: PayloadAction<{ playerId: string; answer: string }>
) => {
  if (state.phase !== 'final' || !state.finalRound) return;
  state.finalRound.answers[action.payload.playerId] = action.payload.answer;
  state.finalRound.currentAnsweringPlayerId = null;
};

export const finalizeFinal = (state: GameState) => {
  if (state.phase !== 'final' || !state.finalRound) return;

  Object.entries(state.finalRound.answers).forEach(([playerId, answer]) => {
    const player = state.players.find(p => p.id === playerId);
    const bet = state.finalRound!.bets[playerId] || 0;

    if (player) {
      const correct = checkAnswer(answer, state.finalRound!.question.answer);
      player.score += correct ? bet : -bet;
    }
  });

  state.phase = 'results';
};
