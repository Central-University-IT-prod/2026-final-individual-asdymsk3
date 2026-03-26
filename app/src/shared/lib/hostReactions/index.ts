import { REACTIONS } from './en';
import { REACTIONS_RU } from './ru';

export type ReactionKey = keyof typeof REACTIONS;

export const getReaction = (key: ReactionKey): string => {
  const phrases = REACTIONS[key];
  return phrases[Math.floor(Math.random() * phrases.length)];
};

export const getLocalizedReaction = (key: string, language: 'en' | 'ru'): string => {
  const reactions = language === 'ru' ? REACTIONS_RU : REACTIONS;
  const typedKey = key as ReactionKey;
  if (!reactions[typedKey]) return '';
  const phrases = reactions[typedKey];
  return phrases[Math.floor(Math.random() * phrases.length)];
};
