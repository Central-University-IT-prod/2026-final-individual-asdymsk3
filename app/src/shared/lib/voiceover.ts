export const isVoiceoverSupported = (): boolean => {
  return 'speechSynthesis' in window;
};

const VOICE_KEY = (lang: 'en' | 'ru') => `quiz-voice-${lang}`;

export const getAvailableVoices = (lang: 'en' | 'ru'): SpeechSynthesisVoice[] => {
  if (!isVoiceoverSupported()) return [];
  const prefix = lang === 'ru' ? 'ru' : 'en';
  const seen = new Set<string>();
  return window.speechSynthesis.getVoices().filter(v => {
    if (!v.lang.toLowerCase().startsWith(prefix)) return false;
    if (seen.has(v.voiceURI)) return false;
    seen.add(v.voiceURI);
    return true;
  });
};

export const getSavedVoiceURI = (lang: 'en' | 'ru'): string | null => {
  try { return localStorage.getItem(VOICE_KEY(lang)); } catch { return null; }
};

export const saveVoiceURI = (lang: 'en' | 'ru', uri: string): void => {
  try { localStorage.setItem(VOICE_KEY(lang), uri); } catch {}
};

export const speak = (text: string, lang: 'en' | 'ru'): void => {
  if (!isVoiceoverSupported()) return;
  const voices = getAvailableVoices(lang);
  if (voices.length === 0) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = lang === 'ru' ? 'ru-RU' : 'en-US';
  const savedURI = getSavedVoiceURI(lang);
  const voice = (savedURI ? voices.find(v => v.voiceURI === savedURI) : null) ?? voices[0];
  utterance.voice = voice;
  window.speechSynthesis.speak(utterance);
};

export const stopSpeech = (): void => {
  if (isVoiceoverSupported()) window.speechSynthesis.cancel();
};
