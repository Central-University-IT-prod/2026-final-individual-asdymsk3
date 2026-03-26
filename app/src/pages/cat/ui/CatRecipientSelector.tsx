import type { Player } from '../../../entities/game/model/types';
import { type useTranslation } from '../../../shared/lib/i18n';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';

interface CatRecipientSelectorProps {
  players: Player[];
  openerId: string | null;
  t: ReturnType<typeof useTranslation>;
  onSelect: (playerId: string) => void;
}

export const CatRecipientSelector = ({ players, openerId, t, onSelect }: CatRecipientSelectorProps) => {
  const currentPlayer = players.find(p => p.id === openerId);
  return (
    <div>
      <Card padding="lg" className="mb-6 border border-orange-700/40">
        <div className="text-xl text-center">
          <span className="text-orange-400 font-semibold">{currentPlayer?.name}</span>
          <span className="text-gray-400">, {t('chooseWhoAnswers')}</span>
        </div>
      </Card>
      <div className="grid grid-cols-3 gap-4">
        {players.filter(p => p.id !== openerId).map(p => (
          <Card
            key={p.id}
            hover
            padding="lg"
            onClick={() => onSelect(p.id)}
            className="cursor-pointer hover:ring-2 hover:ring-orange-500"
          >
            <div className="flex items-center gap-3">
              <PlayerAvatar player={p} size="md" gradient="from-orange-500 to-orange-600" />
              <div>
                <div className="font-semibold text-lg">{p.name}</div>
                <div className="text-sm text-gray-400">{t('score')}: {p.score}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
