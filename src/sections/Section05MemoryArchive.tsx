import { useCallback, useMemo, useState } from 'react';
import { MEMORY_ARCHIVE_COPY } from '@/content/storyConfig';
import {
  MEDIA_ARCHIVE_ITEMS,
  RESERVED_ARCHIVE_SLOTS,
} from '@/content/mediaManifest';
import type { ArchiveCategory, MediaItem } from '@/content/types';
import { useExperience } from '@/context/ExperienceContext';
import { EditorialRule } from '@/components/layout/EditorialRule';
import { FilmFrame } from '@/components/media/FilmFrame';
import { MediaLightbox } from '@/components/media/MediaLightbox';

export function Section05MemoryArchive() {
  const { reducedMotion } = useExperience();
  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const readyItems = useMemo(
    () =>
      MEDIA_ARCHIVE_ITEMS.filter(
        (item) =>
          item.status === 'ready' &&
          (activeCategory === 'all' || item.category === activeCategory)
      ),
    [activeCategory]
  );

  const reservedItems = useMemo(
    () =>
      RESERVED_ARCHIVE_SLOTS.filter(
        (item) => activeCategory === 'all' || item.category === activeCategory
      ),
    [activeCategory]
  );

  const handleOpenLightbox = useCallback(
    (item: MediaItem) => {
      const idx = readyItems.findIndex((i) => i.id === item.id);
      if (idx !== -1) {
        setLightboxIndex(idx);
      }
    },
    [readyItems]
  );

  const leadFeature =
    activeCategory === 'all'
      ? readyItems.find((i) => i.layoutHint === 'feature')
      : undefined;

  const contactSheetItems = leadFeature
    ? readyItems.filter((i) => i.id !== leadFeature.id)
    : readyItems;

  return (
    <section
      id="memory-archive"
      aria-labelledby="memory-archive-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6">
          <span className="editorial-kicker">
            SEC. {MEMORY_ARCHIVE_COPY.sectionNumber} —{' '}
            {MEMORY_ARCHIVE_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {MEMORY_ARCHIVE_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <h2
              id="memory-archive-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.2rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {MEMORY_ARCHIVE_COPY.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7">
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              &ldquo;{MEMORY_ARCHIVE_COPY.description}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Minimal Archive Filter & Frame Counter */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--color-rule-subtle)]">
        <div
          role="tablist"
          aria-label="Filter archive frames"
          className="flex flex-wrap items-center gap-1.5"
        >
          {MEMORY_ARCHIVE_COPY.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-1.5 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.15em] border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]'
                    : 'bg-transparent text-[var(--color-ink-soft)] border-[var(--color-rule-subtle)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <span className="font-editorial-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
          {readyItems.length} Archived{' '}
          {readyItems.length === 1 ? 'Frame' : 'Frames'}
        </span>
      </div>

      {/* Curated Asymmetric Archive Layout */}
      <div className="space-y-8 sm:space-y-10">
        {/* Lead Feature Plate (Keepsake Photograph + Editorial Notes) */}
        {leadFeature && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-7">
              <FilmFrame
                item={leadFeature}
                onOpen={handleOpenLightbox}
                aspectClassName="aspect-[4/3.35] sm:aspect-[16/11]"
                reducedMotion={reducedMotion}
              />
            </div>

            <aside className="lg:col-span-5 border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[var(--color-rule-subtle)]">
                  <span className="editorial-kicker">Curator&apos;s Note</span>
                  <span className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                    ROLL 01
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium leading-snug text-[var(--color-ink)]">
                  Real Moments, Preserved in Frames
                </h3>

                <p className="mt-3 font-letter text-lg leading-[1.7] text-[var(--color-ink-soft)]">
                  From photobooth strips and everyday video calls to the
                  original four-page printed edition of{' '}
                  <span className="italic">The Story of Us</span> — every frame
                  here is a small piece of time worth keeping.
                </p>
              </div>

              <div className="pt-4 border-t border-dotted border-[var(--color-rule-subtle)] space-y-1.5 text-[11px] font-editorial-mono uppercase tracking-[0.14em] text-[var(--color-ink-muted)]">
                <p>Click any photograph to open fullscreen lightbox</p>
                <p>Arrow keys &amp; Escape supported on desktop</p>
              </div>
            </aside>
          </div>
        )}

        {/* Asymmetric Contact Sheet for Remaining Ready Frames */}
        {contactSheetItems.length > 0 && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <span className="editorial-kicker">
                {activeCategory === 'edition'
                  ? 'Printed Edition Scans (Pages 01–04)'
                  : 'Contact Sheet · Archival Frames'}
              </span>
              <span className="font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
                35MM EDITORIAL INDEX
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
              {contactSheetItems.map((item, idx) => {
                // Asymmetric broadsheet column rhythm on desktop
                const colSpan =
                  contactSheetItems.length === 1
                    ? 'lg:col-span-7'
                    : idx % 4 === 0 || idx % 4 === 3
                      ? 'lg:col-span-5'
                      : 'lg:col-span-7';

                return (
                  <div key={item.id} className={colSpan}>
                    <FilmFrame
                      item={item}
                      onOpen={handleOpenLightbox}
                      aspectClassName={
                        idx % 4 === 1 || idx % 4 === 2
                          ? 'aspect-[4/4.6] sm:aspect-[4/4.2]'
                          : 'aspect-[3/4]'
                      }
                      reducedMotion={reducedMotion}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Honest Tasteful Empty / Reserved Slots for Upcoming Photos & Videos */}
        {reservedItems.length > 0 && (
          <div className="pt-4">
            <EditorialRule variant="dotted" className="mb-6" />
            <div className="mb-4 flex items-center justify-between">
              <span className="editorial-kicker">
                Open Film Rolls · Ready for More Moments
              </span>
              <span className="font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-faint)]">
                EXPANDABLE MANIFEST
              </span>
            </div>

            <div
              className={`grid grid-cols-1 ${
                reservedItems.length > 1 ? 'md:grid-cols-2' : 'max-w-[38rem]'
              } gap-6`}
            >
              {reservedItems.map((slot) => (
                <FilmFrame
                  key={slot.id}
                  item={slot}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox & Video Viewer */}
      <MediaLightbox
        items={readyItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
