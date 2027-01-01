import { ArrowDownRight, MapPin } from 'lucide-react';
import type { TimelineMilestone } from '@/content/types';

interface TimelineEntryProps {
  milestone: TimelineMilestone;
  isActive: boolean;
  index: number;
}

export function TimelineEntry({
  milestone,
  isActive,
  index,
}: TimelineEntryProps) {
  const isFeatured = Boolean(milestone.featured);
  const isRightShifted = !isFeatured && index % 2 === 1;

  if (isFeatured) {
    return (
      <article
        id={milestone.id}
        data-timeline-entry
        data-milestone-id={milestone.id}
        className={`relative border transition-colors duration-300 ${
          isActive
            ? 'border-[var(--color-rule)] bg-[var(--color-paper-alt)]'
            : 'border-[var(--color-rule-subtle)] bg-[var(--color-paper-alt)]/75'
        } p-6 sm:p-9 md:p-11`}
      >
        {/* Corner archival registration ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -left-px h-3 w-3 border-t-2 border-l-2 border-[var(--color-rule)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px -right-px h-3 w-3 border-t-2 border-r-2 border-[var(--color-rule)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-[var(--color-rule)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-[var(--color-rule)]"
        />

        {/* Featured dateline */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--color-rule)]">
          <div className="flex items-center gap-3">
            <span className="inline-block px-2 py-0.5 bg-[var(--color-ink)] text-[var(--color-paper)] font-editorial-mono text-[10px] uppercase tracking-[0.18em]">
              Chapter {milestone.number}
            </span>
            <span className="editorial-kicker text-[var(--color-ink)]">
              Turning Point
            </span>
          </div>
          {milestone.date && (
            <time className="font-editorial-mono text-xs uppercase tracking-[0.18em] text-[var(--color-ink)] font-medium">
              {milestone.date}
            </time>
          )}
        </div>

        {/* Featured Headline + Location Stamp */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-8">
            <h3 className="font-display text-2xl sm:text-3xl md:text-[2.35rem] font-semibold tracking-[-0.02em] leading-[1.1] text-[var(--color-ink)]">
              {milestone.title}
            </h3>

            <div className="mt-5 space-y-4 font-letter text-lg sm:text-[1.2rem] leading-[1.7] text-[var(--color-ink-soft)]">
              {milestone.narrative.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Typographic Location Plate (replaces missing photo honestly & artistically) */}
          <aside className="md:col-span-4 border border-[var(--color-rule)] bg-[var(--color-paper)] p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-2.5">
              <span className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                Location Record
              </span>
              <MapPin
                className="w-3.5 h-3.5 text-[var(--color-ink)]"
                aria-hidden="true"
              />
            </div>

            <div>
              <p className="font-display text-lg font-medium leading-snug text-[var(--color-ink)]">
                {milestone.location}
              </p>
              <p className="mt-2 font-editorial-mono text-[11px] tracking-[0.16em] text-[var(--color-ink-muted)]">
                09 · 06 · 2026
              </p>
            </div>

            <p className="pt-3 border-t border-dotted border-[var(--color-rule-subtle)] font-letter italic text-sm text-[var(--color-ink-muted)]">
              &ldquo;{milestone.annotation}&rdquo;
            </p>
          </aside>
        </div>
      </article>
    );
  }

  return (
    <article
      id={milestone.id}
      data-timeline-entry
      data-milestone-id={milestone.id}
      className={`relative pl-6 sm:pl-10 pb-2 border-l transition-colors duration-300 ${
        isActive
          ? 'border-[var(--color-ink)]'
          : 'border-[var(--color-rule-subtle)]'
      } ${isRightShifted ? 'md:ml-10' : ''}`}
    >
      {/* Timeline axis node */}
      <span
        aria-hidden="true"
        className={`absolute -left-[5px] top-1.5 h-[9px] w-[9px] border transition-colors duration-300 ${
          isActive
            ? 'bg-[var(--color-ink)] border-[var(--color-ink)]'
            : 'bg-[var(--color-paper)] border-[var(--color-rule)]'
        }`}
      />

      {/* Metadata Kicker */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-2xl sm:text-3xl font-normal italic text-[var(--color-ink-muted)] leading-none">
            {milestone.number}
          </span>
          <span className="editorial-kicker">{milestone.kicker}</span>
        </div>
        {milestone.location && (
          <span className="text-[10px] font-editorial-mono uppercase tracking-[0.15em] text-[var(--color-ink-faint)]">
            {milestone.location}
          </span>
        )}
      </div>

      {/* Headline */}
      <h3 className="font-display text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.02em] leading-[1.15] text-[var(--color-ink)]">
        {milestone.title}
      </h3>

      {/* Narrative paragraphs */}
      <div className="mt-4 space-y-3.5 max-w-[40rem] font-letter text-lg sm:text-[1.18rem] leading-[1.7] text-[var(--color-ink-soft)]">
        {milestone.narrative.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {/* Optional curated editorial tags (e.g., Wingstop, Richeese, Matcha) */}
      {milestone.tags && milestone.tags.length > 0 && (
        <ul
          aria-label="Connected details"
          className="mt-5 flex flex-wrap items-center gap-2"
        >
          {milestone.tags.map((tag) => (
            <li
              key={tag}
              className="px-3 py-1 border border-[var(--color-rule-subtle)] bg-[var(--color-paper-elevated)] font-editorial-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-soft)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      {/* Handwritten-feel margin annotation */}
      <p className="mt-5 font-letter italic text-[0.98rem] text-[var(--color-ink-muted)] flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="inline-block h-px w-5 bg-[var(--color-rule-subtle)]"
        />
        <span>{milestone.annotation}</span>
      </p>

      {/* Subtle editorial bridge to Chapter 04 on Milestone 06 */}
      {milestone.nextChapterCue && (
        <div className="mt-7 pt-4 border-t border-dotted border-[var(--color-rule-subtle)] flex items-center justify-between gap-3">
          <span className="font-editorial-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink)]">
            {milestone.nextChapterCue}
          </span>
          <ArrowDownRight
            className="w-4 h-4 text-[var(--color-ink-muted)] shrink-0"
            aria-hidden="true"
          />
        </div>
      )}
    </article>
  );
}
