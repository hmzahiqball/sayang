import { useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { BinaryAnswer } from '@/content/types';
import { ExperienceProvider, useExperience } from '@/context/ExperienceContext';
import { GrainOverlay } from '@/components/layout/GrainOverlay';
import { NewspaperMasthead } from '@/components/layout/NewspaperMasthead';
import { AudioToggle } from '@/components/ui/AudioToggle';
import { Section01Invitation } from '@/sections/Section01Invitation';
import { Section02AsciiPortrait } from '@/sections/Section02AsciiPortrait';
import { Section03HowItAllBegan } from '@/sections/Section03HowItAllBegan';
import { Section04Bracelet } from '@/sections/Section04Bracelet';
import { Section05MemoryArchive } from '@/sections/Section05MemoryArchive';
import { Section06WordSearch } from '@/sections/Section06WordSearch';
import { Section07CoupleQuiz } from '@/sections/Section07CoupleQuiz';
import { Section08ReasonWhy } from '@/sections/Section08ReasonWhy';
import { Section09TheQuestion } from '@/sections/Section09TheQuestion';
import { Section10Ending } from '@/sections/Section10Ending';

function OpenedEditionShell({
  answeredDate,
  onFinalAnswerChange,
}: {
  answeredDate: string | null;
  onFinalAnswerChange: (answer: BinaryAnswer) => void;
}) {
  const { setLetterOpened, climaxAnswers, reducedMotion } = useExperience();
  const finalAnswer: BinaryAnswer = climaxAnswers[5] ?? null;

  const handleRevisitInvitation = useCallback(() => {
    setLetterOpened(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [setLetterOpened]);

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-dvh bg-[var(--color-paper)] text-[var(--color-ink)]"
    >
      {/* Persistent top utility bar for audio & revisiting Section 01 */}
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter-x)] pt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleRevisitInvitation}
          className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          <span>Revisit Invitation</span>
        </button>
        <AudioToggle />
      </div>

      <NewspaperMasthead />

      <main className="mx-auto max-w-[var(--container-max)] px-[var(--gutter-x)] pb-12">
        {/* Section 02 — The ASCII Portrait */}
        <Section02AsciiPortrait />

        {/* Section 03 — How It All Began */}
        <Section03HowItAllBegan />

        {/* Section 04 — Something We Keep (3D Bracelet) */}
        <Section04Bracelet />

        {/* Section 05 — The Memory Archive */}
        <Section05MemoryArchive />

        {/* Section 06 — Interactive Word Search */}
        <Section06WordSearch />

        {/* Section 07 — Who's More Likely To? */}
        <Section07CoupleQuiz />

        {/* Section 08 — The Reason Why */}
        <Section08ReasonWhy />

        {/* Section 09 — The Question */}
        <Section09TheQuestion onFinalAnswerChange={onFinalAnswerChange} />

        {/* Section 10 — The Ending */}
        <Section10Ending
          finalAnswer={finalAnswer}
          answeredDate={answeredDate}
          onRevisitInvitation={handleRevisitInvitation}
        />
      </main>
    </motion.div>
  );
}

function StoryExperience() {
  const { isLetterOpened, setLetterOpened } = useExperience();
  const [answeredDate, setAnsweredDate] = useState<string | null>(null);

  const handleOpenComplete = useCallback(() => {
    setLetterOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [setLetterOpened]);

  const handleFinalAnswerChange = useCallback((answer: BinaryAnswer) => {
    if (answer === 'yes') {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }).format(new Date());
        setAnsweredDate(formatted);
      } catch {
        setAnsweredDate(null);
      }
    } else {
      setAnsweredDate(null);
    }
  }, []);

  return (
    <>
      <GrainOverlay />
      {!isLetterOpened ? (
        <Section01Invitation onOpenComplete={handleOpenComplete} />
      ) : (
        <OpenedEditionShell
          answeredDate={answeredDate}
          onFinalAnswerChange={handleFinalAnswerChange}
        />
      )}
    </>
  );
}

export function App() {
  return (
    <ExperienceProvider>
      <StoryExperience />
    </ExperienceProvider>
  );
}

export default App;
