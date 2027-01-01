import { Check } from 'lucide-react';
import type { PersonChoice, QuizQuestion } from '@/content/types';

interface QuizQuestionCardProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  selectedChoice?: PersonChoice;
  onSelect: (choice: PersonChoice) => void;
}

const CHOICES: Array<{
  id: PersonChoice;
  code: string;
  label: string;
  note: string;
}> = [
  { id: 'putra', code: 'A', label: 'PUTRA', note: 'Pick Putra' },
  { id: 'salva', code: 'B', label: 'SALVA', note: 'Pick Salva' },
];

export function QuizQuestionCard({
  question,
  questionIndex,
  totalQuestions,
  selectedChoice,
  onSelect,
}: QuizQuestionCardProps) {
  const numStr = String(questionIndex + 1).padStart(2, '0');
  const totalStr = String(totalQuestions).padStart(2, '0');

  return (
    <div className="w-full">
      {/* Question Header */}
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--color-rule-subtle)]">
        <span className="editorial-kicker">
          Question {numStr} of {totalStr}
        </span>
        <span className="font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
          {selectedChoice
            ? `Selected: ${selectedChoice.toUpperCase()}`
            : 'Choose one'}
        </span>
      </div>

      {/* Prominent Serif Prompt */}
      <div className="py-8 sm:py-10 min-h-[8.5rem] sm:min-h-[9.5rem] flex items-center">
        <h3 className="font-display text-2xl sm:text-3xl md:text-[2.15rem] font-medium tracking-[-0.02em] leading-[1.2] text-[var(--color-ink)]">
          {question.prompt}
        </h3>
      </div>

      {/* Two Editorial Ballot Choices: PUTRA vs SALVA */}
      <div
        role="radiogroup"
        aria-label={question.prompt}
        className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      >
        {CHOICES.map((option) => {
          const isSelected = selectedChoice === option.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelect(option.id)}
              className={`group relative text-left p-5 sm:p-6 border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] ${
                isSelected
                  ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                  : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:bg-[var(--color-paper-alt)]'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`font-editorial-mono text-[10px] uppercase tracking-[0.18em] ${
                    isSelected
                      ? 'text-[var(--color-paper)]/75'
                      : 'text-[var(--color-ink-muted)]'
                  }`}
                >
                  Option {option.code}
                </span>

                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 items-center justify-center border transition-colors ${
                    isSelected
                      ? 'border-[var(--color-paper)] bg-[var(--color-paper)] text-[var(--color-ink)]'
                      : 'border-[var(--color-rule-subtle)] bg-transparent'
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[2.5]" />}
                </span>
              </div>

              <span className="block font-display text-2xl sm:text-[1.75rem] font-semibold tracking-[0.04em]">
                {option.label}
              </span>
              <span
                className={`mt-1 block font-letter italic text-sm ${
                  isSelected
                    ? 'text-[var(--color-paper)]/80'
                    : 'text-[var(--color-ink-muted)]'
                }`}
              >
                {isSelected ? 'Your pick for this question' : option.note}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
