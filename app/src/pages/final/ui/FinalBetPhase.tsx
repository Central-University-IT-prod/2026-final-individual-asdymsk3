import { useState } from 'react';
import type { Player, FinalRoundState } from '../../../entities/game/model/types';
import { type useTranslation } from '../../../shared/lib/i18n';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { Button } from '../../../shared/ui/Button';
import { Eye, Check } from 'lucide-react';

interface FinalBetPhaseProps {
  eligiblePlayers: Player[];
  finalRound: FinalRoundState;
  currentBettingIdx: number;
  t: ReturnType<typeof useTranslation>;
  onPlaceBet: (playerId: string, bet: number) => void;
}

export const FinalBetPhase = ({ eligiblePlayers, finalRound, currentBettingIdx, t, onPlaceBet }: FinalBetPhaseProps) => {
  const [bets, setBets] = useState<Record<string, string>>({});
  const [lookAway, setLookAway] = useState(false);
  const [localIdx, setLocalIdx] = useState(currentBettingIdx);

  const currentBettingPlayer = eligiblePlayers[localIdx];

  const handlePlaceBet = (playerId: string) => {
    const betValue = parseInt(bets[playerId] || '0');
    const player = eligiblePlayers.find(p => p.id === playerId);
    if (!player || isNaN(betValue) || betValue < 1 || betValue > player.score) return;
    onPlaceBet(playerId, betValue);

    const nextIdx = localIdx + 1;
    if (nextIdx < eligiblePlayers.length) {
      setLookAway(true);
      setTimeout(() => {
        setLookAway(false);
        setLocalIdx(nextIdx);
      }, 2000);
    }
  };

  return (
    <div>
      <Card padding="lg" className="mb-6 border border-yellow-700/40">
        <div className="text-xl text-center text-gray-300">{t('placeBets')}</div>
      </Card>

      {lookAway ? (
        <Card padding="lg" className="text-center border border-yellow-700/40">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Eye size={24} className="text-yellow-400" />
          </div>
          <div className="text-xl text-yellow-400 font-semibold">{t('lookAway')}</div>
        </Card>
      ) : currentBettingPlayer && !finalRound.bets[currentBettingPlayer.id] ? (
        <Card padding="lg">
          <div className="flex items-center gap-4 mb-6">
            <PlayerAvatar player={currentBettingPlayer} size="lg" gradient="from-yellow-400 to-yellow-600" />
            <div>
              <div className="font-semibold text-xl">{currentBettingPlayer.name}</div>
              <div className="text-sm text-gray-400">{t('score')}: {currentBettingPlayer.score}</div>
            </div>
            <div className="ml-auto text-base text-yellow-400">{t('yourTurn')}</div>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              value={bets[currentBettingPlayer.id] || ''}
              onChange={(e) => setBets(prev => ({ ...prev, [currentBettingPlayer.id]: e.target.value }))}
              onKeyDown={(e) => e.key === 'Enter' && handlePlaceBet(currentBettingPlayer.id)}
              placeholder="0"
              min="1"
              max={currentBettingPlayer.score}
              className="flex-1 px-4 py-2 bg-gray-900 border-2 border-yellow-500 rounded-lg text-lg focus:border-yellow-400 focus:ring-4 focus:ring-yellow-500/20 transition-all"
              autoFocus
            />
            <Button onClick={() => handlePlaceBet(currentBettingPlayer.id)} variant="warning" size="lg" className="min-w-[9rem]">
              {t('placeBet')}
            </Button>
          </div>
        </Card>
      ) : null}

      <div className="mt-4 space-y-2">
        {eligiblePlayers.map(p => {
          const hasBet = finalRound.bets[p.id] !== undefined;
          return hasBet ? (
            <Card key={p.id} padding="md" className="ring-2 ring-yellow-600">
              <div className="flex items-center gap-4">
                <PlayerAvatar player={p} size="sm" gradient="from-yellow-400 to-yellow-600" />
                <div className="flex-1 font-semibold">{p.name}</div>
                <div className="flex items-center gap-1.5 text-yellow-400 font-bold">
                  {t('betPlaced')} <Check size={16} />
                </div>
              </div>
            </Card>
          ) : null;
        })}
      </div>
    </div>
  );
};
