import { useCallback, useEffect, useRef, useState } from 'react';
import {
  HOW_IT_BEGAN_COPY,
  OUR_STATISTICS,
  TIMELINE_MILESTONES,
} from '@/content/storyConfig';
import { useExperience } from '@/context/ExperienceContext';
import { createTimelineScrollReveals } from '@/animations/timelineAnimations';
import { EditorialRule } from '@/components/layout/EditorialRule';
import { TimelineEntry } from '@/components/editorial/TimelineEntry';

export function Section03HowItAllBegan() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useExperience();
  const [activeId, setActiveId] = useState<string>(
    TIMELINE_MILESTONES[0]?.id ?? ''
  );

  // Progressive scroll-triggered milestone reveals
  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const ctx = createTimelineScrollReveals(root, reducedMotion);
    return () => ctx.revert();
  }, [reducedMotion]);

  // Active milestone tracking via IntersectionObserver
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;

    const nodes = root.querySelectorAll<HTMLElement>('[data-milestone-id]');
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the most visible intersecting milestone
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-milestone-id');
          if (id) setActiveId(id);
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.35, 0.65],
      }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const handleJumpToMilestone = useCallback(
    (milestoneId: string) => {
      setActiveId(milestoneId);
      const target = document.getElementById(milestoneId);
      if (target) {
        target.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    },
    [reducedMotion]
  );

  const activeIndex = Math.max(
    0,
    TIMELINE_MILESTONES.findIndex((m) => m.id === activeId)
  );
  const activeNumber = TIMELINE_MILESTONES[activeIndex]?.number ?? '01';

  return (
    <section
      ref={sectionRef}
      id="how-it-all-began"
      aria-labelledby="how-it-all-began-heading"
      className="relative w-full py-12 sm:py-16 md:py-20"
    >
      {/* Editorial Section Header */}
      <div className="mb-8 sm:mb-12">
        <div className="flex items-center justify-between border-b border-[var(--color-rule-subtle)] pb-3 mb-6">
          <span className="editorial-kicker">
            SEC. {HOW_IT_BEGAN_COPY.sectionNumber} —{' '}
            {HOW_IT_BEGAN_COPY.sectionLabel}
          </span>
          <span className="editorial-kicker hidden sm:inline">
            {HOW_IT_BEGAN_COPY.eyebrow}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
          <div className="lg:col-span-6">
            <h2
              id="how-it-all-began-heading"
              className="font-display text-3xl sm:text-4xl md:text-[3.2rem] font-semibold tracking-[-0.025em] leading-[1.06] text-[var(--color-ink)]"
            >
              {HOW_IT_BEGAN_COPY.headline}
            </h2>
          </div>
          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-rule-subtle)] lg:pl-7">
            <p className="font-letter italic text-lg sm:text-xl leading-relaxed text-[var(--color-ink-soft)]">
              {HOW_IT_BEGAN_COPY.intro}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Chapter Strip (< lg) */}
      <nav
        aria-label="Story chapters"
        className="lg:hidden sticky top-0 z-20 -mx-[var(--gutter-x)] px-[var(--gutter-x)] py-3 mb-8 bg-[var(--color-paper)]/95 backdrop-blur-[2px] border-y border-[var(--color-rule-subtle)]"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-editorial-mono text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)] shrink-0">
            Ch. {activeNumber} / 06
          </span>
          <div className="flex items-center gap-1 sm:gap-1.5">
            {TIMELINE_MILESTONES.map((item) => {
              const isCurrent = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleJumpToMilestone(item.id)}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Jump to chapter ${item.number}: ${item.title}`}
                  className={`h-6 min-w-6 sm:h-7 sm:min-w-7 px-1 sm:px-1.5 font-editorial-mono text-[10px] tracking-[0.08em] border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[var(--color-ink)] text-[var(--color-paper)] border-[var(--color-ink)]'
                      : 'bg-transparent text-[var(--color-ink-muted)] border-[var(--color-rule-subtle)] hover:border-[var(--color-rule)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.number}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Two-Column Broadsheet Reading Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Desktop Sticky Chapter Index & Archival Colophon */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-8">
          <div className="border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-6">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--color-rule-subtle)]">
              <span className="editorial-kicker">Chapter Index</span>
              <span className="font-editorial-mono text-[11px] tracking-[0.16em] text-[var(--color-ink)]">
                {activeNumber} / 06
              </span>
            </div>

            <nav aria-label="Story timeline chapters" className="mt-4">
              <ol className="space-y-1">
                {TIMELINE_MILESTONES.map((item) => {
                  const isCurrent = item.id === activeId;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleJumpToMilestone(item.id)}
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`w-full text-left px-3 py-2.5 flex items-baseline gap-3 border-l-2 transition-colors duration-200 cursor-pointer ${
                          isCurrent
                            ? 'border-[var(--color-ink)] bg-[var(--color-paper-alt)]/80 text-[var(--color-ink)]'
                            : 'border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] hover:border-[var(--color-rule-subtle)]'
                        }`}
                      >
                        <span className="font-editorial-mono text-[10px] tracking-[0.14em] shrink-0">
                          {item.number}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block font-display text-sm font-medium leading-snug truncate">
                            {item.title}
                          </span>
                          {item.date && (
                            <span className="block mt-0.5 font-editorial-mono text-[10px] tracking-[0.12em] opacity-75">
                              {item.date}
                            </span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </nav>

            {/* Compact Archival Statistics from the printed edition */}
            <div className="mt-6 pt-5 border-t border-[var(--color-rule-subtle)]">
              <p className="editorial-kicker mb-3">Our Little Statistics</p>
              <dl className="space-y-2">
                {OUR_STATISTICS.slice(0, 4).map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-baseline justify-between gap-3 text-xs"
                  >
                    <dt className="font-letter italic text-sm text-[var(--color-ink-soft)]">
                      {stat.label}
                    </dt>
                    <dd className="font-editorial-mono text-[11px] text-[var(--color-ink)] shrink-0">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>

        {/* Editorial Timeline Stream */}
        <div className="lg:col-span-8 space-y-12 sm:space-y-16">
          {TIMELINE_MILESTONES.map((milestone, index) => (
            <TimelineEntry
              key={milestone.id}
              milestone={milestone}
              isActive={milestone.id === activeId}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Mobile Archival Statistics Strip (< lg) */}
      <div className="lg:hidden mt-12 border border-[var(--color-rule)] bg-[var(--color-paper-elevated)] p-5">
        <p className="editorial-kicker mb-3 pb-2 border-b border-[var(--color-rule-subtle)]">
          Our Little Statistics
        </p>
        <dl className="grid grid-cols-2 gap-4">
          {OUR_STATISTICS.slice(0, 4).map((stat) => (
            <div key={stat.label}>
              <dd className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                {stat.value}
              </dd>
              <dt className="mt-0.5 font-letter italic text-sm text-[var(--color-ink-muted)] leading-snug">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>

      <EditorialRule variant="double" className="mt-14 sm:mt-16" />
    </section>
  );
}
