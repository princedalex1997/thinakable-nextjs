'use client';

import { useEffect } from 'react';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

const delay = (ms: number): CSSProperties => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-20 text-center">
      <span
        className="enter-scale flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-muted"
        style={delay(0)}
      >
        <AlertTriangle className="h-5 w-5 text-foreground" aria-hidden="true" />
      </span>
      <h1
        className="enter mt-5 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        style={delay(90)}
      >
        Something went wrong
      </h1>
      <p
        className="enter mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base"
        style={delay(160)}
      >
        An unexpected error interrupted this page. You can retry, or return to the homepage while
        we look into it.
      </p>
      {error.digest && (
        <p className="enter mt-2 font-mono text-xs text-muted" style={delay(200)}>
          Reference: {error.digest}
        </p>
      )}
      <div className="enter mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(230)}>
        <button type="button" onClick={reset} className="btn-primary text-sm">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </button>
        <Link href="/" className="btn-secondary text-sm">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
