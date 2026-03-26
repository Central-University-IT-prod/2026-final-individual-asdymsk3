import type { PayloadAction } from '@reduxjs/toolkit';
import type { GameState } from '../types';
import { round1Board, round2Board } from '../data';

export const setupPlayers = (
  state: GameState,
  action: PayloadAction<Array<{ name: string; key: string; avatar?: string; avatarFrame?: string; avatarBg?: string }>>
) => {
  state.players = action.payload.map((p, idx) => ({
    id: `player-${idx}`,
    name: p.name,
    key: p.key,
    avatar: p.avatar,
    avatarFrame: p.avatarFrame,
    avatarBg: p.avatarBg,
    score: 0,
  }));
  state.round1Board = round1Board;
  state.round2Board = round2Board;
  state.currentPlayerId = state.players[0]?.id || null;
};

export const startRound = (state: GameState, action: PayloadAction<1 | 2>) => {
  const round = action.payload;
  state.phase = round === 1 ? 'round1' : 'round2';
  state.currentRound = round;

  if (round === 2) {
    const lowestScorePlayer = [...state.players].sort((a, b) => a.score - b.score)[0];
    state.currentPlayerId = lowestScorePlayer?.id || state.players[0].id;
  }

  state.players.forEach(p => p.attemptedCurrentQuestion = false);
};
