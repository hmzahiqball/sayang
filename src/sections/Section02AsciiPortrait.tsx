import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ASCII_PORTRAIT_COPY } from '@/content/storyConfig';
import { REFERENCE_ASSETS } from '@/content/mediaManifest';
import { useExperience } from '@/context/ExperienceContext';
import { useInViewMount } from '@/hooks/useInViewMount';
import { useViewportCapability } from '@/hooks/useViewportCapability';
import { gsap } from '@/lib/gsap';
import { EditorialRule } from '@/components/layout/EditorialRule';
import { AsciiPortraitCanvas } from '@/scenes/ascii/AsciiPortraitCanvas';
import type { PortraitMode } from '@/scenes/ascii/silhouetteSampler';

export function Section02AsciiPortrait() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { ref: mountRef, isNearViewport } = useInViewMount('400px 0px');
  const { isMobile } = useViewportCapability();
  const { reducedMotion } = useExperience();

  const [mode, setMode] = useState<PortraitMode>('now');
  const [scattered, setScattered] = useState(false);

  // Subtle editorial entrance for section typography
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll('[data-ascii-reveal]'), {
        opacity: 0,
        y: 18,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const activeModeMeta = ASCII_PORTRAIT_COPY.modes[mode];

  return (
    <section
      ref={sectionRef}
      id="ascii-portrait"
      aria-labelledby="ascii-portrait-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 sm:mb-10">
        <div
          data-ascii-reveal
          className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6"
        >
          <span className="editorial-kicker">
            SEC. {ASCII_PORTRAIT_COPY.sectionNumber} —{' '}
            {ASCII_PORTRAIT_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {ASCII_PORTRAIT_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div data-ascii-reveal className="lg:col-span-7">
            <h2
              id="ascii-portrait-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.1rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {ASCII_PORTRAIT_COPY.headline}
            </h2>
          </div>
          <div
            data-ascii-reveal
            className="lg:col-span-5 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7"
          >
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              {ASCII_PORTRAIT_COPY.description}
            </p>
          </div>
        </div>
      </div>

      {/* Framed Darkroom Exhibition Plate */}
      <div
        ref={mountRef}
        className="border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-2.5 sm:p-4"
      >
        {/* Plate Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-3 px-1 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
          <span>
            {activeModeMeta.index}. {activeModeMeta.caption}
          </span>
          <span className="hidden sm:inline">
            {isMobile
              ? ASCII_PORTRAIT_COPY.interactionHintMobile
              : ASCII_PORTRAIT_COPY.interactionHintDesktop}
          </span>
        </div>

        {/* Interactive ASCII Portrait Canvas */}
        <div className="border border-[var(--color-rule)]">
          <AsciiPortraitCanvas
            sourceSrc={REFERENCE_ASSETS.silhouettes}
            mode={mode}
            scattered={scattered}
            isMobile={isMobile}
            isActive={isNearViewport}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Plate Controls Bar */}
        <div className="pt-3 sm:pt-4 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Portrait Switcher: Then ↔ Now */}
          <div
            role="tablist"
            aria-label="Portrait time state"
            className="inline-flex border border-[var(--color-rule)] bg-[var(--color-paper)] self-start"
          >
            {(['then', 'now'] as const).map((key) => {
              const item = ASCII_PORTRAIT_COPY.modes[key];
              const isSelected = mode === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setMode(key);
                    if (scattered) setScattered(false);
                  }}
                  className={`px-4 py-2 text-[11px] font-editorial-mono uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
                      : 'bg-transparent text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
                  } ${key === 'now' ? 'border-l border-[var(--color-rule)]' : ''}`}
                >
                  {item.index}. {item.label}
                </button>
              );
            })}
          </div>

          {/* Subtle Scatter / Reform Toggle + Mobile Hint */}
          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="sm:hidden text-[10px] font-editorial-mono uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
              Drag to disturb ink
            </span>
            <button
              type="button"
              onClick={() => setScattered((prev) => !prev)}
              aria-pressed={scattered}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-rule-subtle)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>{scattered ? 'Reform Portrait' : 'Disperse Ink'}</span>
            </button>
          </div>
        </div>
      </div>

      <EditorialRule variant="double" className="mt-12 sm:mt-14" />
    </section>
  );
}
