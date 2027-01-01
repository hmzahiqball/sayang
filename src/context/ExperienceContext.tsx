import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BinaryAnswer, PersonChoice } from '@/content/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface ExperienceContextValue {
  isLetterOpened: boolean;
  setLetterOpened: (open: boolean) => void;
  audioEnabled: boolean;
  toggleAudio: () => void;
  foundWords: string[];
  markWordFound: (word: string) => void;
  resetFoundWords: () => void;
  quizAnswers: Record<number, PersonChoice>;
  setQuizAnswer: (questionId: number, choice: PersonChoice) => void;
  climaxAnswers: Record<number, BinaryAnswer>;
  setClimaxAnswer: (questionId: number, answer: BinaryAnswer) => void;
  reducedMotion: boolean;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const [isLetterOpened, setLetterOpened] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, PersonChoice>>(
    {}
  );
  const [climaxAnswers, setClimaxAnswers] = useState<
    Record<number, BinaryAnswer>
  >({});

  const value = useMemo<ExperienceContextValue>(
    () => ({
      isLetterOpened,
      setLetterOpened,
      audioEnabled,
      toggleAudio: () => setAudioEnabled((prev) => !prev),
      foundWords,
      markWordFound: (word: string) =>
        setFoundWords((prev) => (prev.includes(word) ? prev : [...prev, word])),
      resetFoundWords: () => setFoundWords([]),
      quizAnswers,
      setQuizAnswer: (questionId, choice) =>
        setQuizAnswers((prev) => ({ ...prev, [questionId]: choice })),
      climaxAnswers,
      setClimaxAnswer: (questionId, answer) =>
        setClimaxAnswers((prev) => ({ ...prev, [questionId]: answer })),
      reducedMotion,
    }),
    [
      isLetterOpened,
      audioEnabled,
      foundWords,
      quizAnswers,
      climaxAnswers,
      reducedMotion,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
