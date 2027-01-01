import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COUPLE_QUIZ_COPY } from '@/content/storyConfig';
import { COUPLE_QUIZ_QUESTIONS } from '@/content/quizData';
import type { PersonChoice } from '@/content/types';
import { useExperience } from '@/context/ExperienceContext';
import { EditorialRule } from '@/components/layout/EditorialRule';
import { QuizQuestionCard } from '@/components/games/QuizQuestionCard';
import { QuizSummarySheet } from '@/components/games/QuizSummarySheet';

export function Section07CoupleQuiz() {
  const { reducedMotion } = useExperience();
  const [answers, setAnswers] = useState<Record<number, PersonChoice>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const totalQuestions = COUPLE_QUIZ_QUESTIONS.length;
  const currentQuestion = COUPLE_QUIZ_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === totalQuestions;
  const currentChoice = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  const handleSelectChoice = useCallback(
    (choice: PersonChoice) => {
      if (!currentQuestion) return;
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: choice,
      }));
    },
    [currentQuestion]
  );

  const handlePrev = useCallback(() => {
    setCurrentIndex((idx) => Math.max(0, idx - 1));
  }, []);

  const handleNextOrFinish = useCallback(() => {
    if (!isLast) {
      setCurrentIndex((idx) => Math.min(totalQuestions - 1, idx + 1));
      return;
    }
    if (allAnswered) {
      setShowSummary(true);
    }
  }, [isLast, totalQuestions, allAnswered]);

  const handleEditQuestion = useCallback((index: number) => {
    setCurrentIndex(index);
    setShowSummary(false);
  }, []);

  const handleReviewAll = useCallback(() => {
    setCurrentIndex(0);
    setShowSummary(false);
  }, []);

  const handleRestart = useCallback(() => {
    setAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
  }, []);

  const firstUnansweredIndex = COUPLE_QUIZ_QUESTIONS.findIndex(
    (q) => !answers[q.id]
  );

  return (
    <section
      id="couple-quiz"
      aria-labelledby="couple-quiz-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6">
          <span className="editorial-kicker">
            SEC. {COUPLE_QUIZ_COPY.sectionNumber} —{' '}
            {COUPLE_QUIZ_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {COUPLE_QUIZ_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <h2
              id="couple-quiz-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {COUPLE_QUIZ_COPY.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7">
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              &ldquo;{COUPLE_QUIZ_COPY.description}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Editorial Ballot Container */}
      <div className="border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-5 sm:p-8 md:p-10">
        {!showSummary ? (
          <>
            {/* Top Progress & Clickable Question Step Strip */}
            <div className="mb-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--color-rule-subtle)]">
              <div className="flex items-center gap-3">
                <span className="font-editorial-mono text-xs uppercase tracking-[0.16em] text-[var(--color-ink)] font-medium">
                  {String(currentIndex + 1).padStart(2, '0')} /{' '}
                  {String(totalQuestions).padStart(2, '0')}
                </span>
                <span
                  aria-hidden="true"
                  className="h-3 w-px bg-[var(--color-rule-subtle)]"
                />
                <span className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                  {answeredCount} of {totalQuestions} Answered
                </span>
              </div>

              {/* 10 Step Indicators */}
              <nav
                aria-label="Quiz question progress"
                className="flex flex-wrap items-center gap-1.5"
              >
                {COUPLE_QUIZ_QUESTIONS.map((q, idx) => {
                  const isCurrent = idx === currentIndex;
                  const isAnswered = Boolean(answers[q.id]);
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      aria-current={isCurrent ? 'step' : undefined}
                      aria-label={`Question ${idx + 1}${
                        isAnswered ? `, answered ${answers[q.id]}` : ', unanswered'
                      }`}
                      className={`h-7 w-7 font-editorial-mono text-[10px] border transition-colors cursor-pointer ${
                        isCurrent
                          ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)] font-semibold'
                          : isAnswered
                            ? 'border-[var(--color-rule)] bg-[#dcd5c6] text-[var(--color-ink)]'
                            : 'border-[var(--color-rule-subtle)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Active Question Card with Restrained Transition */}
            <AnimatePresence mode="wait">
              {currentQuestion && (
                <motion.div
                  key={currentQuestion.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <QuizQuestionCard
                    question={currentQuestion}
                    questionIndex={currentIndex}
                    totalQuestions={totalQuestions}
                    selectedChoice={currentChoice}
                    onSelect={handleSelectChoice}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Navigation Controls (No Auto-Advance) */}
            <div className="mt-8 pt-5 border-t border-[var(--color-rule-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={handlePrev}
                disabled={isFirst}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[var(--color-rule-subtle)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous</span>
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                {isLast && !allAnswered && (
                  <button
                    type="button"
                    onClick={() => {
                      if (firstUnansweredIndex !== -1) {
                        setCurrentIndex(firstUnansweredIndex);
                      }
                    }}
                    className="text-left sm:text-right font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-[var(--color-ink-muted)] underline underline-offset-4 hover:text-[var(--color-ink)] cursor-pointer"
                  >
                    {totalQuestions - answeredCount} unanswered — jump to Q
                    {String(firstUnansweredIndex + 1).padStart(2, '0')}
                  </button>
                )}

                {allAnswered && !isLast && (
                  <button
                    type="button"
                    onClick={() => setShowSummary(true)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-[var(--color-rule-subtle)] text-[11px] font-editorial-mono uppercase tracking-[0.15em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View Summary</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNextOrFinish}
                  disabled={isLast ? !allAnswered : !currentChoice}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] hover:bg-[var(--color-ink-soft)] transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed"
                >
                  <span>
                    {isLast ? 'Finish & View Summary' : 'Next Question'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.35 }}
          >
            <QuizSummarySheet
              questions={COUPLE_QUIZ_QUESTIONS}
              answers={answers}
              onEditQuestion={handleEditQuestion}
              onReviewAll={handleReviewAll}
              onRestart={handleRestart}
            />
          </motion.div>
        )}
      </div>

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
