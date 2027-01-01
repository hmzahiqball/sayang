import { ArrowLeft, Pencil, RotateCcw } from 'lucide-react';
import { COUPLE_QUIZ_COPY } from '@/content/storyConfig';
import type { PersonChoice, QuizQuestion } from '@/content/types';

interface QuizSummarySheetProps {
  questions: QuizQuestion[];
  answers: Record<number, PersonChoice>;
  onEditQuestion: (index: number) => void;
  onReviewAll: () => void;
  onRestart: () => void;
}

export function QuizSummarySheet({
  questions,
  answers,
  onEditQuestion,
  onReviewAll,
  onRestart,
}: QuizSummarySheetProps) {
  return (
    <div className="w-full">
      {/* Completion Editorial Header */}
      <div className="pb-6 border-b border-[var(--color-rule)]">
        <p className="editorial-kicker mb-2">All 10 Questions Answered</p>
        <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[var(--color-ink)]">
          {COUPLE_QUIZ_COPY.completionHeadline}
        </h3>
        <p className="mt-3 max-w-[42rem] font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
          &ldquo;{COUPLE_QUIZ_COPY.completionBody}&rdquo;
        </p>
      </div>

      {/* Editorial Answer Ledger (No points, no winner/loser) */}
      <ol
        aria-label="Summary of selected answers"
        className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-8 divide-y divide-[var(--color-rule-hairline)] md:divide-y-0"
      >
        {questions.map((q, idx) => {
          const choice = answers[q.id];
          const numStr = String(idx + 1).padStart(2, '0');
          return (
            <li
              key={q.id}
              className="py-4 md:border-b md:border-[var(--color-rule-hairline)] flex items-start justify-between gap-4"
            >
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-editorial-mono text-[11px] text-[var(--color-ink-muted)] shrink-0">
                  {numStr}
                </span>
                <p className="font-letter text-base sm:text-[1.05rem] leading-snug text-[var(--color-ink-soft)]">
                  {q.prompt}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="px-2.5 py-1 border border-[var(--color-rule)] bg-[var(--color-paper)] font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink)] font-medium">
                  {choice ? choice.toUpperCase() : '—'}
                </span>
                <button
                  type="button"
                  onClick={() => onEditQuestion(idx)}
                  aria-label={`Change answer for question ${idx + 1}`}
                  className="p-1.5 border border-transparent text-[var(--color-ink-muted)] hover:border-[var(--color-rule-subtle)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Summary Actions: Review & Restart */}
      <div className="mt-8 pt-5 border-t border-[var(--color-rule-subtle)] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onReviewAll}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--color-rule)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Review Answers</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-4 py-2.5 border border-[var(--color-rule-subtle)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Restart Quiz</span>
        </button>
      </div>
    </div>
  );
}
