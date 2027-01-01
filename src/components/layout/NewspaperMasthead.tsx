import { EDITION_META } from '@/content/storyConfig';
import { EditorialRule } from './EditorialRule';

export function NewspaperMasthead() {
  return (
    <header className="w-full pt-8 sm:pt-12 pb-6">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--gutter-x)]">
        {/* Top utility dateline */}
        <div className="flex items-center justify-between text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)] pb-3">
          <span>{EDITION_META.city}</span>
          <span className="hidden sm:inline">{EDITION_META.newspaperName}</span>
          <span>{EDITION_META.issueDayDate}</span>
        </div>

        <EditorialRule variant="double" />

        {/* Masthead nameplate */}
        <div className="py-6 sm:py-10 text-center">
          <h1 className="font-masthead text-5xl sm:text-7xl md:text-8xl tracking-normal text-[var(--color-ink)] select-none">
            {EDITION_META.title}
          </h1>
          <p className="mt-3 font-letter italic text-lg sm:text-xl text-[var(--color-ink-soft)]">
            A Digital Extension for {EDITION_META.people.recipient} — from{' '}
            {EDITION_META.people.sender}
          </p>
        </div>

        {/* Metadata bar */}
        <div className="border-y border-[var(--color-rule)] py-2.5 px-1 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-editorial-mono uppercase tracking-[0.18em] text-[var(--color-ink)]">
          <span>{EDITION_META.volume}</span>
          <span className="flex items-center gap-2 font-medium">
            <span aria-hidden="true">✳</span>
            <span>{EDITION_META.edition}</span>
            <span aria-hidden="true">✳</span>
          </span>
          <span>{EDITION_META.issueDate}</span>
        </div>
      </div>
    </header>
  );
}
