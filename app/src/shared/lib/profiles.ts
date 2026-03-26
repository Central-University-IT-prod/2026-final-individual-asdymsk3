const PROFILES_KEY = 'quiz-game-profiles';

export interface PlayerProfile {
  id: string;
  name: string;
  avatar: string;
  avatarFrame: string;
  avatarBg: string;
  createdAt: number;
}

export const loadProfiles = (): PlayerProfile[] => {
  try {
    const raw = localStorage.getItem(PROFILES_KEY);
    return raw ? (JSON.parse(raw) as PlayerProfile[]) : [];
  } catch {
    return [];
  }
};

export const saveProfiles = (profiles: PlayerProfile[]): void => {
  try {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  } catch {
    // ignore
  }
};

export const addProfile = (profile: Omit<PlayerProfile, 'id' | 'createdAt'>): PlayerProfile => {
  const profiles = loadProfiles();
  const existing = profiles.find(p => p.name.toLowerCase() === profile.name.toLowerCase());
  if (existing) {
    const updated = { ...existing, ...profile };
    saveProfiles(profiles.map(p => (p.id === existing.id ? updated : p)));
    return updated;
  }
  const newProfile: PlayerProfile = {
    ...profile,
    id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    createdAt: Date.now(),
  };
  saveProfiles([...profiles, newProfile]);
  return newProfile;
};

export const deleteProfile = (id: string): void => {
  saveProfiles(loadProfiles().filter(p => p.id !== id));
};

export const updateProfile = (id: string, updates: Partial<PlayerProfile>): void => {
  saveProfiles(loadProfiles().map(p => (p.id === id ? { ...p, ...updates } : p)));
};
