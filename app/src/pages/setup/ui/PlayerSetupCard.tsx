import { AVATARS, AVATAR_FRAMES, AVATAR_BACKGROUNDS } from '../../../shared/lib/avatars';
import type { PlayerProfile } from '../../../shared/lib/profiles';
import { type useTranslation } from '../../../shared/lib/i18n';
import { Card } from '../../../shared/ui/Card';
import { User, Save } from 'lucide-react';

const KEY_LABELS = ['A', 'L', 'Space', 'S', 'D', 'K'];

interface PlayerSetupCardProps {
  idx: number;
  name: string;
  avatar: string;
  avatarFrame: string;
  avatarBg: string;
  error: string;
  showAvatarPicker: boolean;
  showProfilePicker: boolean;
  profiles: PlayerProfile[];
  language: string;
  t: ReturnType<typeof useTranslation>;
  onAvatarToggle: () => void;
  onSelectAvatar: (avatar: string) => void;
  onNameChange: (value: string) => void;
  onLoadProfileToggle: () => void;
  onSaveProfile: () => void;
  onLoadProfile: (profile: PlayerProfile) => void;
  onDeleteProfile: (id: string) => void;
  onFrameChange: (frameClass: string) => void;
  onBgChange: (bgClass: string) => void;
}

export const PlayerSetupCard = ({
  idx, name, avatar, avatarFrame, avatarBg, error,
  showAvatarPicker, showProfilePicker, profiles, language, t,
  onAvatarToggle, onSelectAvatar, onNameChange, onLoadProfileToggle,
  onSaveProfile, onLoadProfile, onDeleteProfile, onFrameChange, onBgChange,
}: PlayerSetupCardProps) => {
  return (
    <Card padding="lg" className="transition-all duration-200 relative">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <button
            onClick={onAvatarToggle}
            className={`w-14 h-14 rounded-full bg-gradient-to-br ${avatarBg} flex items-center justify-center text-3xl shadow-lg hover:scale-110 transition-transform ${avatarFrame}`}
          >
            {avatar}
          </button>
          {showAvatarPicker && (
            <div className="absolute top-0 left-16 z-10 bg-gray-800 border-2 border-gray-700 rounded-lg p-3 shadow-2xl grid grid-cols-6 gap-2 w-64">
              {AVATARS.map(av => (
                <button key={av} onClick={() => onSelectAvatar(av)} className="text-2xl hover:scale-125 transition-transform p-1 hover:bg-gray-700 rounded">
                  {av}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 relative">
          <label className="block text-sm text-gray-400 mb-1">{t('player')} {idx + 1}</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={name}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder={`${t('player')} ${idx + 1}`}
              className={`flex-1 px-4 py-3 bg-gray-900 border rounded-lg focus:ring-2 transition-all text-lg ${
                error ? 'border-red-500 focus:border-red-400 focus:ring-red-500/20' : 'border-gray-700 focus:border-blue-500 focus:ring-blue-500/20'
              }`}
              maxLength={20}
            />
            <button onClick={onLoadProfileToggle} className="w-10 h-12 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center text-gray-300 transition-colors" title={t('loadProfile')}>
              <User size={16} />
            </button>
            {name.trim() && (
              <button onClick={onSaveProfile} className="w-10 h-12 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center text-gray-300 transition-colors" title={t('saveProfile')}>
                <Save size={16} />
              </button>
            )}
          </div>
          {error && <p className="mt-1 text-sm text-red-400">{error}</p>}

          {showProfilePicker && (
            <div className="absolute top-full left-0 right-0 z-20 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-2xl overflow-hidden">
              <div className="px-3 py-2 text-xs text-gray-400 border-b border-gray-700">{t('savedProfiles')}</div>
              {profiles.length === 0 ? (
                <div className="px-3 py-3 text-sm text-gray-500">{t('noProfiles')}</div>
              ) : (
                profiles.map(profile => (
                  <div key={profile.id} className="flex items-center gap-2 px-3 py-2 hover:bg-gray-700 cursor-pointer group">
                    <button onClick={() => onLoadProfile(profile)} className="flex items-center gap-2 flex-1 text-left">
                      <span className={`w-8 h-8 rounded-full bg-gradient-to-br ${profile.avatarBg} flex items-center justify-center text-lg ${profile.avatarFrame}`}>{profile.avatar}</span>
                      <span className="text-sm font-medium">{profile.name}</span>
                    </button>
                    <button onClick={() => onDeleteProfile(profile.id)} className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-300 text-xs px-1 transition-opacity">×</button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">{t('buzzKey')}</div>
          <kbd className="px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-lg font-mono font-bold">{KEY_LABELS[idx]}</kbd>
        </div>
      </div>

      <div className="mb-3">
        <div className="text-xs text-gray-400 mb-2">{t('avatarFrame')}</div>
        <div className="flex gap-2 flex-wrap">
          {AVATAR_FRAMES.map(frame => (
            <button
              key={frame.id}
              onClick={() => onFrameChange(frame.class)}
              title={language === 'ru' ? frame.labelRu : frame.label}
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${avatarBg} flex items-center justify-center text-sm transition-transform hover:scale-110 ${frame.class} ${
                avatarFrame === frame.class ? 'scale-110 opacity-100' : 'opacity-60'
              }`}
            >
              {avatar}
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs text-gray-400 mb-2">{t('avatarBg')}</div>
        <div className="flex gap-2 flex-wrap">
          {AVATAR_BACKGROUNDS.map(bg => (
            <button
              key={bg.id}
              onClick={() => onBgChange(bg.class)}
              title={language === 'ru' ? bg.labelRu : bg.label}
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${bg.class} transition-transform hover:scale-110 ${
                avatarBg === bg.class ? 'scale-125 ring-2 ring-white' : 'opacity-70'
              }`}
            />
          ))}
        </div>
      </div>
    </Card>
  );
};
