import { Film, Image as ImageIcon, Maximize2 } from 'lucide-react';
import type { MediaItem } from '@/content/types';

interface FilmFrameProps {
  item: MediaItem;
  onOpen?: (item: MediaItem) => void;
  className?: string;
  aspectClassName?: string;
  reducedMotion?: boolean;
}

const ASPECT_MAP: Record<MediaItem['aspectRatio'], string> = {
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '1/1': 'aspect-square',
  '16/9': 'aspect-video',
};

export function FilmFrame({
  item,
  onOpen,
  className = '',
  aspectClassName,
  reducedMotion = false,
}: FilmFrameProps) {
  const aspectClass = aspectClassName ?? ASPECT_MAP[item.aspectRatio];

  if (item.status === 'pending' || !item.src) {
    return (
      <article
        className={`border border-dashed border-[var(--color-rule-subtle)] bg-[var(--color-paper-alt)]/55 p-4 sm:p-5 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between pb-2.5 border-b border-dotted border-[var(--color-rule-subtle)] text-[10px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
          <span>FRAME {item.frameCode}</span>
          <span>{item.type === 'video' ? 'REEL RESERVED' : 'ROLL RESERVED'}</span>
        </div>

        <div
          className={`my-4 ${aspectClass} w-full border border-[var(--color-rule-hairline)] bg-[var(--color-paper)]/60 flex flex-col items-center justify-center p-6 text-center`}
        >
          {item.type === 'video' ? (
            <Film
              className="w-5 h-5 text-[var(--color-ink-faint)] mb-2.5"
              aria-hidden="true"
            />
          ) : (
            <ImageIcon
              className="w-5 h-5 text-[var(--color-ink-faint)] mb-2.5"
              aria-hidden="true"
            />
          )}
          <p className="font-display text-base sm:text-lg font-medium text-[var(--color-ink-soft)]">
            {item.title}
          </p>
          <p className="mt-2 max-w-[26rem] font-letter italic text-sm sm:text-[0.95rem] text-[var(--color-ink-muted)] leading-relaxed">
            {item.caption}
          </p>
        </div>

        <div className="pt-2 border-t border-dotted border-[var(--color-rule-subtle)] flex items-center justify-between text-[10px] font-editorial-mono uppercase tracking-[0.14em] text-[var(--color-ink-faint)]">
          <span>Awaiting personal asset</span>
          <span>mediaManifest.ts</span>
        </div>
      </article>
    );
  }

  const isVideo = item.type === 'video';

  return (
    <figure
      className={`group border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-2.5 sm:p-3.5 flex flex-col justify-between ${className}`}
    >
      {/* Analog contact-sheet top strip */}
      <div className="flex items-center justify-between gap-2 pb-2 px-0.5 text-[10px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
        <span>FRAME {item.frameCode}</span>
        <span>{item.date ?? (isVideo ? 'VIDEO REEL' : 'ARCHIVE PRINT')}</span>
      </div>

      {/* Media Plate */}
      <div
        className={`relative w-full ${aspectClass} overflow-hidden border border-[var(--color-rule-subtle)] bg-[var(--color-obsidian)]`}
      >
        {isVideo ? (
          <video
            src={item.src}
            poster={item.poster}
            controls
            playsInline
            preload="none"
            className="h-full w-full object-contain bg-[var(--color-obsidian)]"
          >
            Your browser does not support video playback.
          </video>
        ) : (
          <button
            type="button"
            onClick={() => onOpen?.(item)}
            aria-label={`Inspect ${item.title} in fullscreen viewer`}
            className="relative block h-full w-full text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-ivory-on-dark)]"
          >
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className={`h-full w-full object-cover ${
                reducedMotion
                  ? ''
                  : 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]'
              }`}
            />
            <span
              aria-hidden="true"
              className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[var(--color-obsidian)]/80 text-[var(--color-ivory-on-dark)] text-[10px] font-editorial-mono uppercase tracking-[0.14em] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-200"
            >
              <Maximize2 className="w-3 h-3" />
              <span>Inspect</span>
            </span>
          </button>
        )}
      </div>

      {/* Always-visible editorial caption (accessible on both desktop & touch) */}
      <figcaption className="pt-3 px-0.5 flex items-start justify-between gap-3">
        <div>
          <p className="font-display text-base sm:text-lg font-medium leading-snug text-[var(--color-ink)]">
            {item.title}
          </p>
          <p className="mt-1 font-letter italic text-sm sm:text-[0.98rem] leading-relaxed text-[var(--color-ink-muted)]">
            {item.caption}
          </p>
        </div>
        {isVideo && onOpen && (
          <button
            type="button"
            onClick={() => onOpen(item)}
            aria-label={`Open ${item.title} in fullscreen viewer`}
            className="shrink-0 p-1.5 border border-[var(--color-rule-subtle)] text-[var(--color-ink-muted)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        )}
      </figcaption>
    </figure>
  );
}
