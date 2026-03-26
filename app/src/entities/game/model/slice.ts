import { createSlice } from '@reduxjs/toolkit';
import type { GameState } from './types';
import { loadLanguage } from '../../../shared/lib/i18n';
import * as setup from './reducers/setupReducers';
import * as question from './reducers/questionReducers';
import * as cat from './reducers/catReducers';
import * as auction from './reducers/auctionReducers';
import * as final from './reducers/finalReducers';
import * as misc from './reducers/miscReducers';

const initialState: GameState = {
  phase: 'setup',
  players: [],
  currentPlayerId: null,
  round1Board: null,
  round2Board: null,
  currentRound: null,
  questionState: null,
  finalRound: null,
  devMode: false,
  statsSaved: false,
  language: loadLanguage(),
  voiceoverEnabled: true,
  hostMessage: null,
  pendingHostReaction: null,
  gameStats: {
    correctAnswers: {},
    wrongAnswers: {},
    buzzIns: {},
  },
};

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setupPlayers: setup.setupPlayers,
    startRound: setup.startRound,
    selectQuestion: question.selectQuestion,
    buzzIn: question.buzzIn,
    submitAnswer: question.submitAnswer,
    closeQuestion: question.closeQuestion,
    selectCatRecipient: cat.selectCatRecipient,
    placeCatBet: cat.placeCatBet,
    submitCatAnswer: cat.submitCatAnswer,
    placeAuctionBet: auction.placeAuctionBet,
    passAuction: auction.passAuction,
    finalizeAuction: auction.finalizeAuction,
    submitAuctionAnswer: auction.submitAuctionAnswer,
    checkRoundComplete: final.checkRoundComplete,
    proceedToRound2: final.proceedToRound2,
    placeFinalBet: final.placeFinalBet,
    startFinalAnswer: final.startFinalAnswer,
    submitFinalAnswer: final.submitFinalAnswer,
    finalizeFinal: final.finalizeFinal,
    setLanguage: misc.setLanguage,
    toggleDevMode: misc.toggleDevMode,
    toggleVoiceover: misc.toggleVoiceover,
    setHostMessage: misc.setHostMessage,
    clearPendingHostReaction: misc.clearPendingHostReaction,
    updatePlayerScore: misc.updatePlayerScore,
    markStatsSaved: misc.markStatsSaved,
    skipPhase: misc.skipPhase,
    resetGame: () => initialState,
    loadState: misc.loadState,
  },
});

export const {
  setupPlayers,
  startRound,
  selectQuestion,
  buzzIn,
  submitAnswer,
  closeQuestion,
  selectCatRecipient,
  placeCatBet,
  submitCatAnswer,
  placeAuctionBet,
  passAuction,
  finalizeAuction,
  submitAuctionAnswer,
  checkRoundComplete,
  proceedToRound2,
  placeFinalBet,
  startFinalAnswer,
  submitFinalAnswer,
  finalizeFinal,
  setLanguage,
  toggleDevMode,
  toggleVoiceover,
  setHostMessage,
  clearPendingHostReaction,
  updatePlayerScore,
  markStatsSaved,
  skipPhase,
  resetGame,
  loadState,
} = gameSlice.actions;

export default gameSlice.reducer;
