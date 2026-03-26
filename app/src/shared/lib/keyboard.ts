import { useEffect } from 'react';

export const useKeyPress = (
  targetKeys: string[],
  handler: (key: string) => void,
  enabled = true
) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (targetKeys.map(k => k.toLowerCase()).includes(key)) {
        e.preventDefault();
        handler(e.key);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [targetKeys, handler, enabled]);
};
