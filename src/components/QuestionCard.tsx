import { Question } from '../data/questions';
import OptionButton from './OptionButton';

type QuestionCardProps = {
  question: Question;
  selectedIndex: number | null;
  onSelect: (optionIndex: number) => void;
  disableOptions?: boolean;
};

export default function QuestionCard({
  question,
  selectedIndex,
  onSelect,
  disableOptions,
}: QuestionCardProps) {
  return (
    <div className="w-full space-y-3">
      <div className="rounded-3xl border border-white/70 bg-gradient-to-r from-[#c8e7f8] via-[#b8def5] to-[#a2d5f4] px-5 py-4 text-center shadow-sm">
        <p className="text-base font-semibold text-primary/80">
          {question.id}. {question.text}
        </p>
      </div>
      <div className="space-y-2.5">
        {question.options.map((option, idx) => (
          <OptionButton
            key={option}
            label={option}
            selected={selectedIndex === idx}
            onSelect={() => onSelect(idx)}
            disabled={disableOptions}
          />
        ))}
      </div>
    </div>
  );
}

