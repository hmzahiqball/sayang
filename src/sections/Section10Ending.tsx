import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, BookOpen, RotateCcw } from 'lucide-react';
import { EDITION_META } from '@/content/storyConfig';
import { ENDING_COPY } from '@/content/questionsData';
import type { BinaryAnswer } from '@/content/types';
import { useExperience } from '@/context/ExperienceContext';
import { EditorialRule } from '@/components/layout/EditorialRule';

interface Section10EndingProps {
  finalAnswer: BinaryAnswer;
  /** Reliably captured date string when YES was selected; null otherwise */
  answeredDate: string | null;
  onRevisitInvitation: () => void;
}

export function Section10Ending({
  finalAnswer,
  answeredDate,
  onRevisitInvitation,
}: Section10EndingProps) {
  const { reducedMotion } = useExperience();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      id="the-beginning"
      aria-labelledby="ending-heading"
      className="relative w-full pt-12 sm:pt-16 pb-16 sm:pb-24"
    >
      {/* Top Section Kicker */}
      <div className="mb-10 flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3">
        <span className="editorial-kicker">
          SEC. {ENDING_COPY.sectionNumber} — {ENDING_COPY.sectionLabel}
        </span>
        <span className="editorial-kicker hidden sm:inline">
          {EDITION_META.title} · CLOSING PAGE
        </span>
      </div>

      {/* Bespoke Final Newspaper Page with Invitation Frame Callback */}
      <AnimatePresence mode="wait">
        {finalAnswer === 'yes' && (
          <motion.article
            key="ending-yes"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-[60rem] border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center"
          >
            {/* Visual callback to Section 01 corner registration marks */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[var(--color-ink)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-[var(--color-ink)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--color-ink)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--color-ink)]"
            />

            {/* Newspaper Dateline */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--color-rule-subtle)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              <span>{EDITION_META.volume} · CHAPTER ONE</span>
              <span>{answeredDate ?? EDITION_META.city}</span>
            </div>

            <div className="py-10 sm:py-14 flex flex-col items-center">
              <div className="mb-6 flex items-center justify-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-rule-subtle)]"
                />
                <p className="editorial-kicker">{ENDING_COPY.yes.eyebrow}</p>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-rule-subtle)]"
                />
              </div>

              <h2
                id="ending-heading"
                className="font-display text-3xl sm:text-5xl md:text-[3.75rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
              >
                {ENDING_COPY.yes.headline}
              </h2>

              <p className="mt-7 max-w-[38rem] font-letter italic text-xl sm:text-2xl leading-[1.7] text-[var(--color-ink-soft)]">
                &ldquo;{ENDING_COPY.yes.message}&rdquo;
              </p>

              {/* Personal Signature */}
              <div className="mt-10 pt-6 border-t border-dotted border-[var(--color-rule-subtle)] w-full max-w-[26rem]">
                <p className="font-display italic text-2xl sm:text-3xl text-[var(--color-ink)]">
                  — {EDITION_META.people.sender}
                </p>
                <p className="mt-1.5 font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                  {ENDING_COPY.yes.signature}
                </p>
              </div>

              {/* Navigation Actions (preserves YES response state) */}
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('memory-archive')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-rule)] bg-[var(--color-ink)] text-[var(--color-paper)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] hover:bg-[var(--color-ink-soft)] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Revisit Memories</span>
                </button>
                <button
                  type="button"
                  onClick={onRevisitInvitation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-rule-subtle)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Return to Opening Letter</span>
                </button>
              </div>
            </div>

            {/* Invitation Colophon Callback */}
            <footer className="pt-5 border-t border-[var(--color-rule-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-editorial-mono uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              <span>
                {EDITION_META.people.sender} &amp; {EDITION_META.people.recipient}
              </span>
              <span>{ENDING_COPY.yes.colophon}</span>
              <span>{answeredDate ?? EDITION_META.issueDate}</span>
            </footer>
          </motion.article>
        )}

        {finalAnswer === 'no' && (
          <motion.article
            key="ending-no"
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-[60rem] border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] px-6 py-10 sm:px-12 sm:py-16 md:px-16 md:py-20 text-center"
          >
            {/* Same dignified editorial framing as the YES ending */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2 border-[var(--color-ink)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2 border-[var(--color-ink)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--color-ink)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-px -right-px h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--color-ink)]"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--color-rule-subtle)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
              <span>{EDITION_META.volume} · CLOSING NOTE</span>
              <span>{EDITION_META.city}</span>
            </div>

            <div className="py-10 sm:py-14 flex flex-col items-center">
              <div className="mb-6 flex items-center justify-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-rule-subtle)]"
                />
                <p className="editorial-kicker">{ENDING_COPY.no.eyebrow}</p>
                <span
                  aria-hidden="true"
                  className="h-px w-8 bg-[var(--color-rule-subtle)]"
                />
              </div>

              <h2
                id="ending-heading"
                className="font-display text-3xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-[-0.025em] leading-[1.08] text-[var(--color-ink)]"
              >
                {ENDING_COPY.no.headline}
              </h2>

              <p className="mt-7 max-w-[38rem] font-letter italic text-xl sm:text-2xl leading-[1.7] text-[var(--color-ink-soft)]">
                &ldquo;{ENDING_COPY.no.message}&rdquo;
              </p>

              <div className="mt-10 pt-6 border-t border-dotted border-[var(--color-rule-subtle)] w-full max-w-[26rem]">
                <p className="font-display italic text-2xl sm:text-3xl text-[var(--color-ink)]">
                  — {EDITION_META.people.sender}
                </p>
                <p className="mt-1.5 font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                  {ENDING_COPY.no.signature}
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection('memory-archive')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-rule)] bg-[var(--color-ink)] text-[var(--color-paper)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] hover:bg-[var(--color-ink-soft)] transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Revisit Memories</span>
                </button>
                <button
                  type="button"
                  onClick={onRevisitInvitation}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-rule-subtle)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Return to Opening Letter</span>
                </button>
              </div>
            </div>

            <footer className="pt-5 border-t border-[var(--color-rule-subtle)] flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] font-editorial-mono uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              <span>{EDITION_META.title}</span>
              <span>{ENDING_COPY.no.colophon}</span>
              <span>{EDITION_META.issueDate}</span>
            </footer>
          </motion.article>
        )}

        {finalAnswer === null && (
          <motion.article
            key="ending-undecided"
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.35 }}
            className="relative mx-auto max-w-[54rem] border border-dashed border-[var(--color-rule-subtle)] bg-[var(--color-paper-alt)]/55 px-6 py-10 sm:px-12 sm:py-14 text-center"
          >
            <p className="editorial-kicker mb-4">
              {ENDING_COPY.undecided.eyebrow}
            </p>

            <h2
              id="ending-heading"
              className="font-display text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--color-ink)]"
            >
              {ENDING_COPY.undecided.headline}
            </h2>

            <p className="mt-4 mx-auto max-w-[36rem] font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              {ENDING_COPY.undecided.message}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection('the-question')}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-rule)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)] transition-colors cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Return to The Question</span>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('memory-archive')}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[var(--color-rule-subtle)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Revisit Memories</span>
              </button>
            </div>
          </motion.article>
        )}
      </AnimatePresence>

      {/* Final Newspaper Back-Page Colophon */}
      <div className="mt-16">
        <EditorialRule variant="double" className="mb-5" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
          <span>
            {EDITION_META.title} · {EDITION_META.newspaperName}
          </span>
          <span>
            {EDITION_META.city} · {EDITION_META.volume}
          </span>
        </div>
      </div>
    </section>
  );
}
