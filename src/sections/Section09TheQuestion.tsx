import { Check, RotateCcw } from 'lucide-react';
import {
  CLIMAX_QUESTIONS,
  QUESTION_SECTION_COPY,
} from '@/content/questionsData';
import type { BinaryAnswer } from '@/content/types';
import { useExperience } from '@/context/ExperienceContext';
import { EditorialRule } from '@/components/layout/EditorialRule';

interface Section09TheQuestionProps {
  onFinalAnswerChange?: (answer: BinaryAnswer) => void;
}

export function Section09TheQuestion({
  onFinalAnswerChange,
}: Section09TheQuestionProps) {
  const { climaxAnswers, setClimaxAnswer } = useExperience();

  const handleSelect = (
    questionId: number,
    choice: Exclude<BinaryAnswer, null>,
    isFinal?: boolean
  ) => {
    const current = climaxAnswers[questionId] ?? null;
    // Clicking the already-selected option toggles back to undecided cleanly
    const next: BinaryAnswer = current === choice ? null : choice;
    setClimaxAnswer(questionId, next);
    if (isFinal) {
      onFinalAnswerChange?.(next);
    }
  };

  const handleClearFinal = () => {
    setClimaxAnswer(5, null);
    onFinalAnswerChange?.(null);
  };

  const leadQuestions = CLIMAX_QUESTIONS.filter((q) => !q.isFinal);
  const finalQuestion = CLIMAX_QUESTIONS.find((q) => q.isFinal);
  const finalAnswer = finalQuestion
    ? (climaxAnswers[finalQuestion.id] ?? null)
    : null;

  return (
    <section
      id="the-question"
      aria-labelledby="the-question-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-10 sm:mb-12">
        <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6">
          <span className="editorial-kicker">
            SEC. {QUESTION_SECTION_COPY.sectionNumber} —{' '}
            {QUESTION_SECTION_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {QUESTION_SECTION_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <h2
              id="the-question-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {QUESTION_SECTION_COPY.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7">
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              &ldquo;{QUESTION_SECTION_COPY.description}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Questions 1–4: Quiet Editorial Checklist */}
      <ol className="mx-auto max-w-[54rem] divide-y divide-[var(--color-rule-subtle)] border-y border-[var(--color-rule)]">
        {leadQuestions.map((q) => {
          const answer = climaxAnswers[q.id] ?? null;
          return (
            <li
              key={q.id}
              className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-baseline gap-4 pr-2">
                <span className="font-editorial-mono text-xs text-[var(--color-ink-muted)] shrink-0">
                  {String(q.id).padStart(2, '0')}
                </span>
                <p className="font-display text-lg sm:text-xl font-medium leading-snug text-[var(--color-ink)]">
                  {q.text}
                </p>
              </div>

              <div
                role="radiogroup"
                aria-label={q.text}
                className="inline-flex items-center gap-2.5 self-start sm:self-center shrink-0"
              >
                {(['yes', 'no'] as const).map((opt) => {
                  const isSelected = answer === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelect(q.id, opt)}
                      className={`inline-flex items-center gap-2 px-4 py-2 border text-[11px] font-editorial-mono uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] ${
                        isSelected
                          ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                          : 'border-[var(--color-rule-subtle)] bg-[var(--color-paper)] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-3.5 w-3.5 items-center justify-center border ${
                          isSelected
                            ? 'border-[var(--color-paper)] bg-[var(--color-paper)] text-[var(--color-ink)]'
                            : 'border-[var(--color-rule-subtle)]'
                        }`}
                      >
                        {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      <span>{opt.toUpperCase()}</span>
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Question 5: Special Editorial Emphasis */}
      {finalQuestion && (
        <div className="mx-auto max-w-[54rem] mt-10 sm:mt-14 border-2 border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-7 sm:p-11 md:p-14 text-center relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border border-[var(--color-rule-hairline)]"
          />

          <div className="relative z-10">
            <p className="editorial-kicker mb-4">Question 05 · The Final Ask</p>

            <h3 className="font-display text-3xl sm:text-4xl md:text-[3rem] font-semibold tracking-[-0.02em] leading-[1.12] text-[var(--color-ink)]">
              {finalQuestion.text}
            </h3>

            <p className="mt-4 font-letter italic text-lg sm:text-xl text-[var(--color-ink-muted)]">
              Answer honestly — there is no right or wrong choice here.
            </p>

            <div
              role="radiogroup"
              aria-label={finalQuestion.text}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              {(['yes', 'no'] as const).map((opt) => {
                const isSelected = finalAnswer === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelect(finalQuestion.id, opt, true)}
                    className={`w-full sm:w-44 inline-flex items-center justify-center gap-3 px-7 py-4 border text-xs font-editorial-mono uppercase tracking-[0.22em] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] ${
                      isSelected
                        ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]'
                        : 'border-[var(--color-rule)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:bg-[var(--color-paper-alt)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center border ${
                        isSelected
                          ? 'border-[var(--color-paper)] bg-[var(--color-paper)] text-[var(--color-ink)]'
                          : 'border-[var(--color-rule-subtle)]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </span>
                    <span>{opt.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>

            {finalAnswer && (
              <div className="mt-6 flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleClearFinal}
                  className="inline-flex items-center gap-1.5 text-[10px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] underline underline-offset-4 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Clear selection (Undecided)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
