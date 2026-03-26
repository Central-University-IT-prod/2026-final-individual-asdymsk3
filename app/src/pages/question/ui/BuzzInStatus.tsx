import type { Player } from '../../../entities/game/model/types';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { PenLine, X } from 'lucide-react';

interface BuzzInStatusProps {
  players: Player[];
  answeringPlayerId: string | null | undefined;
}

export const BuzzInStatus = ({ players, answeringPlayerId }: BuzzInStatusProps) => {
  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      {players.map(p => {
        const isAnswering = p.id === answeringPlayerId;
        const hasAttempted = p.attemptedCurrentQuestion;

        return (
          <Card
            key={p.id}
            padding="md"
            className={`transition-all duration-300 ${
              isAnswering
                ? 'ring-2 ring-green-500 bg-green-900/30 shadow-lg shadow-green-500/20'
                : hasAttempted
                ? 'bg-gray-900 opacity-50'
                : 'bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <PlayerAvatar
                player={p}
                size="sm"
                gradient={
                  isAnswering
                    ? 'from-green-600 to-green-700'
                    : hasAttempted
                    ? 'from-gray-600 to-gray-700'
                    : 'from-blue-500 to-blue-600'
                }
              />
              <div className="flex-1">
                <div className="font-semibold">{p.name}</div>
                <kbd className="text-xs px-2 py-0.5 bg-gray-900 rounded font-mono">
                  {p.key === ' ' ? 'Space' : p.key.toUpperCase()}
                </kbd>
              </div>
              {isAnswering && <PenLine size={20} className="text-green-400" />}
              {hasAttempted && !isAnswering && <X size={20} className="text-red-400" />}
            </div>
          </Card>
        );
      })}
    </div>
  );
};
