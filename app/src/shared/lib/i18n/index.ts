import { translationsEn } from './en';
import { translationsRu } from './ru';

export type Language = 'en' | 'ru';

const LANG_KEY = 'quiz-game-language';

export const translations = {
  en: translationsEn,
  ru: translationsRu,
};

export const loadLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return (saved === 'ru' ? 'ru' : 'en') as Language;
  } catch {
    return 'en';
  }
};

export const saveLanguage = (lang: Language): void => {
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (error) {
    console.error('Failed to save language:', error);
  }
};

export const useTranslation = (lang: Language) => {
  return (key: keyof typeof translationsEn): string => {
    return translations[lang][key] || translations.en[key];
  };
};
