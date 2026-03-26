import { useState } from 'react';
import { loadStatistics, clearStatistics, getPlayerStats } from '../../../shared/lib/statistics';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { Trophy, X } from 'lucide-react';

export const StatisticsPage = ({ onClose }: { onClose: () => void }) => {
  const [stats] = useState(loadStatistics());
  const [selectedPlayer, setSelectedPlayer] = useState<string>('');

  const allPlayers = Array.from(
    new Set(stats.flatMap(g => g.players.map(p => p.name)))
  );

  const playerStats = selectedPlayer ? getPlayerStats(selectedPlayer) : null;

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all statistics?')) {
      clearStatistics();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            Game Statistics
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        {stats.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            No games played yet. Start a game to see statistics!
          </div>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <Card padding="md" variant="darker">
                <div className="text-sm text-gray-400 mb-1">Total Games</div>
                <div className="text-3xl font-bold text-blue-400">{stats.length}</div>
              </Card>
              <Card padding="md" variant="darker">
                <div className="text-sm text-gray-400 mb-1">Players</div>
                <div className="text-3xl font-bold text-green-400">{allPlayers.length}</div>
              </Card>
              <Card padding="md" variant="darker">
                <div className="text-sm text-gray-400 mb-1">Latest Winner</div>
                <div className="text-xl font-bold text-yellow-400 truncate">
                  {stats[0]?.winner || 'N/A'}
                </div>
              </Card>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Player Stats</h3>
              <div className="flex gap-2 mb-4 flex-wrap">
                {allPlayers.map(name => (
                  <Button
                    key={name}
                    size="sm"
                    variant={selectedPlayer === name ? 'primary' : 'secondary'}
                    onClick={() => setSelectedPlayer(name)}
                  >
                    {name}
                  </Button>
                ))}
              </div>

              {playerStats && (
                <div className="grid grid-cols-4 gap-4">
                  <Card padding="md" variant="darker">
                    <div className="text-sm text-gray-400 mb-1">Games</div>
                    <div className="text-2xl font-bold">{playerStats.gamesPlayed}</div>
                  </Card>
                  <Card padding="md" variant="darker">
                    <div className="text-sm text-gray-400 mb-1">Wins</div>
                    <div className="text-2xl font-bold text-green-400">{playerStats.wins}</div>
                  </Card>
                  <Card padding="md" variant="darker">
                    <div className="text-sm text-gray-400 mb-1">Avg Score</div>
                    <div className="text-2xl font-bold text-blue-400">{playerStats.averageScore}</div>
                  </Card>
                  <Card padding="md" variant="darker">
                    <div className="text-sm text-gray-400 mb-1">Best Score</div>
                    <div className="text-2xl font-bold text-yellow-400">{playerStats.bestScore}</div>
                  </Card>
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Recent Games</h3>
              <div className="space-y-2">
                {stats.slice(0, 10).map(game => (
                  <Card key={game.id} padding="md" variant="darker">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 font-semibold text-yellow-400">
                          <Trophy size={14} />
                          {game.winner}
                        </div>
                        <div className="text-sm text-gray-400">
                          {new Date(game.timestamp).toLocaleDateString()} at{' '}
                          {new Date(game.timestamp).toLocaleTimeString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-400">Final Scores</div>
                        <div className="text-xs text-gray-500">
                          {game.players.map(p => `${p.name}: ${p.score}`).join(' • ')}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={handleClear} variant="danger" size="sm">
                Clear All Statistics
              </Button>
              <Button onClick={onClose} variant="secondary" size="sm" fullWidth>
                Close
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};
