import { useState } from 'react';
import type { Player, QuestionState } from '../../../entities/game/model/types';
import { type useTranslation } from '../../../shared/lib/i18n';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { Button } from '../../../shared/ui/Button';

interface AuctionBiddingGridProps {
  players: Player[];
  questionState: QuestionState;
  t: ReturnType<typeof useTranslation>;
  onBet: (playerId: string, bet: number) => void;
  onPass: (playerId: string) => void;
}

export const AuctionBiddingGrid = ({ players, questionState, t, onBet, onPass }: AuctionBiddingGridProps) => {
  const [betInput, setBetInput] = useState('');
  const [betError, setBetError] = useState('');

  const auctionBets = questionState.auctionBets || {};
  const auctionPassed = questionState.auctionPassed || {};
  const bettingOrder = questionState.auctionBettingOrder || [];
  const currentBetterIndex = questionState.auctionCurrentBetterIndex ?? 0;
  const currentBetterId = bettingOrder[currentBetterIndex];
  const highestBet = questionState.auctionHighestBet ?? 0;
  const highestBettorId = questionState.auctionHighestBettorId;
  const highestBettor = players.find(p => p.id === highestBettorId);
  const vaBankId = questionState.auctionVaBankId;
  const questionValue = questionState.currentQuestion?.value || 0;
  const activePlayers = bettingOrder.filter(id => !auctionPassed[id]);
  const canPass = activePlayers.length > 1;
  const currentBetter = players.find(p => p.id === currentBetterId);

  const handleBet = () => {
    if (!currentBetter) return;
    const betValue = parseInt(betInput);
    if (isNaN(betValue)) return;
    const maxBet = Math.max(currentBetter.score, questionValue);
    if (vaBankId && betValue < maxBet) { setBetError(t('vaBankOnly')); return; }
    const minBet = highestBet > 0 ? highestBet + 1 : questionValue;
    if (betValue < minBet || betValue > maxBet) {
      setBetError(t('auctionBetError').replace('{min}', String(minBet)).replace('{max}', String(maxBet)));
      return;
    }
    setBetError('');
    onBet(currentBetterId, betValue);
    setBetInput('');
  };

  const handleVaBank = () => {
    if (!currentBetter) return;
    onBet(currentBetterId, Math.max(currentBetter.score, questionValue));
    setBetError('');
    setBetInput('');
  };

  const handlePass = () => {
    if (!canPass) return;
    setBetError('');
    onPass(currentBetterId);
    setBetInput('');
  };

  return (
    <div>
      <Card padding="lg" className="mb-6 border border-purple-700/40">
        <div className="text-center">
          <div className="text-sm text-gray-400 mb-1">{t('currentHighestBid')}</div>
          {highestBet > 0 ? (
            <div className="text-3xl font-bold text-purple-300">
              {highestBet}
              {highestBettor && (
                <span className="text-lg text-gray-400 ml-2">— {highestBettor.name}{vaBankId === highestBettorId ? ` (${t('vaBank')})` : ''}</span>
              )}
            </div>
          ) : (
            <div className="text-2xl text-gray-500">{t('noBidsYet')}</div>
          )}
        </div>
      </Card>

      <div className="space-y-4 mb-6">
        {bettingOrder.map((playerId) => {
          const p = players.find(pl => pl.id === playerId);
          if (!p) return null;
          const isCurrentTurn = playerId === currentBetterId;
          const hasPassed = auctionPassed[playerId];
          const playerBet = auctionBets[playerId];
          const isVaBank = vaBankId === playerId;

          return (
            <Card
              key={p.id}
              padding="lg"
              className={isCurrentTurn ? 'ring-2 ring-purple-400 bg-purple-900/20' : hasPassed ? 'opacity-50' : ''}
            >
              <div className="flex items-center gap-4">
                <PlayerAvatar player={p} size="md" gradient="from-purple-500 to-purple-600" />
                <div className="flex-1">
                  <div className="font-semibold text-lg flex items-center gap-2">
                    {p.name}
                    {isCurrentTurn && (
                      <span className="text-xs px-2 py-0.5 bg-purple-600 rounded-full text-white animate-pulse">●</span>
                    )}
                  </div>
                  <div className="text-sm text-gray-400">{t('score')}: {p.score}</div>
                </div>

                {hasPassed ? (
                  <div className="text-gray-500 font-semibold text-lg">{t('passed')}</div>
                ) : playerBet !== undefined && !isCurrentTurn ? (
                  <div className={`text-2xl font-bold ${isVaBank ? 'text-yellow-400' : 'text-purple-400'}`}>
                    {playerBet}{isVaBank ? ` (${t('vaBank')})` : ''}
                  </div>
                ) : isCurrentTurn ? (
                  <div className="flex flex-col items-end gap-2">
                    <div className="flex gap-2 flex-wrap justify-end">
                      <input
                        type="number"
                        value={betInput}
                        onChange={(e) => { setBetInput(e.target.value); setBetError(''); }}
                        onKeyDown={(e) => e.key === 'Enter' && handleBet()}
                        placeholder={String(highestBet > 0 ? highestBet + 1 : questionValue)}
                        min={highestBet > 0 ? highestBet + 1 : questionValue}
                        max={Math.max(p.score, questionValue)}
                        className="w-32 px-3 py-2 bg-gray-900 border-2 border-purple-500 rounded-lg focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20"
                        autoFocus
                      />
                      <Button onClick={handleBet} variant="auction" className="min-w-[5rem]">{t('bid')}</Button>
                      <Button onClick={handleVaBank} variant="primary" className="min-w-[8rem]">
                        {t('vaBank')} ({Math.max(p.score, questionValue)})
                      </Button>
                      {canPass && (
                        <Button onClick={handlePass} variant="secondary" className="min-w-[5rem]">{t('pass')}</Button>
                      )}
                    </div>
                    {betError && <p className="text-xs text-red-400">{betError}</p>}
                  </div>
                ) : (
                  <div className="text-gray-500 text-sm">{t('noBidsYet')}</div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
