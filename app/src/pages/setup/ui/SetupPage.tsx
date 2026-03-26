import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../../shared/lib/hooks';
import { setupPlayers, startRound, setHostMessage } from '../../../entities/game';
import { getRandomAvatar, AVATAR_BACKGROUNDS } from '../../../shared/lib/avatars';
import { useTranslation } from '../../../shared/lib/i18n';
import { getLocalizedReaction } from '../../../shared/lib/hostReactions';
import { loadProfiles, addProfile, deleteProfile, type PlayerProfile } from '../../../shared/lib/profiles';
import { Button } from '../../../shared/ui/Button';
import { Card } from '../../../shared/ui/Card';
import { PlayerSetupCard } from './PlayerSetupCard';

const AVAILABLE_KEYS = ['a', 'l', ' ', 's', 'd', 'k'];

export const SetupPage = () => {
  const dispatch = useAppDispatch();
  const { language } = useAppSelector(state => state.game);
  const t = useTranslation(language);
  const [playerCount, setPlayerCount] = useState(3);
  const [names, setNames] = useState(['', '', '']);
  const [avatars, setAvatars] = useState([getRandomAvatar(), getRandomAvatar(), getRandomAvatar()]);
  const [showAvatarPicker, setShowAvatarPicker] = useState<number | null>(null);
  const [avatarFrames, setAvatarFrames] = useState<string[]>(Array(3).fill(''));
  const [avatarBgs, setAvatarBgs] = useState<string[]>(
    Array(3).fill('').map((_, i) => AVATAR_BACKGROUNDS[i % AVATAR_BACKGROUNDS.length].class)
  );
  const [errors, setErrors] = useState<string[]>([]);
  const [showProfilePicker, setShowProfilePicker] = useState<number | null>(null);
  const [profiles, setProfiles] = useState<PlayerProfile[]>(() => loadProfiles());

  const updatePlayerCount = (count: number) => {
    setPlayerCount(count);
    setNames(Array(count).fill('').map((_, i) => names[i] || ''));
    setAvatars(Array(count).fill('').map((_, i) => avatars[i] || getRandomAvatar()));
    setAvatarFrames(Array(count).fill('').map((_, i) => avatarFrames[i] ?? ''));
    setAvatarBgs(Array(count).fill('').map((_, i) => avatarBgs[i] ?? AVATAR_BACKGROUNDS[i % AVATAR_BACKGROUNDS.length].class));
  };

  const handleStart = () => {
    const newErrors = names.map(name => name.trim() === '' ? t('nameRequired') : '');
    if (newErrors.some(e => e !== '')) { setErrors(newErrors); return; }
    setErrors([]);
    const players = names.map((name, idx) => ({
      name: name.trim(), key: AVAILABLE_KEYS[idx],
      avatar: avatars[idx], avatarFrame: avatarFrames[idx], avatarBg: avatarBgs[idx],
    }));
    dispatch(setupPlayers(players));
    dispatch(startRound(1));
    dispatch(setHostMessage(getLocalizedReaction('gameStart', language)));
  };

  const handleLoadProfile = (idx: number, profile: PlayerProfile) => {
    const n = [...names]; n[idx] = profile.name; setNames(n);
    const a = [...avatars]; a[idx] = profile.avatar; setAvatars(a);
    const f = [...avatarFrames]; f[idx] = profile.avatarFrame; setAvatarFrames(f);
    const b = [...avatarBgs]; b[idx] = profile.avatarBg; setAvatarBgs(b);
    setShowProfilePicker(null);
  };

  const handleSaveProfile = (idx: number) => {
    if (!names[idx].trim()) return;
    addProfile({ name: names[idx].trim(), avatar: avatars[idx], avatarFrame: avatarFrames[idx], avatarBg: avatarBgs[idx] });
    setProfiles(loadProfiles());
  };

  return (
    <div className="max-w-3xl mx-auto animate-page-enter">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold mb-3 text-white">{t('quizGame')}</h2>
        <p className="text-gray-400 text-lg">{t('enterNames')}</p>
      </div>

      <Card padding="md" className="mb-6">
        <div className="text-center">
          <div className="text-sm text-gray-400 mb-3">{t('numberOfPlayers')}</div>
          <div className="flex gap-2 justify-center">
            {[2, 3, 4, 5, 6].map(count => (
              <Button key={count} size="sm" variant={playerCount === count ? 'primary' : 'secondary'} onClick={() => updatePlayerCount(count)}>
                {count}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      <div className="space-y-4 mb-8">
        {names.map((name, idx) => (
          <PlayerSetupCard
            key={idx}
            idx={idx}
            name={name}
            avatar={avatars[idx]}
            avatarFrame={avatarFrames[idx]}
            avatarBg={avatarBgs[idx]}
            error={errors[idx] || ''}
            showAvatarPicker={showAvatarPicker === idx}
            showProfilePicker={showProfilePicker === idx}
            profiles={profiles}
            language={language}
            t={t}
            onAvatarToggle={() => setShowAvatarPicker(showAvatarPicker === idx ? null : idx)}
            onSelectAvatar={(avatar) => { const a = [...avatars]; a[idx] = avatar; setAvatars(a); setShowAvatarPicker(null); }}
            onNameChange={(value) => {
              const n = [...names]; n[idx] = value; setNames(n);
              if (errors[idx]) { const e = [...errors]; e[idx] = ''; setErrors(e); }
            }}
            onLoadProfileToggle={() => setShowProfilePicker(showProfilePicker === idx ? null : idx)}
            onSaveProfile={() => handleSaveProfile(idx)}
            onLoadProfile={(profile) => handleLoadProfile(idx, profile)}
            onDeleteProfile={(id) => { deleteProfile(id); setProfiles(loadProfiles()); }}
            onFrameChange={(frameClass) => { const f = [...avatarFrames]; f[idx] = frameClass; setAvatarFrames(f); }}
            onBgChange={(bgClass) => { const b = [...avatarBgs]; b[idx] = bgClass; setAvatarBgs(b); }}
          />
        ))}
      </div>

      <Button onClick={handleStart} size="xl" fullWidth className="shadow-2xl">
        {t('startGame')}
      </Button>
    </div>
  );
};
