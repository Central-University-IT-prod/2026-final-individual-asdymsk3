import type { Question } from '../../entities/game/model/types';

interface QuestionMediaProps {
  question: Question;
}

export const QuestionMedia = ({ question }: QuestionMediaProps) => {
  if (!question.mediaUrl) return null;

  if (question.mediaType === 'video') {
    return (
      <div className="mb-6 rounded-lg overflow-hidden shadow-lg">
        <video
          src={question.mediaUrl}
          controls
          className="w-full max-h-96 bg-black"
        >
          Your browser does not support video playback.
        </video>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-lg overflow-hidden shadow-lg">
      <img
        src={question.mediaUrl}
        alt="Question media"
        className="w-full max-h-96 object-contain bg-gray-950"
      />
    </div>
  );
};
