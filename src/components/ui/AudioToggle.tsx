import { Volume2, VolumeX } from 'lucide-react';
import { useAmbientAudio } from '@/hooks/useAmbientAudio';

interface AudioToggleProps {
  className?: string;
}

export function AudioToggle({ className = '' }: AudioToggleProps) {
  const { audioEnabled, toggleAudio } = useAmbientAudio();

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={audioEnabled}
      aria-label={audioEnabled ? 'Mute ambient sound' : 'Play ambient sound'}
      className={`inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--color-rule-subtle)] bg-[var(--color-paper)]/85 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] ${className}`}
    >
      {audioEnabled ? (
        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
      ) : (
        <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      <span>{audioEnabled ? 'Sound On' : 'Sound Off'}</span>
    </button>
  );
}
