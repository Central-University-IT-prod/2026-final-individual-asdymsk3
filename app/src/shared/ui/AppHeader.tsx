import { useAppDispatch, useAppSelector } from '../lib/hooks';
import { toggleDevMode, setLanguage, toggleVoiceover } from '../../entities/game';
import { saveLanguage, useTranslation } from '../lib/i18n';
import { saveVoiceURI } from '../lib/voiceover';
import { toggleTheme, type Theme } from '../lib/theme';
import { Volume2, VolumeX, Sun, Moon, BarChart2 } from 'lucide-react';

interface AppHeaderProps {
  theme: Theme;
  voices: SpeechSynthesisVoice[];
  selectedVoiceURI: string;
  onThemeToggle: (theme: Theme) => void;
  onVoiceChange: (uri: string) => void;
  onShowStats: () => void;
}

export const AppHeader = ({
  theme,
  voices,
  selectedVoiceURI,
  onThemeToggle,
  onVoiceChange,
  onShowStats,
}: AppHeaderProps) => {
  const dispatch = useAppDispatch();
  const { language, voiceoverEnabled, devMode } = useAppSelector(state => state.game);
  const t = useTranslation(language);

  const handleLanguageToggle = () => {
    const newLang = language === 'en' ? 'ru' : 'en';
    dispatch(setLanguage(newLang));
    saveLanguage(newLang);
  };

  return (
    <header role="banner" className="flex justify-between items-center mb-8">
      <h1 className="text-3xl font-bold text-white">{t('quizGame')}</h1>
      <div className="flex gap-2 items-center">
        <button
          onClick={handleLanguageToggle}
          className="w-10 h-8 bg-gray-700 hover:bg-gray-600 rounded text-sm font-bold"
          title="Change language"
        >
          {language === 'en' ? 'RU' : 'EN'}
        </button>
        <button
          onClick={() => dispatch(toggleVoiceover())}
          className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded flex items-center justify-center"
          title={t('voiceover')}
        >
          {voiceoverEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
        {voiceoverEnabled && voices.length > 0 && (
          <select
            value={selectedVoiceURI || voices[0]?.voiceURI || ''}
            onChange={(e) => {
              saveVoiceURI(language, e.target.value);
              onVoiceChange(e.target.value);
            }}
            className="px-2 py-1 bg-gray-700 hover:bg-gray-600 rounded text-sm text-white max-w-40 truncate"
            title="Select voice"
          >
            {voices.map((v, i) => (
              <option key={i} value={v.voiceURI}>{v.name}</option>
            ))}
          </select>
        )}
        <button
          onClick={() => onThemeToggle(toggleTheme(theme))}
          className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded flex items-center justify-center"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <button
          onClick={onShowStats}
          className="h-8 px-3 bg-gray-700 hover:bg-gray-600 rounded text-sm flex items-center gap-1.5 min-w-[5rem]"
        >
          <BarChart2 size={14} />
          <span>{t('stats')}</span>
        </button>
        <button
          onClick={() => dispatch(toggleDevMode())}
          className="h-8 px-3 bg-gray-700 hover:bg-gray-600 rounded text-sm min-w-[5.5rem]"
        >
          Dev: {devMode ? 'ON' : 'OFF'}
        </button>
      </div>
    </header>
  );
};
