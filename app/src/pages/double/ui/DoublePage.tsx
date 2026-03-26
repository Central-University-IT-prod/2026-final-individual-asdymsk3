import { useState, useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { buzzIn, submitAnswer, closeQuestion, setHostMessage } from '../../../entities/game';
import { useKeyPress } from '../../../shared/lib/keyboard';
import { useTimer } from '../../../shared/lib/timer';
import { soundManager } from '../../../shared/lib/sounds';
import { useTranslation } from '../../../shared/lib/i18n';
import { speak, stopSpeech } from '../../../shared/lib/voiceover';
import { getLocalizedReaction } from '../../../shared/lib/hostReactions';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { QuestionMedia } from '../../../shared/ui/QuestionMedia';
import { DoubleBuzzInGrid } from './DoubleBuzzInGrid';
import { Zap, Timer } from 'lucide-react';

export const DoublePage = () => {
  const dispatch = useAppDispatch();
  const { players, questionState, devMode, language, voiceoverEnabled } = useAppSelector(state => state.game);
  const t = useTranslation(language);
  const [answer, setAnswer] = useState('');
  const prevAnsweringRef = useRef<string | null>(null);

  const answeringPlayer = players.find(p => p.id === questionState?.answeringPlayerId);
  const canBuzzIn = !answeringPlayer;
  const { timeRemaining, isExpired } = useTimer(30, !!questionState);

  useEffect(() => { // eslint-disable-line react-hooks/exhaustive-deps
    soundManager.specialQuestion();
    dispatch(setHostMessage(getLocalizedReaction('double', language)));
    if (voiceoverEnabled && questionState?.currentQuestion) speak(questionState.currentQuestion.text[language], language);
    return () => stopSpeech();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (answeringPlayer && prevAnsweringRef.current !== answeringPlayer.id) {
      soundManager.buzzIn();
      prevAnsweringRef.current = answeringPlayer.id;
    }
  }, [answeringPlayer]);

  useEffect(() => { if (timeRemaining === 5) soundManager.timerWarning(); }, [timeRemaining]);

  useEffect(() => {
    if (isExpired) {
      soundManager.timerExpired();
      if (answeringPlayer) {
        dispatch(submitAnswer({ playerId: answeringPlayer.id, answer: '' }));
      } else {
        dispatch(closeQuestion());
      }
      setAnswer('');
    }
  }, [isExpired, answeringPlayer, dispatch]);

  useKeyPress(
    players.map(p => p.key),
    (key) => {
      if (!canBuzzIn) return;
      const player = players.find(p => p.key.toLowerCase() === key.toLowerCase());
      if (player && !player.attemptedCurrentQuestion) dispatch(buzzIn(player.id));
    },
    canBuzzIn
  );

  const handleSubmit = () => {
    if (!answeringPlayer || !answer.trim()) return;
    dispatch(submitAnswer({ playerId: answeringPlayer.id, answer }));
    setAnswer('');
  };

  if (!questionState?.currentQuestion) return null;

  return (
    <div className="max-w-5xl mx-auto animate-page-enter">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Zap className="w-8 h-8 text-yellow-500" />
          <h2 className="text-4xl font-bold text-yellow-400">{t('double')}</h2>
        </div>
        <div className="text-xl text-gray-400 mb-2">{questionState.currentTopic?.[language]}</div>
        <div className="text-base text-yellow-500">{t('doubleDescription')}</div>
      </div>

      {answeringPlayer && (
        <Card padding="md" className="mb-6 border border-yellow-700/40">
          <div className="flex items-center justify-center gap-8 text-center">
            <div><div className="text-sm text-gray-400">{t('score')}</div><div className="text-3xl font-bold text-yellow-400">{answeringPlayer.score}</div></div>
            <Zap size={28} className="text-yellow-500" />
            <div><div className="text-sm text-gray-400">{language === 'en' ? 'If correct' : 'При успехе'}</div><div className="text-3xl font-bold text-green-400">{answeringPlayer.score * 2}</div></div>
          </div>
        </Card>
      )}

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="text-3xl font-bold text-yellow-400">
            {questionState.currentQuestion.value} {t('points')}
          </div>
          <div className={`ml-auto flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xl transition-all ${
            timeRemaining <= 5 ? 'bg-red-600 animate-pulse' : timeRemaining <= 10 ? 'bg-yellow-600' : 'bg-gray-700'
          }`}>
            <Timer size={18} />
            {timeRemaining}s
          </div>
        </div>
        <QuestionMedia question={questionState.currentQuestion} />
        <Card padding="lg" className="border border-yellow-700/30 animate-question-reveal">
          <div className="text-3xl leading-relaxed">{questionState.currentQuestion.text[language]}</div>
        </Card>
      </div>

      <DoubleBuzzInGrid players={players} answeringPlayerId={questionState.answeringPlayerId} />

      {answeringPlayer && (
        <Card padding="lg" className="border border-yellow-700/40">
          <div className="text-xl mb-4 font-semibold text-yellow-400">{answeringPlayer.name} {t('isAnswering')}</div>
          <div className="flex gap-4">
            <input
              type="text" value={answer} onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder={t('typeAnswer')}
              className="flex-1 px-6 py-4 bg-gray-900 border-2 border-yellow-500 rounded-lg text-xl focus:border-yellow-400 focus:ring-4 focus:ring-yellow-500/20 transition-all"
              autoFocus
            />
            <Button onClick={handleSubmit} size="lg" variant="warning" className="min-w-[10rem]">
              {t('submitAnswer')}
            </Button>
          </div>
          {devMode && (
            <div className="mt-4 px-4 py-2 bg-green-900/20 border border-green-700/40 rounded-lg">
              <span className="text-sm text-gray-400">{t('correctAnswer')}: </span>
              <span className="text-green-400 font-semibold">{questionState.currentQuestion.answer.join(', ')}</span>
            </div>
          )}
        </Card>
      )}

      {!answeringPlayer && (
        <Card padding="lg" className="text-center">
          <div className="flex items-center justify-center gap-2 text-xl text-gray-400 mb-2"><Zap size={20} />{t('waitingBuzz')}</div>
          <div className="text-lg text-gray-500">{t('pressKey')}</div>
        </Card>
      )}
    </div>
  );
};
