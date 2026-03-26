import type { PayloadAction } from '@reduxjs/toolkit';
import type { GameState } from '../types';
import { catTopics } from '../data';
import { checkAnswer } from '../../../../shared/lib/validation';

export const selectQuestion = (
  state: GameState,
  action: PayloadAction<{ topicId: string; questionId: string }>
) => {
  const board = state.currentRound === 1 ? state.round1Board : state.round2Board;
  if (!board) return;

  const topic = board.topics.find(t => t.id === action.payload.topicId);
  const question = topic?.questions.find(q => q.id === action.payload.questionId);

  if (!question || question.played) return;

  question.played = true;

  if (question.type === 'cat') {
    state.phase = 'cat';
    state.questionState = {
      currentQuestion: question,
      currentTopic: catTopics[Math.floor(Math.random() * catTopics.length)],
      answeringPlayerId: null,
      timeRemaining: 30,
    };
  } else if (question.type === 'auction') {
    state.phase = 'auction';
    const playerIds = state.players.map(p => p.id);
    const currentIdx = state.currentPlayerId ? playerIds.indexOf(state.currentPlayerId) : 0;
    const bettingOrder = [
      ...playerIds.slice(currentIdx + 1),
      ...playerIds.slice(0, currentIdx + 1),
    ];
    state.questionState = {
      currentQuestion: question,
      currentTopic: topic?.name || null,
      answeringPlayerId: null,
      timeRemaining: 0,
      auctionBets: {},
      auctionBettingOrder: bettingOrder,
      auctionCurrentBetterIndex: 0,
      auctionPassed: {},
      auctionHighestBet: 0,
      auctionHighestBettorId: null,
      auctionVaBankId: null,
    };
  } else if (question.type === 'double') {
    state.phase = 'double';
    state.questionState = {
      currentQuestion: question,
      currentTopic: topic?.name || null,
      answeringPlayerId: null,
      timeRemaining: 30,
    };
  } else {
    state.phase = 'question';
    state.questionState = {
      currentQuestion: question,
      currentTopic: topic?.name || null,
      answeringPlayerId: null,
      timeRemaining: 30,
    };
  }
};

export const buzzIn = (state: GameState, action: PayloadAction<string>) => {
  if ((state.phase !== 'question' && state.phase !== 'double') || !state.questionState) return;

  const player = state.players.find(p => p.id === action.payload);
  if (!player || player.attemptedCurrentQuestion) return;

  state.questionState.answeringPlayerId = action.payload;
  const pid = action.payload;
  state.gameStats.buzzIns[pid] = (state.gameStats.buzzIns[pid] ?? 0) + 1;
};

export const submitAnswer = (
  state: GameState,
  action: PayloadAction<{ playerId: string; answer: string }>
) => {
  if (!state.questionState?.currentQuestion) return;

  const player = state.players.find(p => p.id === action.payload.playerId);
  if (!player) return;

  player.attemptedCurrentQuestion = true;

  const correct = checkAnswer(action.payload.answer, state.questionState.currentQuestion.answer);
  const isDouble = state.questionState.currentQuestion.type === 'double';

  if (correct) {
    state.gameStats.correctAnswers[player.id] = (state.gameStats.correctAnswers[player.id] ?? 0) + 1;
  } else {
    state.gameStats.wrongAnswers[player.id] = (state.gameStats.wrongAnswers[player.id] ?? 0) + 1;
  }

  if (isDouble) {
    if (correct) {
      player.score = player.score * 2;
      state.pendingHostReaction = 'correctAnswer';
    } else {
      player.score = 0;
      state.pendingHostReaction = 'wrongAnswer';
    }
    state.currentPlayerId = player.id;
    state.questionState = null;
    state.phase = state.currentRound === 1 ? 'round1' : 'round2';
    state.players.forEach(p => p.attemptedCurrentQuestion = false);
  } else if (correct) {
    player.score += state.questionState.currentQuestion.value;
    state.currentPlayerId = player.id;
    state.questionState = null;
    state.phase = state.currentRound === 1 ? 'round1' : 'round2';
    state.players.forEach(p => p.attemptedCurrentQuestion = false);
    state.pendingHostReaction = 'correctAnswer';
  } else {
    player.score -= state.questionState.currentQuestion.value;
    state.questionState.answeringPlayerId = null;
    state.pendingHostReaction = 'wrongAnswer';

    const allAttempted = state.players.every(p => p.attemptedCurrentQuestion);
    if (allAttempted) {
      state.questionState = null;
      state.phase = state.currentRound === 1 ? 'round1' : 'round2';
      state.players.forEach(p => p.attemptedCurrentQuestion = false);
    }
  }
};

export const closeQuestion = (state: GameState) => {
  if (state.phase !== 'question' && state.phase !== 'double') return;
  state.questionState = null;
  state.phase = state.currentRound === 1 ? 'round1' : 'round2';
  state.players.forEach(p => p.attemptedCurrentQuestion = false);
  state.pendingHostReaction = 'timerExpired';
};
