import type { Player } from '../../entities/game/model/types';

interface PlayerAvatarProps {
  player: Player;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  gradient?: string;
  frame?: string;
}

export const PlayerAvatar = ({ player, size = 'md', gradient = 'from-blue-400 to-blue-600', frame }: PlayerAvatarProps) => {
  const sizes = {
    sm: 'w-10 h-10 text-lg',
    md: 'w-12 h-12 text-xl',
    lg: 'w-14 h-14 text-2xl',
    xl: 'w-16 h-16 text-3xl',
  };

  const effectiveGradient = player.avatarBg || gradient;
  const effectiveFrame = frame ?? player.avatarFrame ?? '';

  return (
    <div className={`${sizes[size]} rounded-full bg-gradient-to-br ${effectiveGradient} flex items-center justify-center font-bold text-white shadow-lg ${effectiveFrame}`}>
      {player.avatar || player.name.charAt(0).toUpperCase()}
    </div>
  );
};
