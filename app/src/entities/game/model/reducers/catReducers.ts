import type { PayloadAction } from '@reduxjs/toolkit';
import type { GameState } from '../types';
import { checkAnswer } from '../../../../shared/lib/validation';

export const selectCatRecipient = (state: GameState, action: PayloadAction<string>) => {
  if (state.phase !== 'cat' || !state.questionState) return;
  state.questionState.catRecipientId = action.payload;
};

export const placeCatBet = (state: GameState, action: PayloadAction<number>) => {
  if (state.phase !== 'cat' || !state.questionState) return;
  state.questionState.catBet = action.payload;
};

export const submitCatAnswer = (state: GameState, action: PayloadAction<string>) => {
  if (state.phase !== 'cat' || !state.questionState) return;

  const recipientId = state.questionState.catRecipientId;
  const player = state.players.find(p => p.id === recipientId);
  const bet = state.questionState.catBet || 0;

  if (!player || !state.questionState.currentQuestion) return;

  const correct = checkAnswer(action.payload, state.questionState.currentQuestion.answer);

  if (correct) {
    state.gameStats.correctAnswers[player.id] = (state.gameStats.correctAnswers[player.id] ?? 0) + 1;
  } else {
    state.gameStats.wrongAnswers[player.id] = (state.gameStats.wrongAnswers[player.id] ?? 0) + 1;
  }

  player.score += correct ? bet : -bet;
  state.currentPlayerId = recipientId || null;
  state.questionState = null;
  state.phase = state.currentRound === 1 ? 'round1' : 'round2';
  state.players.forEach(p => p.attemptedCurrentQuestion = false);
};
