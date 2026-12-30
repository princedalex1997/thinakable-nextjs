'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, ElementType, ReactNode } from 'react';
import { observeOnce } from '@/lib/observer';
import { revealClassNames, type RevealVariant } from '@/lib/motion';

type RevealProps = {
  /** Element to render — keeps semantic HTML (article, li, section…) intact. */
  as?: ElementType;
  variant?: RevealVariant;
  /** Extra delay in milliseconds (combined with stagger index when inside Stagger). */
  delay?: number;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
  [key: string]: unknown;
};

/**
 * Scroll-triggered reveal wrapper.
 *
 * - Content is visible by default (SSR / no-JS / reduced-motion safe).
 * - When JS + motion are available, the pre-hydration script adds
 *   `motion-ready` to <html>, CSS hides the element, and one shared
 *   IntersectionObserver reveals it once when it enters the viewport.
 * - Uses opacity + transform only and causes no layout shift.
 */
export function Reveal({
  as: Component = 'div',
  variant = 'fadeInUp',
  delay = 0,
  className = '',
  children,
  style,
  ...rest
}: RevealProps) {
  const nodeRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  const setRef = useCallback((node: HTMLElement | null) => {
    nodeRef.current = node;
  }, []);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    // Lets the pre-hydration script know React is alive so it keeps the
    // reveal system enabled instead of falling back to always-visible content.
    (window as Window & { __motionHydrated?: boolean }).__motionHydrated = true;

    return observeOnce(node, () => setVisible(true));
  }, []);

  return (
    <Component
      ref={setRef}
      className={`reveal ${revealClassNames[variant]} ${visible ? 'is-visible' : ''} ${className}`
        .replace(/\s+/g, ' ')
        .trim()}
      style={{ ...style, '--reveal-delay': `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </Component>
  );
}

type StaggerProps = {
  as?: ElementType;
  /** Delay added between each direct child reveal, in milliseconds. */
  step?: number;
  className?: string;
  children?: ReactNode;
  style?: CSSProperties;
  [key: string]: unknown;
};

/**
 * Stagger container (`staggerContainer` variant equivalent).
 * Direct `.reveal` children receive `--stagger-index` via CSS nth-child rules,
 * so no per-item JS is required.
 */
export function Stagger({
  as: Component = 'div',
  step = 70,
  className = '',
  children,
  style,
  ...rest
}: StaggerProps) {
  return (
    <Component
      className={`stagger ${className}`.trim()}
      style={{ ...style, '--stagger-step': `${step}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default Reveal;
