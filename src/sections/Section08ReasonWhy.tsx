import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { EDITION_META, REASON_WHY_COPY } from '@/content/storyConfig';
import { useExperience } from '@/context/ExperienceContext';
import { gsap } from '@/lib/gsap';
import { EditorialRule } from '@/components/layout/EditorialRule';

export function Section08ReasonWhy() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useExperience();

  // Gentle, fast, reading-first reveal (never delays or blocks reading)
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('[data-letter-block]');
      for (const block of blocks) {
        gsap.fromTo(
          block,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="reason-why"
      aria-labelledby="reason-why-heading"
      className="relative w-full py-14 sm:py-20 md:py-24"
    >
      {/* Editorial Section Top Rule */}
      <div className="mb-10 sm:mb-14 flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3">
        <span className="editorial-kicker">
          SEC. {REASON_WHY_COPY.sectionNumber} — {REASON_WHY_COPY.sectionLabel}
        </span>
        <span className="editorial-kicker hidden sm:inline">
          {REASON_WHY_COPY.eyebrow}
        </span>
      </div>

      {/* Centered Intimate Printed Letter Sheet */}
      <article className="mx-auto max-w-[48rem] border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 relative">
        {/* Subtle archival corner registration ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t border-l border-[var(--color-ink)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t border-r border-[var(--color-ink)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[var(--color-ink)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[var(--color-ink)]"
        />

        {/* Correspondence Metadata */}
        <header className="pb-8 sm:pb-10 border-b border-[var(--color-rule-subtle)] text-center">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-editorial-mono uppercase tracking-[0.18em] text-[var(--color-ink-muted)] mb-8">
            <span>
              FROM: {EDITION_META.people.sender} · TO:{' '}
              {EDITION_META.people.recipient}
            </span>
            <span>
              {EDITION_META.city} · {EDITION_META.issueDate}
            </span>
          </div>

          <h2
            id="reason-why-heading"
            className="font-display text-4xl sm:text-5xl md:text-[3.5rem] font-semibold tracking-[-0.02em] leading-[1.05] text-[var(--color-ink)]"
          >
            <span>{REASON_WHY_COPY.headlinePrefix} </span>
            <span className="italic font-normal">
              {REASON_WHY_COPY.headlineAccent}
            </span>
          </h2>
        </header>

        {/* Letter Body */}
        <div className="mt-9 sm:mt-11">
          <p
            data-letter-block
            className="font-letter italic text-2xl sm:text-[1.65rem] text-[var(--color-ink)] mb-7"
          >
            {REASON_WHY_COPY.salutation}
          </p>

          <div className="space-y-8 sm:space-y-10">
            {REASON_WHY_COPY.movements.map((part, idx) => (
              <div key={part.numeral} data-letter-block>
                <div className="flex items-center gap-3 mb-3">
                  <span className="font-editorial-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                    {part.numeral}. {part.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px flex-1 bg-[var(--color-rule-hairline)]"
                  />
                </div>

                <div className="space-y-4 font-letter text-[1.15rem] sm:text-[1.28rem] leading-[1.82] text-[var(--color-ink-soft)]">
                  {part.paragraphs.map((text, pIdx) => (
                    <p
                      key={pIdx}
                      className={
                        idx === 0 && pIdx === 0
                          ? 'first-letter:float-left first-letter:font-display first-letter:text-5xl sm:first-letter:text-[3.4rem] first-letter:leading-[0.82] first-letter:pr-3 first-letter:pt-1 first-letter:text-[var(--color-ink)]'
                          : ''
                      }
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Sincere Signature */}
          <footer
            data-letter-block
            className="mt-12 sm:mt-14 pt-8 border-t border-dotted border-[var(--color-rule-subtle)] flex flex-col items-end text-right"
          >
            <p className="font-letter italic text-lg sm:text-xl text-[var(--color-ink-muted)]">
              {REASON_WHY_COPY.closingLine}
            </p>
            <p className="mt-2 font-display italic text-3xl sm:text-4xl font-normal text-[var(--color-ink)]">
              — {REASON_WHY_COPY.signature}
            </p>
          </footer>
        </div>
      </article>

      {/* Quiet Editorial Transition Toward Chapter 09 */}
      <div className="mx-auto max-w-[48rem] mt-10 flex flex-col items-center text-center gap-3">
        <p className="font-editorial-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
          {REASON_WHY_COPY.nextCue}
        </p>
        <ArrowDown
          className="w-4 h-4 text-[var(--color-ink-faint)]"
          aria-hidden="true"
        />
      </div>

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
