import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Applies restrained, compositor-only GSAP entrance and scroll-reveal motion.
 * Respects `prefers-reduced-motion` and keeps opacity visible so content is
 * never hidden if animations fail or scrolling is skipped.
 */
export function useEditorialMotion(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>('[data-animate="hero"]');
      if (heroItems.length > 0) {
        gsap.from(heroItems, {
          y: 14,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        });
      }

      const revealItems = gsap.utils.toArray<HTMLElement>('[data-animate="reveal"]');
      revealItems.forEach((item) => {
        gsap.from(item, {
          y: 18,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [rootRef]);
}
