import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../lib/hooks';
import { setHostMessage } from '../../entities/game';
import { Bot } from 'lucide-react';

export const HostMessage = () => {
  const dispatch = useAppDispatch();
  const hostMessage = useAppSelector(state => state.game.hostMessage);

  useEffect(() => {
    if (!hostMessage) return;
    const timer = setTimeout(() => {
      dispatch(setHostMessage(null));
    }, 4000);
    return () => clearTimeout(timer);
  }, [hostMessage, dispatch]);

  if (!hostMessage) return null;

  return (
    <div className="fixed bottom-4 left-4 max-w-xs z-50 animate-page-enter">
      <div className="bg-gray-800 border border-gray-600 rounded-xl shadow-xl p-4 flex items-start gap-3">
        <div className="flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center text-gray-300">
            <Bot size={20} />
          </div>
          <div className="text-xs text-gray-400 text-center mt-1">Alex</div>
        </div>
        <div className="flex-1 text-sm text-gray-200 leading-relaxed pt-1">
          {hostMessage}
        </div>
      </div>
    </div>
  );
};
