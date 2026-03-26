import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../lib/hooks';
import { updatePlayerScore, skipPhase } from '../../entities/game';

const SKIP_LABELS: Record<string, string> = {
  question: 'Skip → Board',
  double: 'Skip → Board',
  cat: 'Skip → Board',
  auction: 'Skip → Board',
  round1: 'Skip → Round Complete',
  round1_complete: 'Skip → Round 2',
  round2: 'Skip → Final / Results',
  final: 'Skip → Results',
};

export const DevPanel = () => {
  const dispatch = useAppDispatch();
  const { players, devMode, phase } = useAppSelector(state => state.game);
  const [isExpanded, setIsExpanded] = useState(false);
  const [scores, setScores] = useState<Record<string, string>>({});

  if (!devMode) return null;

  const skipLabel = SKIP_LABELS[phase];

  const handleScoreChange = (playerId: string, value: string) => {
    setScores(prev => ({ ...prev, [playerId]: value }));
  };

  const handleUpdateScore = (playerId: string) => {
    const scoreValue = parseInt(scores[playerId] || '0');
    if (isNaN(scoreValue)) return;
    dispatch(updatePlayerScore({ playerId, score: scoreValue }));
    setScores(prev => ({ ...prev, [playerId]: '' }));
  };

  return (
    <div className="fixed bottom-4 right-4 bg-gray-800 border-2 border-yellow-500 rounded-lg shadow-lg z-50">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full gap-x-3 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-t-lg font-semibold flex items-center justify-between"
      >
        <span>Dev Controls</span>
        <span>{isExpanded ? '▼' : '▲'}</span>
      </button>

      {isExpanded && (
        <div className="p-4 max-w-sm space-y-4">
          {skipLabel && (
            <div>
              <div className="text-xs text-gray-400 mb-1">
                Phase: <span className="text-yellow-400 font-mono">{phase}</span>
              </div>
              <button
                onClick={() => dispatch(skipPhase())}
                className="w-full py-2 bg-red-700 hover:bg-red-600 rounded font-semibold text-sm"
              >
                {skipLabel}
              </button>
            </div>
          )}

          <div>
            <div className="text-sm font-semibold mb-2 text-yellow-400">
              Adjust Player Scores
            </div>
            <div className="space-y-3">
              {players.map(player => (
                <div key={player.id} className="bg-gray-900 p-3 rounded">
                  <div className="text-sm font-semibold mb-1">
                    {player.name}
                  </div>
                  <div className="text-xs text-gray-400 mb-2">
                    Current: {player.score} points
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={scores[player.id] || ''}
                      onChange={(e) => handleScoreChange(player.id, e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleUpdateScore(player.id)}
                      placeholder={player.score.toString()}
                      className="flex-1 px-2 py-1 bg-gray-800 border border-gray-700 rounded text-sm"
                    />
                    <button
                      onClick={() => handleUpdateScore(player.id)}
                      className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 rounded text-sm"
                    >
                      Set
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
