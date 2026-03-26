import { Cat, Scale, Zap } from 'lucide-react';
import type { Question } from '../../../entities/game/model/types';

interface BoardQuestionCellProps {
  question: Question;
  devMode: boolean;
  topicId: string;
  onSelect: (topicId: string, questionId: string) => void;
}

const getCellStyle = (question: Question, devMode: boolean): string => {
  if (question.played) {
    return 'bg-gray-950 text-gray-700 cursor-not-allowed border border-gray-800';
  }
  if (devMode && question.type !== 'regular') {
    if (question.type === 'cat') {
      return 'bg-orange-600 hover:bg-orange-500 active:scale-95 cursor-pointer border-2 border-orange-400 shadow-lg hover:scale-105';
    }
    if (question.type === 'auction') {
      return 'bg-purple-600 hover:bg-purple-500 active:scale-95 cursor-pointer border-2 border-purple-400 shadow-lg hover:scale-105';
    }
    if (question.type === 'double') {
      return 'bg-yellow-600 hover:bg-yellow-500 active:scale-95 cursor-pointer border-2 border-yellow-400 shadow-lg hover:scale-105';
    }
  }
  return 'bg-blue-600 hover:bg-blue-500 active:scale-95 cursor-pointer border border-blue-700 shadow-md hover:scale-105';
};

const getCellIcon = (question: Question, devMode: boolean): React.ReactNode => {
  if (!devMode || question.played || question.type === 'regular') return null;
  if (question.type === 'cat') return <Cat size={14} />;
  if (question.type === 'auction') return <Scale size={14} />;
  if (question.type === 'double') return <Zap size={14} />;
  return null;
};

export const BoardQuestionCell = ({ question, devMode, topicId, onSelect }: BoardQuestionCellProps) => {
  const icon = getCellIcon(question, devMode);

  return (
    <button
      onClick={() => onSelect(topicId, question.id)}
      disabled={question.played}
      className={`relative p-4 rounded-lg transition-all duration-200 ${getCellStyle(question, devMode)}`}
    >
      <div className="text-2xl font-bold">
        {question.played ? '—' : question.value}
      </div>
      {icon && (
        <div className="absolute top-1 right-1 animate-pulse">
          {icon}
        </div>
      )}
    </button>
  );
};
