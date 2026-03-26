import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { selectQuestion, checkRoundComplete } from '../../../entities/game';
import { soundManager } from '../../../shared/lib/sounds';
import { useTranslation } from '../../../shared/lib/i18n';
import { Card } from '../../../shared/ui/Card';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { BoardQuestionCell } from './BoardQuestionCell';

export const BoardPage = () => {
  const dispatch = useAppDispatch();
  const { currentRound, round1Board, round2Board, players, currentPlayerId, devMode, language } = useAppSelector(
    state => state.game
  );
  const t = useTranslation(language);

  const board = currentRound === 1 ? round1Board : round2Board;
  const currentPlayer = players.find(p => p.id === currentPlayerId);

  useEffect(() => {
    soundManager.roundComplete();
  }, [currentRound]);

  useEffect(() => {
    dispatch(checkRoundComplete());
  }, [board, dispatch]);

  const handleSelectQuestion = (topicId: string, questionId: string) => {
    dispatch(selectQuestion({ topicId, questionId }));
  };

  if (!board) return null;

  return (
    <div className="max-w-6xl mx-auto animate-page-enter">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-white">
            {t('round')} {currentRound}
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {players.map(p => {
            const isActive = p.id === currentPlayerId;
            return (
              <Card
                key={p.id}
                padding="md"
                className={`transition-all duration-300 ${
                  isActive ? 'ring-2 ring-blue-500 shadow-lg shadow-blue-500/30' : 'opacity-70'
                }`}
              >
                <div className="flex items-center gap-3">
                  <PlayerAvatar
                    player={p}
                    size="md"
                    gradient={isActive ? 'from-blue-500 to-blue-600' : 'from-gray-600 to-gray-700'}
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-lg">{p.name}</div>
                    <div className="text-sm text-gray-400">
                      <kbd className="px-2 py-0.5 bg-gray-700 rounded text-xs font-mono">
                        {p.key === ' ' ? 'Space' : p.key.toUpperCase()}
                      </kbd>
                    </div>
                  </div>
                  <div className={`text-2xl font-bold ${
                    p.score > 0 ? 'text-green-400' : p.score < 0 ? 'text-red-400' : 'text-gray-400'
                  }`}>
                    {p.score}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {currentPlayer && (
          <div className="text-center py-3 bg-blue-900/20 rounded-lg border border-blue-700/40">
            <span className="text-lg">
              <span className="text-blue-400 font-semibold">{currentPlayer.name}</span>
              <span className="text-gray-400"> {t('isSelectingQuestion')}</span>
            </span>
          </div>
        )}
      </div>

      <div className="grid gap-3">
        {board.topics.map(topic => (
          <div key={topic.id} className="grid grid-cols-6 gap-3">
            <div className="p-4 bg-gray-800 rounded-lg flex items-center justify-center font-semibold text-center border border-gray-700 shadow-md">
              {topic.name[language]}
            </div>
            {topic.questions.map(q => (
              <BoardQuestionCell
                key={q.id}
                question={q}
                devMode={devMode}
                topicId={topic.id}
                onSelect={handleSelectQuestion}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
