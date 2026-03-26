import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { selectCatRecipient, placeCatBet, submitCatAnswer, setHostMessage } from '../../../entities/game';
import { useTimer } from '../../../shared/lib/timer';
import { soundManager } from '../../../shared/lib/sounds';
import { useTranslation } from '../../../shared/lib/i18n';
import { speak, stopSpeech } from '../../../shared/lib/voiceover';
import { getLocalizedReaction } from '../../../shared/lib/hostReactions';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { QuestionMedia } from '../../../shared/ui/QuestionMedia';
import { CatRecipientSelector } from './CatRecipientSelector';
import { Cat, Timer } from 'lucide-react';

export const CatPage = () => {
  const dispatch = useAppDispatch();
  const { players, questionState, currentPlayerId, devMode, language, currentRound, voiceoverEnabled } = useAppSelector(state => state.game);
  const t = useTranslation(language);
  const [answer, setAnswer] = useState('');

  const betOptions = currentRound === 2 ? [200, 1000] : [100, 500];
  const recipient = players.find(p => p.id === questionState?.catRecipientId);
  const catBet = questionState?.catBet;

  if (!questionState?.currentQuestion) return null;

  const step = !questionState.catRecipientId ? 'select' : catBet === undefined ? 'bet' : 'answer';

  const { timeRemaining, isExpired } = useTimer(30, step === 'answer');

  useEffect(() => {
    soundManager.specialQuestion();
    dispatch(setHostMessage(getLocalizedReaction('cat', language)));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (step === 'answer' && voiceoverEnabled && questionState?.currentQuestion) {
      speak(questionState.currentQuestion.text[language], language);
    }
    return () => stopSpeech();
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (timeRemaining === 5 && step === 'answer') soundManager.timerWarning(); }, [timeRemaining, step]);

  useEffect(() => {
    if (isExpired && step === 'answer') { soundManager.timerExpired(); dispatch(submitCatAnswer('')); setAnswer(''); }
  }, [isExpired, step, dispatch]);

  const handleSubmit = () => {
    if (!answer.trim()) return;
    dispatch(submitCatAnswer(answer));
    setAnswer('');
  };

  return (
    <div className="max-w-5xl mx-auto animate-page-enter">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Cat className="w-8 h-8 text-orange-500" />
          <h2 className="text-4xl font-bold text-orange-400">{t('catInBag')}</h2>
        </div>
        <div className="flex items-center justify-center gap-6 text-xl">
          <span className="text-orange-400 font-bold">{questionState.currentQuestion.value} {t('points')}</span>
          <span className="text-gray-600">•</span>
          <span className="text-gray-400">{questionState.currentTopic?.[language]}</span>
        </div>
      </div>

      {step === 'select' && (
        <CatRecipientSelector
          players={players}
          openerId={currentPlayerId}
          t={t}
          onSelect={(id) => dispatch(selectCatRecipient(id))}
        />
      )}

      {step === 'bet' && recipient && (
        <div>
          <Card padding="lg" className="mb-6 border border-orange-700/40">
            <div className="text-xl text-center">
              <span className="text-orange-400 font-semibold">{recipient.name}</span>
              <span className="text-gray-400">, {t('placeYourBet')}</span>
            </div>
          </Card>
          <Card padding="lg">
            <div className="mb-6 text-xl text-gray-400">
              {t('currentScore')} <span className="text-white font-bold">{recipient.score}</span>
            </div>
            <div className="text-sm text-gray-400 mb-3 font-semibold">{t('bidAmount')}</div>
            <div className="flex gap-4 justify-center">
              {betOptions.map(option => (
                <Button key={option} onClick={() => dispatch(placeCatBet(option))} variant="cat" size="lg">
                  {option} {t('points')}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      )}

      {step === 'answer' && recipient && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="text-xl">
              {t('questionFor')} <span className="text-orange-400 font-semibold">{recipient.name}</span>
            </div>
            <div className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xl transition-all ${
              timeRemaining <= 5 ? 'bg-red-600 animate-pulse' : timeRemaining <= 10 ? 'bg-yellow-600' : 'bg-gray-700'
            }`}>
              <Timer size={18} />
              {timeRemaining}s
            </div>
          </div>
          <QuestionMedia question={questionState.currentQuestion} />
          <Card padding="lg" className="mb-6 border border-gray-700">
            <div className="text-3xl leading-relaxed">{questionState.currentQuestion.text[language]}</div>
          </Card>
          <Card padding="md" className="mb-6 border border-orange-700/40">
            <div className="text-center text-xl">
              {t('bet')}: <span className="text-orange-400 font-bold text-2xl">{catBet} {t('points')}</span>
            </div>
          </Card>
          <Card padding="lg">
            <div className="flex gap-4">
              <input
                type="text" value={answer} onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder={t('typeAnswer')}
                className="flex-1 px-6 py-4 bg-gray-900 border-2 border-orange-500 rounded-lg text-xl focus:border-orange-400 focus:ring-4 focus:ring-orange-500/20 transition-all"
                autoFocus
              />
              <Button onClick={handleSubmit} variant="success" size="lg" className="min-w-[10rem]">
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
        </div>
      )}
    </div>
  );
};
