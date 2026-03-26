import type { Player } from '../../../entities/game/model/types';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { PenLine, X } from 'lucide-react';

interface DoubleBuzzInGridProps {
  players: Player[];
  answeringPlayerId: string | null | undefined;
}

export const DoubleBuzzInGrid = ({ players, answeringPlayerId }: DoubleBuzzInGridProps) => {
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
                ? 'ring-2 ring-yellow-500 bg-yellow-900/20 shadow-lg shadow-yellow-500/20'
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
                    ? 'from-yellow-500 to-yellow-600'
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
              {isAnswering && <PenLine size={20} className="text-yellow-400" />}
              {hasAttempted && !isAnswering && <X size={20} className="text-red-400" />}
            </div>
          </Card>
        );
      })}
    </div>
  );
};
