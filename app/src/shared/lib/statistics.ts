export interface GameRecord {
  id: string;
  timestamp: number;
  players: Array<{
    name: string;
    score: number;
    position: number;
  }>;
  winner: string;
  totalQuestions: number;
  duration: number;
}

const STATS_KEY = 'quiz-game-statistics';

export const loadStatistics = (): GameRecord[] => {
  try {
    const data = localStorage.getItem(STATS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

export const saveGameRecord = (record: Omit<GameRecord, 'id' | 'timestamp'>): void => {
  try {
    const stats = loadStatistics();
    const newRecord: GameRecord = {
      ...record,
      id: `game-${Date.now()}`,
      timestamp: Date.now(),
    };
    stats.unshift(newRecord);
    const limited = stats.slice(0, 50);
    localStorage.setItem(STATS_KEY, JSON.stringify(limited));
  } catch (error) {
    console.error('Failed to save game record:', error);
  }
};

export const clearStatistics = (): void => {
  localStorage.removeItem(STATS_KEY);
};

export const getPlayerStats = (playerName: string) => {
  const stats = loadStatistics();
  const games = stats.filter(g => g.players.some(p => p.name === playerName));

  return {
    gamesPlayed: games.length,
    wins: games.filter(g => g.winner === playerName).length,
    averageScore: games.length > 0
      ? Math.round(
          games.reduce((sum, g) => {
            const player = g.players.find(p => p.name === playerName);
            return sum + (player?.score || 0);
          }, 0) / games.length
        )
      : 0,
    bestScore: Math.max(
      ...games.map(g => g.players.find(p => p.name === playerName)?.score || 0),
      0
    ),
  };
};
