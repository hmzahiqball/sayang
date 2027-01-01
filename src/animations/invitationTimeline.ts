import { gsap } from '@/lib/gsap';

export interface InvitationAnimationRefs {
  root: HTMLElement;
}

/**
 * Modular GSAP entrance & ambient motion choreography for Section 01 (The Invitation).
 * Uses gsap.context() so all tweens and inline styles revert cleanly on unmount.
 */
export function createInvitationEntrance(
  root: HTMLElement,
  reducedMotion: boolean
): gsap.Context {
  return gsap.context(() => {
    const q = gsap.utils.selector(root);

    if (reducedMotion) {
      gsap.set(
        q(
          '[data-inv-rule], [data-inv-meta], [data-inv-line], [data-inv-subcopy], [data-inv-cta], [data-inv-footer], [data-inv-frame]'
        ),
        { opacity: 1, y: 0, yPercent: 0, scaleX: 1, clearProps: 'transform' }
      );
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
    });

    // Initial state
    gsap.set(q('[data-inv-frame]'), { opacity: 0 });
    gsap.set(q('[data-inv-rule]'), { scaleX: 0, transformOrigin: 'center center' });
    gsap.set(q('[data-inv-meta]'), { opacity: 0, y: 10 });
    gsap.set(q('[data-inv-line]'), { yPercent: 112, opacity: 0 });
    gsap.set(q('[data-inv-subcopy]'), { opacity: 0, y: 16 });
    gsap.set(q('[data-inv-cta]'), { opacity: 0, y: 14 });
    gsap.set(q('[data-inv-footer]'), { opacity: 0, y: 8 });

    // 1. Subtle editorial opening curtain & hairline expansion
    tl.to(q('[data-inv-frame]'), {
      opacity: 1,
      duration: 0.55,
      ease: 'power2.out',
    })
      .to(
        q('[data-inv-rule]'),
        {
          scaleX: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.inOut',
        },
        '-=0.35'
      )
      // 2. Editorial label & dateline
      .to(
        q('[data-inv-meta]'),
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
        },
        '-=0.35'
      )
      // 3. Masked serif headline rise
      .to(
        q('[data-inv-line]'),
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power4.out',
        },
        '-=0.25'
      )
      // 4. Supporting editorial sentence
      .to(
        q('[data-inv-subcopy]'),
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        '-=0.45'
      )
      // 5. Primary CTA reveal
      .to(
        q('[data-inv-cta]'),
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
        },
        '-=0.4'
      )
      // 6. Quiet colophon footer
      .to(
        q('[data-inv-footer]'),
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
        },
        '-=0.35'
      );

    // Subtle ambient paper-light drift (very restrained)
    const ambientOrb = q('[data-inv-ambient]');
    if (ambientOrb.length > 0) {
      gsap.to(ambientOrb, {
        xPercent: 4,
        yPercent: -3,
        scale: 1.04,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }
  }, root);
}

/**
 * Smooth editorial exit choreography when the visitor opens the letter.
 */
export function playInvitationExit(
  root: HTMLElement,
  reducedMotion: boolean,
  onComplete: () => void
): gsap.core.Timeline | null {
  if (reducedMotion) {
    onComplete();
    return null;
  }

  const q = gsap.utils.selector(root);

  const tl = gsap.timeline({
    onComplete,
  });

  tl.to(q('[data-inv-cta], [data-inv-subcopy], [data-inv-footer]'), {
    opacity: 0,
    y: -12,
    duration: 0.35,
    stagger: 0.04,
    ease: 'power2.in',
  })
    .to(
      q('[data-inv-line], [data-inv-meta]'),
      {
        opacity: 0,
        y: -18,
        duration: 0.42,
        stagger: 0.04,
        ease: 'power3.in',
      },
      '-=0.22'
    )
    .to(
      q('[data-inv-rule]'),
      {
        scaleX: 0,
        duration: 0.4,
        ease: 'power2.inOut',
      },
      '-=0.25'
    )
    .to(
      root,
      {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
      },
      '-=0.18'
    );

  return tl;
}
