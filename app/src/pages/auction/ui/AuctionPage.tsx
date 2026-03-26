import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { placeAuctionBet, passAuction, submitAuctionAnswer, setHostMessage } from '../../../entities/game';
import { useTimer } from '../../../shared/lib/timer';
import { soundManager } from '../../../shared/lib/sounds';
import { useTranslation } from '../../../shared/lib/i18n';
import { speak, stopSpeech } from '../../../shared/lib/voiceover';
import { getLocalizedReaction } from '../../../shared/lib/hostReactions';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { QuestionMedia } from '../../../shared/ui/QuestionMedia';
import { AuctionBiddingGrid } from './AuctionBiddingGrid';
import { Scale, Trophy, Timer } from 'lucide-react';

export const AuctionPage = () => {
  const dispatch = useAppDispatch();
  const { players, questionState, devMode, language, voiceoverEnabled } = useAppSelector(state => state.game);
  const t = useTranslation(language);
  const [answer, setAnswer] = useState('');

  const winnerId = questionState?.auctionWinnerId;
  const winner = players.find(p => p.id === winnerId);
  const auctionBets = questionState?.auctionBets || {};

  const { timeRemaining, isExpired } = useTimer(30, !!winnerId);

  useEffect(() => {
    soundManager.specialQuestion();
    dispatch(setHostMessage(getLocalizedReaction('auction', language)));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (voiceoverEnabled && winnerId && questionState?.currentQuestion) {
      speak(questionState.currentQuestion.text[language], language);
    }
    return () => stopSpeech();
  }, [winnerId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (timeRemaining === 5 && winnerId) soundManager.timerWarning();
  }, [timeRemaining, winnerId]);

  useEffect(() => {
    if (isExpired && winnerId) {
      soundManager.timerExpired();
      dispatch(submitAuctionAnswer(''));
      setAnswer('');
    }
  }, [isExpired, winnerId, dispatch]);

  const handleSubmit = () => {
    if (!answer.trim()) return;
    dispatch(submitAuctionAnswer(answer));
    setAnswer('');
  };

  if (!questionState?.currentQuestion) return null;

  return (
    <div className="max-w-5xl mx-auto animate-page-enter">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Scale className="w-8 h-8 text-purple-500" />
          <h2 className="text-4xl font-bold text-purple-400">{t('auction')}</h2>
        </div>
        <div className="text-xl text-gray-400">{questionState.currentTopic?.[language]}</div>
      </div>

      {!winnerId ? (
        <AuctionBiddingGrid
          players={players}
          questionState={questionState}
          t={t}
          onBet={(playerId, bet) => dispatch(placeAuctionBet({ playerId, bet }))}
          onPass={(playerId) => dispatch(passAuction(playerId))}
        />
      ) : (
        <div>
          <Card padding="lg" className="mb-6 border border-purple-700/40">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 text-2xl mb-2">
                <Trophy size={22} className="text-purple-400" />
                <span className="text-purple-400 font-bold">{winner?.name}</span>
                <span>{t('wonAuction')}</span>
              </div>
              <div className="text-xl text-purple-500">
                {t('winningBet')}: {auctionBets[winnerId]} {t('points')}
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-between mb-6">
            <div className="text-xl font-semibold">{t('question')}:</div>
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

          <Card padding="lg">
            <div className="flex gap-4">
              <input
                type="text" value={answer} onChange={(e) => setAnswer(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder={t('typeAnswer')}
                className="flex-1 px-6 py-4 bg-gray-900 border-2 border-purple-500 rounded-lg text-xl focus:border-purple-400 focus:ring-4 focus:ring-purple-500/20 transition-all"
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
