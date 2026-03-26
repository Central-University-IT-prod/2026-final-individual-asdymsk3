import { useEffect, useRef, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { resetGame, setHostMessage, markStatsSaved } from '../../../entities/game';
import { clearGameState } from '../../../shared/lib/persistence';
import { soundManager } from '../../../shared/lib/sounds';
import { saveGameRecord } from '../../../shared/lib/statistics';
import { useTranslation } from '../../../shared/lib/i18n';
import { getLocalizedReaction } from '../../../shared/lib/hostReactions';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { CreditsOverlay } from './CreditsOverlay';
import { Trophy, Gamepad2, Film, Medal } from 'lucide-react';

export const ResultsPage = () => {
  const dispatch = useAppDispatch();
  const { players, language, gameStats, statsSaved } = useAppSelector(state => state.game);
  const t = useTranslation(language);
  const [showCredits, setShowCredits] = useState(false)
  const statsSavedRef = useRef<boolean>(false)

  useEffect(() => {
    soundManager.gameOver();
    dispatch(setHostMessage(getLocalizedReaction('gameOver', language)));
    if (!statsSaved && !statsSavedRef.current) {
      const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
      saveGameRecord({
        players: sortedPlayers.map((p, idx) => ({ name: p.name, score: p.score, position: idx + 1 })),
        winner: sortedPlayers[0]?.name || '',
        totalQuestions: 60,
        duration: 0,
      });
      dispatch(markStatsSaved());
      statsSavedRef.current = true
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
  const winner = sortedPlayers[0];

  const getMedalColor = (idx: number) => {
    if (idx === 0) return 'from-yellow-400 to-yellow-600';
    if (idx === 1) return 'from-gray-300 to-gray-500';
    if (idx === 2) return 'from-orange-400 to-orange-600';
    return 'from-gray-600 to-gray-800';
  };

  const getMedalTextColor = (idx: number) => {
    if (idx === 0) return 'text-yellow-400';
    if (idx === 1) return 'text-gray-300';
    if (idx === 2) return 'text-orange-400';
    return 'text-gray-500';
  };

  return (
    <div className="max-w-5xl mx-auto text-center animate-page-enter">
      <div className="mb-12">
        <div className="flex justify-center mb-4">
          <Trophy className="w-16 h-16 text-yellow-500" />
        </div>
        <div className="text-5xl font-bold mb-4 text-yellow-400">{t('gameOver')}</div>
        <div className="text-3xl mb-2">
          <span className="text-yellow-400 font-bold">{winner?.name}</span>
          <span className="text-gray-400"> {t('isTheChampion')}</span>
        </div>
        <div className="text-2xl text-yellow-500 font-bold">{winner?.score} {t('points')}</div>
      </div>

      <div className="mb-12">
        <div className="text-2xl mb-6 font-bold text-gray-300">{t('finalScores')}</div>
        <div className="space-y-4">
          {sortedPlayers.map((p, idx) => (
            <Card
              key={p.id}
              padding="lg"
              className={`transition-all duration-300 ${
                idx === 0 ? 'ring-2 ring-yellow-600' : idx === 1 ? 'ring-1 ring-gray-500' : idx === 2 ? 'ring-1 ring-orange-600' : ''
              }`}
            >
              <div className="flex items-center gap-6">
                <Medal size={28} className={getMedalTextColor(idx)} />
                <div className={`text-3xl font-bold w-12 ${getMedalTextColor(idx)}`}>#{idx + 1}</div>
                <PlayerAvatar player={p} size="xl" gradient={getMedalColor(idx)} />
                <div className="flex-1 text-left">
                  <div className="text-2xl font-semibold">{p.name}</div>
                </div>
                <div className={`text-4xl font-bold ${p.score > 0 ? 'text-green-400' : p.score < 0 ? 'text-red-400' : 'text-gray-400'}`}>
                  {p.score}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="flex gap-4 justify-center">
        <Button onClick={() => { clearGameState(); dispatch(resetGame()); }} size="xl" variant="primary">
          <Gamepad2 size={20} className="mr-2" />
          {t('playAgain')}
        </Button>
        <Button onClick={() => setShowCredits(true)} size="xl" variant="secondary">
          <Film size={20} className="mr-2" />
          {t('showCredits')}
        </Button>
      </div>

      {showCredits && (
        <CreditsOverlay
          players={sortedPlayers}
          gameStats={gameStats}
          language={language}
          t={t}
          onClose={() => setShowCredits(false)}
          getMedalColor={getMedalColor}
          getMedalTextColor={getMedalTextColor}
        />
      )}
    </div>
  );
};
