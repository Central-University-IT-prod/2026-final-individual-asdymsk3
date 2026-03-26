import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { proceedToRound2 } from '../../../entities/game';
import { useTranslation } from '../../../shared/lib/i18n';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { PartyPopper, Rocket } from 'lucide-react';

export const RoundCompletePage = () => {
  const dispatch = useAppDispatch();
  const { players, language } = useAppSelector(state => state.game);
  const t = useTranslation(language);

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="max-w-3xl mx-auto animate-page-enter">
      <div className="mb-8 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <PartyPopper className="w-8 h-8 text-blue-400" />
          <h2 className="text-4xl font-bold text-white">{t('round1Complete')}</h2>
        </div>
        <p className="text-gray-400 text-xl">{t('roundResults')}</p>
      </div>

      <div className="space-y-4 mb-8">
        {sortedPlayers.map((player, idx) => (
          <Card key={player.id} padding="lg" className={idx === 0 ? 'ring-2 ring-yellow-600' : ''}>
            <div className="flex items-center gap-4">
              <div className="text-xl font-bold text-gray-500 w-8">#{idx + 1}</div>
              <PlayerAvatar player={player} size="md" gradient="from-blue-500 to-blue-600" />
              <div className="flex-1">
                <div className="font-semibold text-xl">{player.name}</div>
              </div>
              <div className="text-2xl font-bold text-blue-400">
                {player.score} <span className="text-sm text-gray-400">{t('points')}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Button
        onClick={() => dispatch(proceedToRound2())}
        size="xl"
        fullWidth
      >
        <Rocket size={20} className="mr-2" />
        {t('proceedToRound2')}
      </Button>
    </div>
  );
};
