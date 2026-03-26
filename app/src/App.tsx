import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from './shared/lib/hooks';
import { loadState, setHostMessage, clearPendingHostReaction } from './entities/game';
import { loadGameState, saveGameState } from './shared/lib/persistence';
import { loadTheme, applyTheme, type Theme } from './shared/lib/theme';
import { isVoiceoverSupported, getAvailableVoices, getSavedVoiceURI } from './shared/lib/voiceover';
import { getLocalizedReaction } from './shared/lib/hostReactions';
import { SetupPage } from './pages/setup';
import { BoardPage } from './pages/board';
import { QuestionPage } from './pages/question';
import { CatPage } from './pages/cat';
import { AuctionPage } from './pages/auction';
import { FinalPage } from './pages/final';
import { ResultsPage } from './pages/results';
import { RoundCompletePage } from './pages/round-complete';
import { StatisticsPage } from './pages/statistics';
import { DoublePage } from './pages/double';
import { DevPanel } from './shared/ui/DevPanel';
import { SoundControl } from './shared/ui/SoundControl';
import { HostMessage } from './shared/ui/HostMessage';
import { AppHeader } from './shared/ui/AppHeader';

function App() {
  const dispatch = useAppDispatch();
  const gameState = useAppSelector(state => state.game);
  const { language, pendingHostReaction } = gameState;

  const [showStats, setShowStats] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState(() => getSavedVoiceURI(language) ?? '');

  useEffect(() => {
    if (!isVoiceoverSupported()) return;
    const load = () => setVoices(getAvailableVoices(language));
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, [language]);

  useEffect(() => {
    setSelectedVoiceURI(getSavedVoiceURI(language) ?? '');
  }, [language]);

  useEffect(() => {
    if (pendingHostReaction) {
      dispatch(setHostMessage(getLocalizedReaction(pendingHostReaction, language)));
      dispatch(clearPendingHostReaction());
    }
  }, [pendingHostReaction, language, dispatch]);

  useEffect(() => {
    const saved = loadGameState();
    if (saved) dispatch(loadState(saved));
    const savedTheme = loadTheme();
    setTheme(savedTheme);
    applyTheme(savedTheme);
  }, [dispatch]);

  useEffect(() => {
    if (gameState.phase !== 'setup' || gameState.players.length > 0) {
      saveGameState(gameState);
    }
  }, [gameState]);

  const renderPage = () => {
    switch (gameState.phase) {
      case 'setup': return <SetupPage />;
      case 'round1':
      case 'round2': return <BoardPage />;
      case 'round1_complete': return <RoundCompletePage />;
      case 'question': return <QuestionPage />;
      case 'cat': return <CatPage />;
      case 'double': return <DoublePage />;
      case 'auction': return <AuctionPage />;
      case 'final': return <FinalPage />;
      case 'results': return <ResultsPage />;
      default: return <SetupPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto p-8">
        <AppHeader
          theme={theme}
          voices={voices}
          selectedVoiceURI={selectedVoiceURI}
          onThemeToggle={setTheme}
          onVoiceChange={setSelectedVoiceURI}
          onShowStats={() => setShowStats(true)}
        />
        <main>{renderPage()}</main>
      </div>
      <DevPanel />
      <SoundControl />
      <HostMessage />
      {showStats && <StatisticsPage onClose={() => setShowStats(false)} />}
    </div>
  );
}

export default App;
