import { useState, useEffect } from 'react';
import type { Player, Question, FinalRoundState } from '../../../entities/game/model/types';
import { type useTranslation, type Language } from '../../../shared/lib/i18n';
import { useTimer } from '../../../shared/lib/timer';
import { soundManager } from '../../../shared/lib/sounds';
import { speak, stopSpeech } from '../../../shared/lib/voiceover';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { QuestionMedia } from '../../../shared/ui/QuestionMedia';
import { Timer, Check } from 'lucide-react';

interface FinalAnswerPhaseProps {
  eligiblePlayers: Player[];
  finalRound: FinalRoundState;
  question: Question;
  language: Language;
  voiceoverEnabled: boolean;
  devMode: boolean;
  t: ReturnType<typeof useTranslation>;
  onStartAnswer: (playerId: string) => void;
  onSubmitAnswer: (playerId: string, answer: string) => void;
}

export const FinalAnswerPhase = ({
  eligiblePlayers, finalRound, question, language, voiceoverEnabled, devMode,
  t, onStartAnswer, onSubmitAnswer,
}: FinalAnswerPhaseProps) => {
  const [answer, setAnswer] = useState('');
  const currentAnswering = eligiblePlayers.find(p => p.id === finalRound.currentAnsweringPlayerId);
  const { timeRemaining, isExpired } = useTimer(60, !!currentAnswering);

  useEffect(() => {
    if (currentAnswering && voiceoverEnabled) {
      speak(question.text[language], language);
    }
    return () => stopSpeech();
  }, [currentAnswering?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isExpired && currentAnswering) {
      soundManager.timerExpired();
      onSubmitAnswer(currentAnswering.id, '');
      setAnswer('');
    }
  }, [isExpired, currentAnswering]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (timeRemaining === 5 && currentAnswering) soundManager.timerWarning();
  }, [timeRemaining, currentAnswering]);

  const handleSubmit = () => {
    if (!currentAnswering || !answer.trim()) return;
    onSubmitAnswer(currentAnswering.id, answer);
    setAnswer('');
  };

  if (currentAnswering) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div className="text-xl">
            <span className="text-yellow-400 font-bold">{currentAnswering.name}</span> {t('isAnswering')}
          </div>
          <div className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xl transition-all ${
            timeRemaining <= 5 ? 'bg-red-600 animate-pulse' : timeRemaining <= 10 ? 'bg-yellow-600' : 'bg-gray-700'
          }`}>
            <Timer size={18} />
            {timeRemaining}s
          </div>
        </div>
        <QuestionMedia question={question} />
        <Card padding="lg" className="mb-6 border border-gray-700">
          <div className="text-3xl leading-relaxed">{question.text[language]}</div>
        </Card>
        <Card padding="lg" className="mb-6">
          <div className="mb-4 text-xl text-gray-400">
            {t('bet')}: <span className="text-yellow-400 font-semibold">{finalRound.bets[currentAnswering.id]} {t('points')}</span>
          </div>
          <div className="flex gap-4">
            <input
              type="text" value={answer} onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder={t('typeAnswer')}
              className="flex-1 px-6 py-4 bg-gray-900 border-2 border-yellow-500 rounded-lg text-xl focus:border-yellow-400 focus:ring-4 focus:ring-yellow-500/20 transition-all"
              autoFocus
            />
            <Button onClick={handleSubmit} variant="success" size="lg" className="min-w-[10rem]">
              {t('submitAnswer')}
            </Button>
          </div>
          {devMode && (
            <div className="mt-4 px-4 py-2 bg-green-900/20 border border-green-700/40 rounded-lg">
              <span className="text-sm text-gray-400">{t('correctAnswer')}: </span>
              <span className="text-green-400 font-semibold">{question.answer.join(', ')}</span>
            </div>
          )}
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {eligiblePlayers.map(p => {
        const hasAnswer = finalRound.answers[p.id] !== undefined;
        return (
          <Card key={p.id} padding="lg" className={hasAnswer ? 'ring-2 ring-green-600' : ''}>
            <div className="flex items-center gap-4">
              <PlayerAvatar
                player={p} size="lg"
                gradient={hasAnswer ? 'from-green-500 to-green-600' : 'from-gray-600 to-gray-700'}
              />
              <div className="flex-1">
                <div className="font-semibold text-xl">{p.name}</div>
                <div className="text-sm text-gray-400">{t('bet')}: {finalRound.bets[p.id]} {t('points')}</div>
              </div>
              {hasAnswer ? (
                <Check size={24} className="text-green-400" />
              ) : (
                <Button onClick={() => onStartAnswer(p.id)} variant="primary" size="lg" className="min-w-[10rem]">
                  {t('readyToAnswer')}
                </Button>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
};
