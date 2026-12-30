'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { observeOnce, prefersReducedMotion } from '@/lib/observer';

interface CountUpProps {
  /** Final display value, e.g. "2,400+", "98%", "< 2 sec". Non-numeric text is left as-is. */
  value: string;
  duration?: number;
  className?: string;
}

const NUMBER_PATTERN = /^([^0-9]*)([0-9][0-9.,]*)(.*)$/;

function formatNumber(value: number, decimals: number, useGrouping: boolean): string {
  const rounded = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  if (!useGrouping) return rounded;
  const [integer, fraction] = rounded.split('.');
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return fraction ? `${grouped}.${fraction}` : grouped;
}

/**
 * Subtle numeric counter that animates once when scrolled into view.
 * SSR/no-JS/reduced-motion output is the exact final value.
 */
export function CountUp({ value, duration = 900, className = '' }: CountUpProps) {
  const [display, setDisplay] = useState(value);
  const nodeRef = useRef<HTMLSpanElement | null>(null);
  const setRef = useCallback((node: HTMLSpanElement | null) => {
    nodeRef.current = node;
  }, []);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const match = value.match(NUMBER_PATTERN);
    if (!match || prefersReducedMotion()) return;

    const [, prefix, numericText, suffix] = match;
    const target = Number(numericText.replace(/,/g, ''));
    if (!Number.isFinite(target) || target === 0) return;

    const decimals = numericText.includes('.') ? numericText.split('.')[1].length : 0;
    const useGrouping = numericText.includes(',');
    let frame: number | null = null;

    const stopObserving = observeOnce(node, () => {
      const startTime = performance.now();
      setDisplay(`${prefix}${formatNumber(0, decimals, useGrouping)}${suffix}`);

      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(`${prefix}${formatNumber(target * eased, decimals, useGrouping)}${suffix}`);
        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setDisplay(value);
        }
      };

      frame = requestAnimationFrame(tick);
    });

    return () => {
      stopObserving();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={setRef} className={className}>
      <span aria-hidden="true" className="tabular-nums">
        {display}
      </span>
      <span className="sr-only">{value}</span>
    </span>
  );
}

export default CountUp;
