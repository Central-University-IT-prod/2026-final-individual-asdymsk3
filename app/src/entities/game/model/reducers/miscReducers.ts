import type { PayloadAction } from '@reduxjs/toolkit';
import type { GameState } from '../types';
import type { Language } from '../../../../shared/lib/i18n';
import { finalQuestion } from '../data';

export const setLanguage = (state: GameState, action: PayloadAction<Language>) => {
  state.language = action.payload;
};

export const toggleDevMode = (state: GameState) => {
  state.devMode = !state.devMode;
};

export const toggleVoiceover = (state: GameState) => {
  state.voiceoverEnabled = !state.voiceoverEnabled;
};

export const setHostMessage = (state: GameState, action: PayloadAction<string | null>) => {
  state.hostMessage = action.payload;
};

export const clearPendingHostReaction = (state: GameState) => {
  state.pendingHostReaction = null;
};

export const updatePlayerScore = (
  state: GameState,
  action: PayloadAction<{ playerId: string; score: number }>
) => {
  const player = state.players.find(p => p.id === action.payload.playerId);
  if (player) {
    player.score = action.payload.score;
  }
};

export const markStatsSaved = (state: GameState) => {
  state.statsSaved = true;
};

export const loadState = (state: GameState, action: PayloadAction<GameState>) => {
  return { ...action.payload, language: state.language };
};

export const skipPhase = (state: GameState) => {
  switch (state.phase) {
    case 'question':
    case 'double':
    case 'cat':
    case 'auction':
      state.questionState = null;
      state.phase = state.currentRound === 1 ? 'round1' : 'round2';
      state.players.forEach(p => { p.attemptedCurrentQuestion = false; });
      break;
    case 'round1':
      if (state.round1Board) {
        state.round1Board.topics.forEach(topic => {
          topic.questions.forEach(q => { q.played = true; });
        });
      }
      state.phase = 'round1_complete';
      break;
    case 'round1_complete': {
      state.phase = 'round2';
      state.currentRound = 2;
      const lowestScorePlayer = [...state.players].sort((a, b) => a.score - b.score)[0];
      state.currentPlayerId = lowestScorePlayer?.id || state.players[0]?.id || null;
      state.players.forEach(p => { p.attemptedCurrentQuestion = false; });
      break;
    }
    case 'round2': {
      if (state.round2Board) {
        state.round2Board.topics.forEach(topic => {
          topic.questions.forEach(q => { q.played = true; });
        });
      }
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
      break;
    }
    case 'final':
      state.phase = 'results';
      break;
  }
};
