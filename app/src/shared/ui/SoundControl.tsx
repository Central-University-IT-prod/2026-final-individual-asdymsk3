import { useState, useEffect } from 'react';
import { soundManager } from '../lib/sounds';
import { Button } from './Button';
import { Card } from './Card';
import { Volume2, VolumeX, X } from 'lucide-react';

export const SoundControl = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [enabled, setEnabled] = useState(soundManager.getEnabled());
  const [volume, setVolume] = useState(soundManager.getVolume());

  useEffect(() => {
    soundManager.setEnabled(enabled);
  }, [enabled]);

  useEffect(() => {
    soundManager.setVolume(volume);
  }, [volume]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center shadow-lg transition-all hover:scale-110 text-gray-300"
      >
        {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
    );
  }

  return (
    <Card className="fixed bottom-4 right-4 w-72 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div className="text-base font-semibold">Sound Settings</div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-gray-400 hover:text-white"
        >
          <X size={18} />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm">Sound Effects</span>
          <Button
            size="sm"
            variant={enabled ? 'success' : 'secondary'}
            onClick={() => setEnabled(!enabled)}
          >
            {enabled ? 'ON' : 'OFF'}
          </Button>
        </div>

        {enabled && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Volume</span>
              <span className="text-sm text-gray-400">{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        )}

        <Button
          size="sm"
          variant="ghost"
          fullWidth
          onClick={() => soundManager.correct()}
          disabled={!enabled}
        >
          Test Sound
        </Button>
      </div>
    </Card>
  );
};
