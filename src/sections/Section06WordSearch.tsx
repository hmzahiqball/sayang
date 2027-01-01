import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, RotateCcw, Shuffle } from 'lucide-react';
import { WORD_SEARCH_COPY } from '@/content/storyConfig';
import {
  DEFAULT_WORD_SEARCH_SEED,
  WORD_SEARCH_GRID_SIZE,
  WORD_SEARCH_TARGET_WORDS,
} from '@/content/wordSearchData';
import { useExperience } from '@/context/ExperienceContext';
import {
  coordKey,
  generateWordSearch,
  validateWordSelection,
  type GridCoord,
} from '@/lib/wordSearchEngine';
import { EditorialRule } from '@/components/layout/EditorialRule';
import { WordSearchGrid } from '@/components/games/WordSearchGrid';

type FeedbackState = 'idle' | 'found' | 'invalid' | 'duplicate';

export function Section06WordSearch() {
  const { foundWords, markWordFound, resetFoundWords, reducedMotion } =
    useExperience();

  const [seed, setSeed] = useState<number>(DEFAULT_WORD_SEARCH_SEED);
  const [foundPaths, setFoundPaths] = useState<Record<string, GridCoord[]>>({});
  const [feedback, setFeedback] = useState<{
    state: FeedbackState;
    message: string;
  }>({ state: 'idle', message: '' });

  const feedbackTimerRef = useRef<number | null>(null);

  // Deterministic seeded puzzle generation (never changes on normal rerenders)
  const puzzle = useMemo(
    () =>
      generateWordSearch(
        WORD_SEARCH_TARGET_WORDS,
        WORD_SEARCH_GRID_SIZE,
        seed
      ),
    [seed]
  );

  // Clean up feedback timer on unmount
  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const showTransientFeedback = useCallback(
    (state: FeedbackState, message: string) => {
      if (feedbackTimerRef.current) {
        window.clearTimeout(feedbackTimerRef.current);
      }
      setFeedback({ state, message });
      feedbackTimerRef.current = window.setTimeout(() => {
        setFeedback({ state: 'idle', message: '' });
      }, 2200);
    },
    []
  );

  const foundCellKeys = useMemo(() => {
    const keys = new Set<string>();
    for (const word of foundWords) {
      const cells = foundPaths[word];
      if (cells) {
        for (const c of cells) {
          keys.add(coordKey(c.row, c.col));
        }
      } else {
        // Fallback if context already has foundWords on remount
        const placement = puzzle.placements.find((p) => p.word === word);
        if (placement) {
          for (const c of placement.cells) {
            keys.add(coordKey(c.row, c.col));
          }
        }
      }
    }
    return keys;
  }, [foundWords, foundPaths, puzzle.placements]);

  const handleCompleteSelection = useCallback(
    (cells: GridCoord[]) => {
      const result = validateWordSelection(
        puzzle.grid,
        cells,
        WORD_SEARCH_TARGET_WORDS,
        foundWords
      );

      if (result.status === 'found') {
        markWordFound(result.word);
        setFoundPaths((prev) => ({ ...prev, [result.word]: result.cells }));
        showTransientFeedback('found', `Found "${result.word}"`);
      } else if (result.status === 'duplicate') {
        showTransientFeedback(
          'duplicate',
          `"${result.word}" is already discovered`
        );
      } else {
        showTransientFeedback(
          'invalid',
          'Not on the list — try another line or direction'
        );
      }
    },
    [puzzle.grid, foundWords, markWordFound, showTransientFeedback]
  );

  const handleResetProgress = useCallback(() => {
    resetFoundWords();
    setFoundPaths({});
    setFeedback({ state: 'idle', message: '' });
  }, [resetFoundWords]);

  const handleShuffleGrid = useCallback(() => {
    resetFoundWords();
    setFoundPaths({});
    setFeedback({ state: 'idle', message: '' });
    setSeed((prev) => prev + 101);
  }, [resetFoundWords]);

  const totalCount = WORD_SEARCH_TARGET_WORDS.length;
  const discoveredCount = foundWords.length;
  const remainingCount = Math.max(0, totalCount - discoveredCount);
  const progressPercent = Math.round((discoveredCount / totalCount) * 100);
  const isComplete = discoveredCount === totalCount;

  return (
    <section
      id="word-search"
      aria-labelledby="word-search-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6">
          <span className="editorial-kicker">
            SEC. {WORD_SEARCH_COPY.sectionNumber} —{' '}
            {WORD_SEARCH_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {WORD_SEARCH_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <h2
              id="word-search-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {WORD_SEARCH_COPY.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7">
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              &ldquo;{WORD_SEARCH_COPY.description}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Main Broadsheet Puzzle Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Interactive Newspaper Letter Grid */}
        <div className="lg:col-span-7 border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-3.5 sm:p-6">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[var(--color-rule-subtle)]">
            <span className="editorial-kicker">Our Little Word Search</span>
            <span className="font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
              {puzzle.size} × {puzzle.size} Grid
            </span>
          </div>

          <WordSearchGrid
            grid={puzzle.grid}
            foundCellKeys={foundCellKeys}
            onCompleteSelection={handleCompleteSelection}
            feedbackState={feedback.state}
            reducedMotion={reducedMotion}
          />

          {/* Subtle status & instruction footer */}
          <div className="mt-4 pt-3 border-t border-dotted border-[var(--color-rule-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-2 min-h-[2rem]">
            <p
              role="status"
              aria-live="polite"
              className={`font-editorial-mono text-[11px] tracking-[0.12em] ${
                feedback.state === 'found'
                  ? 'text-[var(--color-ink)] font-medium'
                  : 'text-[var(--color-ink-muted)]'
              }`}
            >
              {feedback.message || WORD_SEARCH_COPY.instruction}
            </p>
          </div>
        </div>

        {/* Right: Word Bank, Progress & Completion */}
        <aside className="lg:col-span-5 border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-5 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            {/* Progress Header */}
            <div className="flex items-baseline justify-between pb-3 border-b border-[var(--color-rule)]">
              <span className="editorial-kicker">Word List</span>
              <span className="font-editorial-mono text-xs tracking-[0.14em] text-[var(--color-ink)]">
                {discoveredCount} / {totalCount} FOUND
              </span>
            </div>

            {/* Minimal Progress Bar + Remaining Counter */}
            <div className="mt-4">
              <div className="h-1.5 w-full bg-[var(--color-paper-alt)] border border-[var(--color-rule-subtle)] overflow-hidden">
                <div
                  className="h-full bg-[var(--color-ink)] transition-all duration-300 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                <span>Discovered: {discoveredCount}</span>
                <span>Remaining: {remainingCount}</span>
              </div>
            </div>

            {/* 9 Target Words List */}
            <ul
              aria-label="Target words to find"
              className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5"
            >
              {WORD_SEARCH_TARGET_WORDS.map((word) => {
                const isDiscovered = foundWords.includes(word);
                return (
                  <li
                    key={word}
                    className={`px-3 py-2 border flex items-center justify-between gap-2 text-xs font-editorial-mono tracking-[0.14em] transition-colors ${
                      isDiscovered
                        ? 'border-[var(--color-rule)] bg-[var(--color-paper-alt)] text-[var(--color-ink-muted)] line-through'
                        : 'border-[var(--color-rule-subtle)] bg-[var(--color-paper)] text-[var(--color-ink)]'
                    }`}
                  >
                    <span>{word}</span>
                    {isDiscovered && (
                      <Check
                        className="w-3.5 h-3.5 text-[var(--color-ink)] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Tasteful Completion Message */}
            <AnimatePresence>
              {isComplete && (
                <motion.div
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: reducedMotion ? 0 : 0.45 }}
                  role="status"
                  className="mt-6 border border-[var(--color-rule)] bg-[var(--color-paper-alt)] p-5"
                >
                  <p className="editorial-kicker mb-2">
                    All Nine Words Discovered
                  </p>
                  <p className="font-letter italic text-lg leading-relaxed text-[var(--color-ink)]">
                    &ldquo;{WORD_SEARCH_COPY.completionMessage}&rdquo;
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Puzzle Controls: Reset & New Seeded Grid */}
          <div className="pt-4 border-t border-[var(--color-rule-subtle)] flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--color-rule)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.15em] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Reset Puzzle</span>
            </button>

            <button
              type="button"
              onClick={handleShuffleGrid}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[var(--color-rule-subtle)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.15em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            >
              <Shuffle className="w-3 h-3" aria-hidden="true" />
              <span>New Grid</span>
            </button>
          </div>
        </aside>
      </div>

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
