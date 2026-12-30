/**
 * Shared, lazy-initialised IntersectionObserver used by every scroll-reveal
 * and counter animation. One observer serves the whole page and each element
 * is unobserved after its first reveal, so animations never replay while
 * scrolling up and down and no extra observer instances are created.
 */

type ObserverCallback = () => void;

let sharedObserver: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, ObserverCallback>();

function getObserver(): IntersectionObserver | null {
  if (typeof IntersectionObserver === 'undefined') return null;

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const callback = callbacks.get(entry.target);
          if (!callback) continue;

          callbacks.delete(entry.target);
          sharedObserver?.unobserve(entry.target);
          callback();
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -8% 0px',
      },
    );
  }

  return sharedObserver;
}

/**
 * Run `callback` once when `element` first enters the viewport.
 * Falls back to running immediately when IntersectionObserver is unavailable
 * (older browsers, server rendering, or test environments).
 */
export function observeOnce(element: Element, callback: ObserverCallback): () => void {
  const observer = getObserver();

  if (!observer) {
    callback();
    return () => undefined;
  }

  callbacks.set(element, callback);
  observer.observe(element);

  return () => {
    callbacks.delete(element);
    observer.unobserve(element);
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
