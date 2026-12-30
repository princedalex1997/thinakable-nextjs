'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { observeOnce } from '@/lib/observer';

/**
 * Intersection Observer hook for scroll-triggered animations.
 *
 * Kept for API compatibility; it now delegates to the shared, single
 * IntersectionObserver in `lib/observer.ts` and fires once per element so
 * sections never re-animate when scrolling back up.
 */
export function useInView<T extends Element = HTMLDivElement>(options: {
  threshold?: number;
  root?: Element;
  rootMargin?: string;
} = {}) {
  void options;
  const elementRef = useRef<T | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const ref = useCallback((node: T | null) => {
    elementRef.current = node;
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    return observeOnce(element, () => setIsIntersecting(true));
  }, []);

  return { ref, isIntersecting };
}

export default useInView;
