import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { placeFinalBet, startFinalAnswer, submitFinalAnswer, finalizeFinal, setHostMessage } from '../../../entities/game';
import { useTranslation } from '../../../shared/lib/i18n';
import { getLocalizedReaction } from '../../../shared/lib/hostReactions';
import { checkAnswer } from '../../../shared/lib/validation';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { FinalBetPhase } from './FinalBetPhase';
import { FinalAnswerPhase } from './FinalAnswerPhase';
import { Trophy } from 'lucide-react';

export const FinalPage = () => {
  const dispatch = useAppDispatch();
  const { players, finalRound, devMode, language, voiceoverEnabled } = useAppSelector(state => state.game);
  const t = useTranslation(language);
  const [showReveals, setShowReveals] = useState(false);

  useEffect(() => {
    dispatch(setHostMessage(getLocalizedReaction('finalRound', language)));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!finalRound) return null;

  const eligiblePlayers = players.filter(p => p.score > 0);
  const allBetsPlaced = eligiblePlayers.every(p => finalRound.bets[p.id] !== undefined);
  const allAnswersSubmitted = eligiblePlayers.every(p => finalRound.answers[p.id] !== undefined);

  return (
    <div className="max-w-5xl mx-auto animate-page-enter">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Trophy className="w-8 h-8 text-yellow-500" />
          <h2 className="text-4xl font-bold text-yellow-400">{t('finalRound')}</h2>
        </div>
        <div className="text-xl text-gray-400">{t('topic')}: <span className="text-white font-semibold">{finalRound.topic[language]}</span></div>
      </div>

      {!allBetsPlaced ? (
        <FinalBetPhase
          eligiblePlayers={eligiblePlayers}
          finalRound={finalRound}
          currentBettingIdx={0}
          t={t}
          onPlaceBet={(playerId, bet) => dispatch(placeFinalBet({ playerId, bet }))}
        />
      ) : !allAnswersSubmitted ? (
        <FinalAnswerPhase
          eligiblePlayers={eligiblePlayers}
          finalRound={finalRound}
          question={finalRound.question}
          language={language}
          voiceoverEnabled={voiceoverEnabled}
          devMode={devMode}
          t={t}
          onStartAnswer={(playerId) => dispatch(startFinalAnswer(playerId))}
          onSubmitAnswer={(playerId, answer) => dispatch(submitFinalAnswer({ playerId, answer }))}
        />
      ) : showReveals ? (
        <div>
          <Card padding="lg" className="mb-6 border border-gray-700">
            <div className="text-xl text-gray-400 mb-2">{t('question')}:</div>
            <div className="text-2xl leading-relaxed">{finalRound.question.text[language]}</div>
            <div className="mt-4 text-lg">
              <span className="text-gray-400">{t('correctAnswerWas')}: </span>
              <span className="text-green-400 font-bold">{finalRound.question.answer[0]}</span>
            </div>
          </Card>

          <div className="space-y-4 mb-6">
            {eligiblePlayers.map(p => {
              const playerAnswer = finalRound.answers[p.id] || '';
              const correct = checkAnswer(playerAnswer, finalRound.question.answer);
              return (
                <Card key={p.id} padding="lg" className={correct ? 'ring-2 ring-green-600' : 'ring-2 ring-red-600'}>
                  <div className="flex items-center gap-4">
                    <PlayerAvatar player={p} size="lg" gradient={correct ? 'from-green-500 to-green-600' : 'from-red-500 to-red-600'} />
                    <div className="flex-1">
                      <div className="font-semibold text-xl">{p.name}</div>
                      <div className="text-gray-400">
                        {t('yourAnswer')}: <span className={correct ? 'text-green-400' : 'text-red-400'}>{playerAnswer || '—'}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-2xl font-bold ${correct ? 'text-green-400' : 'text-red-400'}`}>
                        {correct ? '+' : '-'}{finalRound.bets[p.id]}
                      </div>
                      <div className="text-sm text-gray-400">{t('points')}</div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <Button onClick={() => dispatch(finalizeFinal())} variant="success" size="xl" fullWidth>
            {t('calculateResults')}
          </Button>
        </div>
      ) : (
        <Card padding="lg" className="text-center">
          <div className="text-2xl mb-6 text-green-400 font-bold">{t('allAnswersSubmitted')}</div>
          <Button onClick={() => setShowReveals(true)} variant="primary" size="xl" fullWidth>
            {t('answerReveals')}
          </Button>
        </Card>
      )}
    </div>
  );
};
