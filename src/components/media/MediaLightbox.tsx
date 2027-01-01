import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaItem } from '@/content/types';

interface MediaLightboxProps {
  items: MediaItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: MediaLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const hasMultiple = items.length > 1;

  // Lock body scroll & manage focus cleanly
  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen]);

  // Keyboard navigation: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        onNavigate((activeIndex - 1 + items.length) % items.length);
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        onNavigate((activeIndex + 1) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, hasMultiple, items.length, onClose, onNavigate]);

  // Pause video when switching frames or closing
  useEffect(() => {
    const vid = videoRef.current;
    return () => {
      if (vid) {
        vid.pause();
      }
    };
  }, [activeIndex, isOpen]);

  if (!isOpen || !activeItem || activeIndex === null) return null;

  const handlePrev = () => {
    onNavigate((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onNavigate((activeIndex + 1) % items.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Archive viewer: ${activeItem.title}`}
      className="fixed inset-0 z-[var(--z-modal)] bg-[var(--color-obsidian)] text-[var(--color-ivory-on-dark)] flex flex-col justify-between p-4 sm:p-6 md:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="mx-auto w-full max-w-[76rem] flex items-center justify-between gap-4 pb-3 border-b border-[var(--color-rule-on-dark)]">
        <div className="flex items-center gap-3 text-[11px] font-editorial-mono uppercase tracking-[0.18em] text-[var(--color-muted-on-dark)]">
          <span>FRAME {activeItem.frameCode}</span>
          <span aria-hidden="true">·</span>
          <span>
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(items.length).padStart(2, '0')}
          </span>
          {activeItem.date && (
            <>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline">{activeItem.date}</span>
            </>
          )}
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close archive viewer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-rule-on-dark)] text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ivory-on-dark)] hover:bg-[var(--color-ivory-on-dark)] hover:text-[var(--color-obsidian)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ivory-on-dark)]"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Close</span>
        </button>
      </div>

      {/* Main Media Stage */}
      <div className="relative mx-auto my-auto w-full max-w-[76rem] flex items-center justify-center py-4 sm:py-6 min-h-0 flex-1">
        {hasMultiple && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous archive frame"
            className="hidden sm:inline-flex items-center justify-center h-11 w-11 mr-4 border border-[var(--color-rule-on-dark)] text-[var(--color-ivory-on-dark)] hover:bg-[var(--color-ivory-on-dark)] hover:text-[var(--color-obsidian)] transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
        )}

        <div className="flex-1 flex items-center justify-center min-w-0 max-h-[70dvh]">
          {activeItem.type === 'video' ? (
            <video
              ref={videoRef}
              key={activeItem.id}
              src={activeItem.src}
              poster={activeItem.poster}
              controls
              playsInline
              className="max-h-[68dvh] max-w-full border border-[var(--color-rule-on-dark)] bg-black"
            >
              Your browser does not support video playback.
            </video>
          ) : (
            <img
              key={activeItem.id}
              src={activeItem.src}
              alt={activeItem.title}
              className="max-h-[68dvh] max-w-full object-contain border border-[var(--color-rule-on-dark)] bg-[var(--color-obsidian-soft)]"
            />
          )}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next archive frame"
            className="hidden sm:inline-flex items-center justify-center h-11 w-11 ml-4 border border-[var(--color-rule-on-dark)] text-[var(--color-ivory-on-dark)] hover:bg-[var(--color-ivory-on-dark)] hover:text-[var(--color-obsidian)] transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Bottom Caption & Mobile Navigation */}
      <div className="mx-auto w-full max-w-[76rem] pt-3 border-t border-[var(--color-rule-on-dark)] flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-lg sm:text-xl font-medium text-[var(--color-ivory-on-dark)]">
            {activeItem.title}
          </h3>
          <p className="mt-1 font-letter italic text-sm sm:text-base text-[var(--color-muted-on-dark)] max-w-[44rem]">
            {activeItem.caption}
          </p>
        </div>

        {hasMultiple && (
          <div className="flex sm:hidden items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={handlePrev}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 border border-[var(--color-rule-on-dark)] text-[11px] font-editorial-mono uppercase tracking-[0.14em]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Prev</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 border border-[var(--color-rule-on-dark)] text-[11px] font-editorial-mono uppercase tracking-[0.14em]"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
