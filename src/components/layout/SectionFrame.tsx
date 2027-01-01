import type { ReactNode } from 'react';
import type { SectionId } from '@/content/types';

interface SectionFrameProps {
  id: SectionId;
  surface?: 'paper' | 'darkroom';
  sectionNumber?: string;
  sectionLabel?: string;
  children: ReactNode;
  className?: string;
}

export function SectionFrame({
  id,
  surface = 'paper',
  sectionNumber,
  sectionLabel,
  children,
  className = '',
}: SectionFrameProps) {
  const isDark = surface === 'darkroom';

  return (
    <section
      id={id}
      data-surface={surface}
      className={`relative w-full py-[var(--section-py)] transition-colors ${
        isDark
          ? 'bg-[var(--color-obsidian)] text-[var(--color-ivory-on-dark)]'
          : 'bg-[var(--color-paper)] text-[var(--color-ink)]'
      } ${className}`}
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter-x)]">
        {(sectionNumber || sectionLabel) && (
          <div className="mb-8 flex items-center justify-between border-b pb-3 border-current/15">
            <span
              className={
                isDark ? 'editorial-kicker-dark' : 'editorial-kicker'
              }
            >
              {sectionNumber ? `SEC. ${sectionNumber}` : ''}
              {sectionNumber && sectionLabel ? ' — ' : ''}
              {sectionLabel ?? ''}
            </span>
            <span
              className={
                isDark ? 'editorial-kicker-dark' : 'editorial-kicker'
              }
            >
              {isDark ? 'DARKROOM' : 'BROADSHEET'}
            </span>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
