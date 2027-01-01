import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EDITION_META, INVITATION_COPY } from '@/content/storyConfig';
import { useExperience } from '@/context/ExperienceContext';
import { AudioToggle } from '@/components/ui/AudioToggle';
import {
  createInvitationEntrance,
  playInvitationExit,
} from '@/animations/invitationTimeline';

export interface Section01InvitationProps {
  /**
   * Fires immediately when the visitor initiates opening the letter.
   * Useful for preloading Phase 2 (ASCII Portrait) assets during the exit transition.
   */
  onOpenStart?: () => void;
  /**
   * Fires once the exit transition finishes and the main story should take over.
   */
  onOpenComplete: () => void;
}

export function Section01Invitation({
  onOpenStart,
  onOpenComplete,
}: Section01InvitationProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const exitTimelineRef = useRef<ReturnType<typeof playInvitationExit>>(null);
  const { reducedMotion } = useExperience();
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = createInvitationEntrance(root, reducedMotion);

    return () => {
      exitTimelineRef.current?.kill();
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpenStart?.();

    const root = rootRef.current;
    if (!root) {
      onOpenComplete();
      return;
    }

    exitTimelineRef.current = playInvitationExit(root, reducedMotion, () => {
      onOpenComplete();
    });
  };

  return (
    <section
      ref={rootRef}
      id="invitation"
      aria-label="The Invitation"
      className="relative min-h-dvh w-full bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col justify-between overflow-hidden px-4 py-5 sm:px-8 sm:py-8 md:px-12 md:py-10"
    >
      {/* Subtle ambient paper-light gradient for gentle atmospheric depth */}
      <div
        data-inv-ambient
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 46%, rgba(250, 248, 243, 0.95) 0%, rgba(237, 232, 221, 0.35) 60%, rgba(17, 17, 16, 0.045) 100%)',
        }}
      />

      {/* Editorial outer frame */}
      <div
        data-inv-frame
        className="relative z-10 mx-auto flex w-full max-w-[68rem] flex-1 flex-col justify-between border border-[var(--color-rule-subtle)] bg-[var(--color-paper)]/45 px-5 py-6 sm:px-10 sm:py-9 md:px-14 md:py-11"
      >
        {/* Subtle corner registration marks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-[var(--color-rule)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t border-r border-[var(--color-rule)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[var(--color-rule)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[var(--color-rule)]"
        />

        {/* Top editorial utility bar */}
        <header className="w-full">
          <div className="flex items-center justify-between gap-4 pb-4">
            <div
              data-inv-meta
              className="flex items-center gap-3 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.18em] text-[var(--color-ink-muted)]"
            >
              <span>{EDITION_META.volume}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline">{EDITION_META.city}</span>
            </div>

            <div data-inv-meta>
              <AudioToggle />
            </div>
          </div>
          <div
            data-inv-rule
            className="h-px w-full bg-[var(--color-rule-subtle)]"
            aria-hidden="true"
          />
        </header>

        {/* Centered letter invitation */}
        <div className="my-auto flex flex-col items-center text-center py-8 sm:py-10 md:py-12">
          {/* Small editorial label */}
          <div
            data-inv-meta
            className="mb-7 sm:mb-9 flex items-center justify-center gap-3 sm:gap-4"
          >
            <span
              aria-hidden="true"
              className="h-px w-6 sm:w-10 bg-[var(--color-rule-subtle)]"
            />
            <p className="font-editorial-mono text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[var(--color-ink-muted)]">
              {INVITATION_COPY.eyebrow}
            </p>
            <span
              aria-hidden="true"
              className="h-px w-6 sm:w-10 bg-[var(--color-rule-subtle)]"
            />
          </div>

          {/* Main editorial headline with masked line reveals */}
          <h1 className="font-display text-[2.25rem] sm:text-5xl md:text-[4rem] lg:text-[4.5rem] font-medium tracking-[-0.025em] leading-[1.08] text-[var(--color-ink)] max-w-[18ch]">
            <span className="block overflow-hidden pb-1">
              <span data-inv-line className="block">
                Someone has a little{' '}
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span data-inv-line className="block italic font-normal">
                something for you.
              </span>
            </span>
          </h1>

          {/* Supporting copy */}
          <p
            data-inv-subcopy
            className="mt-6 sm:mt-8 max-w-[34rem] font-letter text-lg sm:text-xl md:text-[1.35rem] leading-[1.65] text-[var(--color-ink-soft)]"
          >
            {INVITATION_COPY.subcopy}
          </p>

          {/* Primary CTA with ink-fill sweep interaction */}
          <div data-inv-cta className="mt-10 sm:mt-12">
            <button
              type="button"
              onClick={handleOpenClick}
              disabled={isOpening}
              aria-label={INVITATION_COPY.ctaLabel}
              className="group relative inline-flex items-center justify-center gap-3.5 overflow-hidden border border-[var(--color-rule)] bg-transparent px-8 py-4 sm:px-10 sm:py-4 text-[11px] sm:text-xs font-editorial-mono uppercase tracking-[0.22em] text-[var(--color-ink)] transition-transform duration-200 ease-out active:scale-[0.985] cursor-pointer disabled:cursor-default focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-ink)]"
            >
              {/* Tactile ink sweep fill on hover */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-[var(--color-ink)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0"
              />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-[var(--color-paper)] group-focus-visible:text-[var(--color-paper)]">
                {INVITATION_COPY.ctaLabel}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="relative z-10 h-3.5 w-3.5 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-[var(--color-paper)] group-focus-visible:translate-x-1 group-focus-visible:text-[var(--color-paper)]"
              />
            </button>
          </div>
        </div>

        {/* Quiet colophon footer */}
        <footer className="w-full">
          <div
            data-inv-rule
            className="h-px w-full bg-[var(--color-rule-subtle)]"
            aria-hidden="true"
          />
          <div
            data-inv-footer
            className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center"
          >
            <span className="text-[10px] font-editorial-mono uppercase tracking-[0.2em] text-[var(--color-ink-faint)] hidden sm:inline">
              {EDITION_META.people.sender} &amp; {EDITION_META.people.recipient}
            </span>
            <p className="text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.24em] text-[var(--color-ink-muted)]">
              {INVITATION_COPY.footer}
            </p>
            <span className="text-[10px] font-editorial-mono uppercase tracking-[0.2em] text-[var(--color-ink-faint)] hidden sm:inline">
              {EDITION_META.issueDate}
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
}
