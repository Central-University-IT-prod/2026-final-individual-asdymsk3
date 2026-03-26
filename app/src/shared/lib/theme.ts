export type Theme = 'dark' | 'light';

const THEME_KEY = 'quiz-game-theme';

export const loadTheme = (): Theme => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return (saved === 'light' ? 'light' : 'dark') as Theme;
  } catch {
    return 'dark';
  }
};

export const saveTheme = (theme: Theme): void => {
  try {
    localStorage.setItem(THEME_KEY, theme);
    applyTheme(theme);
  } catch (error) {
    console.error('Failed to save theme:', error);
  }
};

export const applyTheme = (theme: Theme): void => {
  if (theme === 'light') {
    document.documentElement.classList.add('light');
  } else {
    document.documentElement.classList.remove('light');
  }
};

export const toggleTheme = (current: Theme): Theme => {
  const newTheme = current === 'dark' ? 'light' : 'dark';
  saveTheme(newTheme);
  return newTheme;
};
