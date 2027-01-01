import { gsap } from '@/lib/gsap';

/**
 * Progressive scroll-triggered reveal for Section 03 (How It All Began).
 * Keeps motion restrained and reading-first; skips immediately under reduced motion.
 */
export function createTimelineScrollReveals(
  root: HTMLElement,
  reducedMotion: boolean
): gsap.Context {
  return gsap.context(() => {
    const entries = gsap.utils.toArray<HTMLElement>('[data-timeline-entry]');

    if (reducedMotion) {
      gsap.set(entries, { opacity: 1, y: 0, clearProps: 'transform' });
      return;
    }

    for (const entry of entries) {
      gsap.fromTo(
        entry,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: entry,
            start: 'top 86%',
            once: true,
          },
        }
      );
    }
  }, root);
}
