import type { CSSProperties } from 'react';

/**
 * Shared motion language for the entire site.
 * All scroll-reveal variants map onto CSS classes defined in app/globals.css,
 * keeping the animation system dependency-free, transform/opacity-only and
 * fully compatible with prefers-reduced-motion.
 */

export type RevealVariant =
  | 'fadeIn'
  | 'fadeInUp'
  | 'fadeInLeft'
  | 'fadeInRight'
  | 'scaleIn';

/** Reveal variant → CSS modifier class. */
export const revealClassNames: Record<RevealVariant, string> = {
  fadeIn: 'reveal-fade',
  fadeInUp: 'reveal-up',
  fadeInLeft: 'reveal-left',
  fadeInRight: 'reveal-right',
  scaleIn: 'reveal-scale',
};

/** Stagger container / item class tokens (used by Stagger + direct CSS). */
export const staggerContainerClass = 'stagger';
export const staggerItemClass = 'reveal reveal-up';

/** Default timing values in milliseconds, mirrored in CSS custom properties. */
export const MOTION = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  duration: {
    hover: 180,
    reveal: 600,
    enter: 650,
    staggerStep: 70,
  },
  distance: {
    reveal: 22,
    enter: 20,
  },
} as const;

/** Build a CSS custom-property style object for entrance delays. */
export function enterDelayStyle(delayMs: number): CSSProperties {
  return { '--enter-delay': `${delayMs}ms` } as CSSProperties;
}
