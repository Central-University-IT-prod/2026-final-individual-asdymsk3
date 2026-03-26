import type { PayloadAction } from '@reduxjs/toolkit';
import type { GameState, QuestionState } from '../types';
import { checkAnswer } from '../../../../shared/lib/validation';

function getActiveBidders(qs: QuestionState): string[] {
  const order = qs.auctionBettingOrder || [];
  const passed = qs.auctionPassed || {};
  return order.filter(id => !passed[id]);
}

export function autoFinalizeAuction(state: GameState): void {
  const qs = state.questionState;
  if (!qs) return;

  const winnerId = qs.auctionHighestBettorId;
  if (winnerId) {
    qs.auctionWinnerId = winnerId;
    qs.answeringPlayerId = winnerId;
  } else {
    const lastPlayer = getActiveBidders(qs)[0];
    if (lastPlayer) {
      const questionValue = qs.currentQuestion?.value || 0;
      if (!qs.auctionBets) qs.auctionBets = {};
      qs.auctionBets[lastPlayer] = questionValue;
      qs.auctionHighestBet = questionValue;
      qs.auctionHighestBettorId = lastPlayer;
      qs.auctionWinnerId = lastPlayer;
      qs.answeringPlayerId = lastPlayer;
    }
  }
}

export function advanceAuctionTurn(state: GameState): void {
  const qs = state.questionState;
  if (!qs) return;

  const activePlayers = getActiveBidders(qs);
  if (activePlayers.length <= 1) {
    autoFinalizeAuction(state);
    return;
  }

  if (qs.auctionVaBankId) {
    const allActiveBet = activePlayers.every(id => qs.auctionBets?.[id] !== undefined);
    if (allActiveBet) {
      autoFinalizeAuction(state);
      return;
    }
  }

  const order = qs.auctionBettingOrder || [];
  const passed = qs.auctionPassed || {};
  let nextIdx = ((qs.auctionCurrentBetterIndex ?? 0) + 1) % order.length;
  while (passed[order[nextIdx]]) {
    nextIdx = (nextIdx + 1) % order.length;
  }
  qs.auctionCurrentBetterIndex = nextIdx;
}

export const placeAuctionBet = (
  state: GameState,
  action: PayloadAction<{ playerId: string; bet: number }>
) => {
  if (state.phase !== 'auction' || !state.questionState) return;

  const qs = state.questionState;
  const { playerId, bet } = action.payload;
  const order = qs.auctionBettingOrder || [];
  const currentIdx = qs.auctionCurrentBetterIndex ?? 0;

  if (order[currentIdx] !== playerId) return;

  const questionValue = qs.currentQuestion?.value || 0;
  const player = state.players.find(p => p.id === playerId);
  if (!player) return;

  const highestBet = qs.auctionHighestBet ?? 0;
  const isVaBank = player.score > 0 ? bet >= player.score : bet >= questionValue;

  if (qs.auctionVaBankId && !isVaBank) return;
  if (bet < questionValue) return;
  if (!isVaBank && highestBet > 0 && bet <= highestBet) return;

  if (!qs.auctionBets) qs.auctionBets = {};
  qs.auctionBets[playerId] = bet;

  if (bet > highestBet) {
    qs.auctionHighestBet = bet;
    qs.auctionHighestBettorId = playerId;
  }

  if (isVaBank) {
    qs.auctionVaBankId = playerId;
  }

  advanceAuctionTurn(state);
};

export const passAuction = (state: GameState, action: PayloadAction<string>) => {
  if (state.phase !== 'auction' || !state.questionState) return;

  const qs = state.questionState;
  const playerId = action.payload;
  const order = qs.auctionBettingOrder || [];
  const currentIdx = qs.auctionCurrentBetterIndex ?? 0;

  if (order[currentIdx] !== playerId) return;

  if (!qs.auctionPassed) qs.auctionPassed = {};
  qs.auctionPassed[playerId] = true;

  advanceAuctionTurn(state);
};

export const finalizeAuction = (state: GameState) => {
  if (state.phase !== 'auction' || !state.questionState) return;
  autoFinalizeAuction(state);
};

export const submitAuctionAnswer = (state: GameState, action: PayloadAction<string>) => {
  if (state.phase !== 'auction' || !state.questionState) return;

  const winnerId = state.questionState.auctionWinnerId;
  const player = state.players.find(p => p.id === winnerId);
  const bet = state.questionState.auctionBets?.[winnerId || ''] || 0;

  if (!player || !state.questionState.currentQuestion) return;

  const correct = checkAnswer(action.payload, state.questionState.currentQuestion.answer);

  if (correct) {
    state.gameStats.correctAnswers[player.id] = (state.gameStats.correctAnswers[player.id] ?? 0) + 1;
  } else {
    state.gameStats.wrongAnswers[player.id] = (state.gameStats.wrongAnswers[player.id] ?? 0) + 1;
  }

  player.score += correct ? bet : -bet;
  state.currentPlayerId = winnerId || state.currentPlayerId;
  state.questionState = null;
  state.phase = state.currentRound === 1 ? 'round1' : 'round2';
  state.players.forEach(p => p.attemptedCurrentQuestion = false);
};
