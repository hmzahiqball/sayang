import { Suspense, lazy, useCallback, useState } from 'react';
import { Minus, Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { BRACELET_SECTION_COPY } from '@/content/storyConfig';
import { REFERENCE_ASSETS } from '@/content/mediaManifest';
import { useExperience } from '@/context/ExperienceContext';
import { useInViewMount } from '@/hooks/useInViewMount';
import { useViewportCapability } from '@/hooks/useViewportCapability';
import { EditorialRule } from '@/components/layout/EditorialRule';
import { SceneErrorBoundary } from '@/components/ui/SceneErrorBoundary';
import type { BraceletViewMode } from '@/scenes/bracelet/BraceletScene';

const LazyBraceletScene = lazy(
  () => import('@/scenes/bracelet/BraceletScene')
);

export function Section04Bracelet() {
  const { ref: mountRef, isNearViewport } = useInViewMount('500px 0px');
  const { isMobile, webglSupported } = useViewportCapability();
  const { reducedMotion } = useExperience();

  const [viewMode, setViewMode] = useState<BraceletViewMode>('together');
  const [autoRotate, setAutoRotate] = useState<boolean>(!reducedMotion);
  const [resetCounter, setResetCounter] = useState<number>(0);
  const [zoomStep, setZoomStep] = useState<number>(0);

  const handleSelectView = useCallback((mode: BraceletViewMode) => {
    setViewMode(mode);
    setZoomStep(0);
  }, []);

  const handleReset = useCallback(() => {
    setZoomStep(0);
    setResetCounter((c) => c + 1);
  }, []);

  return (
    <section
      id="something-we-keep"
      aria-labelledby="something-we-keep-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6">
          <span className="editorial-kicker">
            SEC. {BRACELET_SECTION_COPY.sectionNumber} —{' '}
            {BRACELET_SECTION_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {BRACELET_SECTION_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <h2
              id="something-we-keep-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.2rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {BRACELET_SECTION_COPY.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7">
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              &ldquo;{BRACELET_SECTION_COPY.description}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* Exhibition Grid: 3D Showcase + Editorial Object Plaque */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* 3D Interactive Exhibition Vitrine */}
        <div
          ref={mountRef}
          className="lg:col-span-8 border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-2.5 sm:p-4 flex flex-col justify-between"
        >
          {/* Top Vitrine Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 sm:pb-3 px-1 text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
            <span>
              EXHIBIT 04 ·{' '}
              {viewMode === 'together'
                ? 'MATCHING PAIR'
                : viewMode === 'putra'
                  ? "PUTRA'S BAND (18 LINKS)"
                  : "SALVA'S BAND (16 LINKS)"}
            </span>
            <span className="hidden sm:inline">
              {isMobile
                ? BRACELET_SECTION_COPY.interactionHintMobile
                : BRACELET_SECTION_COPY.interactionHintDesktop}
            </span>
          </div>

          {/* 3D Canvas Stage */}
          <div className="relative w-full aspect-[4/3.6] sm:aspect-[16/10.5] border border-[var(--color-rule)] bg-[#ebe6dc] overflow-hidden">
            {webglSupported ? (
              isNearViewport ? (
                <SceneErrorBoundary
                  fallback={
                    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[var(--color-paper-alt)]">
                      <img
                        src={REFERENCE_ASSETS.braceletReference}
                        alt="Matching Stainless Steel Italian Charm Bracelets reference"
                        className="max-h-56 object-contain mix-blend-multiply"
                      />
                      <p className="mt-4 editorial-kicker">
                        3D exhibition paused · Showing archival reference
                      </p>
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="h-full w-full flex items-center justify-center">
                        <p className="editorial-kicker">
                          Preparing studio exhibition...
                        </p>
                      </div>
                    }
                  >
                    <LazyBraceletScene
                      viewMode={viewMode}
                      autoRotate={autoRotate}
                      resetCounter={resetCounter}
                      zoomStep={zoomStep}
                      isMobile={isMobile}
                      reducedMotion={reducedMotion}
                      onSelectView={handleSelectView}
                    />
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                <div className="h-full w-full flex items-center justify-center">
                  <p className="editorial-kicker">
                    Scroll closer to inspect 3D exhibition
                  </p>
                </div>
              )
            ) : (
              /* Graceful static fallback if WebGL is unsupported */
              <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[var(--color-paper-alt)]">
                <img
                  src={REFERENCE_ASSETS.braceletReference}
                  alt="Matching Stainless Steel Italian Charm Bracelets reference"
                  className="max-h-56 object-contain mix-blend-multiply"
                />
                <p className="mt-4 editorial-kicker">
                  3D preview unavailable in this browser · Showing archival
                  reference
                </p>
              </div>
            )}

            {/* Subtle editorial corner date watermark inside stage */}
            <div className="pointer-events-none absolute bottom-3 left-3.5 text-[10px] font-editorial-mono uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              {BRACELET_SECTION_COPY.dateDisplay}
            </div>
          </div>

          {/* Exhibition Controls Bar */}
          <div className="pt-3 sm:pt-4 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Band View Switcher */}
            <div
              role="tablist"
              aria-label="Bracelet inspection view"
              className="inline-flex max-w-full border border-[var(--color-rule)] bg-[var(--color-paper)] self-start"
            >
              {BRACELET_SECTION_COPY.views.map((view, idx) => {
                const isSelected = viewMode === view.id;
                return (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleSelectView(view.id)}
                    className={`px-2 sm:px-3.5 py-2 text-[9.5px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.1em] sm:tracking-[0.14em] transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--color-ink)] text-[var(--color-paper)]'
                        : 'bg-transparent text-[var(--color-ink-soft)] hover:text-[var(--color-ink)]'
                    } ${idx > 0 ? 'border-l border-[var(--color-rule)]' : ''}`}
                  >
                    {view.label}
                  </button>
                );
              })}
            </div>

            {/* Utility Controls: Zoom, Auto-Rotate, Reset */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex border border-[var(--color-rule-subtle)]">
                <button
                  type="button"
                  onClick={() => setZoomStep((z) => Math.max(-2, z - 1))}
                  aria-label="Zoom out"
                  className="p-1.5 text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-alt)] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomStep((z) => Math.min(3, z + 1))}
                  aria-label="Zoom in"
                  className="p-1.5 border-l border-[var(--color-rule-subtle)] text-[var(--color-ink-soft)] hover:text-[var(--color-ink)] hover:bg-[var(--color-paper-alt)] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                aria-pressed={autoRotate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-rule-subtle)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.14em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
              >
                {autoRotate ? (
                  <Pause className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Play className="w-3 h-3" aria-hidden="true" />
                )}
                <span>{autoRotate ? 'Pause Spin' : 'Auto Spin'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--color-rule-subtle)] text-[10px] sm:text-[11px] font-editorial-mono uppercase tracking-[0.14em] text-[var(--color-ink-soft)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Archival Object Plaque & Date Annotation */}
        <aside className="lg:col-span-4 border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[var(--color-rule)]">
              <span className="editorial-kicker">Archival Plaque</span>
              <span className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink)]">
                No. 24-12
              </span>
            </div>

            {/* Prominent Editorial Date Annotation */}
            <div className="py-6 border-b border-dotted border-[var(--color-rule-subtle)]">
              <p className="font-editorial-mono text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
                Date Shared
              </p>
              <p className="mt-2 font-display text-3xl sm:text-[2.15rem] font-semibold tracking-[0.04em] text-[var(--color-ink)]">
                {BRACELET_SECTION_COPY.dateDisplay}
              </p>
              <p className="mt-1 font-editorial-mono text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
                {BRACELET_SECTION_COPY.dateFull}
              </p>
            </div>

            {/* Object Specifications */}
            <dl className="mt-5 space-y-3.5">
              {BRACELET_SECTION_COPY.objectSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col gap-0.5 pb-3 border-b border-[var(--color-rule-hairline)] last:border-b-0 last:pb-0"
                >
                  <dt className="font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
                    {spec.label}
                  </dt>
                  <dd className="font-letter text-base sm:text-[1.05rem] text-[var(--color-ink)]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="pt-4 border-t border-[var(--color-rule-subtle)] font-letter italic text-sm text-[var(--color-ink-muted)] leading-relaxed">
            Tip: Rotate the band to inspect the brushed satin faces, polished
            side rails, and the inner stainless steel hallmark on each modular
            link.
          </p>
        </aside>
      </div>

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
