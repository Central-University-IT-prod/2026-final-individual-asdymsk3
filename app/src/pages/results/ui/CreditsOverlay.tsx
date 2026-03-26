import type { Player } from '../../../entities/game/model/types';
import { type useTranslation, type Language } from '../../../shared/lib/i18n';
import { generateMeme } from '../../../shared/lib/memeGenerator';
import { PlayerAvatar } from '../../../shared/ui/PlayerAvatar';
import { Medal, X } from 'lucide-react';

interface CreditsOverlayProps {
  players: Player[];
  gameStats: { correctAnswers: Record<string, number>; wrongAnswers: Record<string, number>; buzzIns: Record<string, number> };
  language: Language;
  t: ReturnType<typeof useTranslation>;
  onClose: () => void;
  getMedalColor: (idx: number) => string;
  getMedalTextColor: (idx: number) => string;
}

export const CreditsOverlay = ({ players, gameStats, language, t, onClose, getMedalColor, getMedalTextColor }: CreditsOverlayProps) => {
  return (
    <div className="fixed inset-0 bg-black z-50 overflow-hidden">
      <button
        onClick={onClose}
        className="fixed top-4 right-4 z-60 flex items-center gap-1.5 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-white font-bold"
      >
        <X size={16} />
        {t('close')}
      </button>
      <div className="animate-credits px-8 pt-8 text-center">
        <div className="text-7xl font-bold mb-16 text-yellow-400">{t('theEnd')}</div>
        {players.map((p, idx) => (
          <div key={p.id} className="mb-20">
            <div className="flex justify-center mb-4">
              <PlayerAvatar player={p} size="xl" gradient={getMedalColor(idx)} />
            </div>
            <div className="flex items-center justify-center gap-3 text-4xl font-bold text-white mb-2">
              <Medal size={32} className={getMedalTextColor(idx)} />
              {p.name}
            </div>
            <div className="text-2xl text-gray-400 mb-4">{p.score} {t('points')}</div>
            <div className="text-xl italic text-yellow-400 max-w-lg mx-auto leading-relaxed">
              "{generateMeme(p, gameStats, idx, language)}"
            </div>
          </div>
        ))}
        <div className="text-3xl text-gray-400 mt-8 mb-32">{t('thanksForPlaying')}</div>
      </div>
    </div>
  );
};
