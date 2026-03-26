import type { Language } from '../../../shared/lib/i18n';

export type GamePhase =
  | 'setup'
  | 'round1'
  | 'round1_complete'
  | 'round2'
  | 'question'
  | 'auction'
  | 'cat'
  | 'double'
  | 'final'
  | 'results';

export type QuestionType = 'regular' | 'cat' | 'auction' | 'double';

export interface Player {
  id: string;
  name: string;
  score: number;
  key: string;
  avatar?: string;
  avatarFrame?: string;
  avatarBg?: string;
  attemptedCurrentQuestion?: boolean;
}

export interface Question {
  id: string;
  text: TranslatedText;
  answer: string[];
  value: number;
  type: QuestionType;
  played?: boolean;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
}

export interface TranslatedText {
  en: string;
  ru: string;
}

export interface Topic {
  id: string;
  name: TranslatedText;
  questions: Question[];
}

export interface Board {
  topics: Topic[];
}

export interface QuestionState {
  currentQuestion: Question | null;
  currentTopic: TranslatedText | null;
  answeringPlayerId: string | null;
  timeRemaining: number;
  catRecipientId?: string;
  catBet?: number;
  auctionBets?: Record<string, number>;
  auctionWinnerId?: string;
  auctionBettingOrder?: string[];
  auctionCurrentBetterIndex?: number;
  auctionPassed?: Record<string, boolean>;
  auctionHighestBet?: number;
  auctionHighestBettorId?: string | null;
  auctionVaBankId?: string | null;
}

export interface FinalRoundState {
  topic: TranslatedText;
  question: Question;
  bets: Record<string, number>;
  answers: Record<string, string>;
  currentAnsweringPlayerId: string | null;
}

export interface GameState {
  phase: GamePhase;
  players: Player[];
  currentPlayerId: string | null;
  round1Board: Board | null;
  round2Board: Board | null;
  currentRound: 1 | 2 | null;
  questionState: QuestionState | null;
  finalRound: FinalRoundState | null;
  devMode: boolean;
  statsSaved: boolean;
  language: Language;
  voiceoverEnabled: boolean;
  hostMessage: string | null;
  pendingHostReaction: string | null;
  gameStats: {
    correctAnswers: Record<string, number>;
    wrongAnswers: Record<string, number>;
    buzzIns: Record<string, number>;
  };
}
