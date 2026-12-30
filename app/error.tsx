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
    <section className="flex min-h-[65vh] flex-col items-center justify-center px-5 py-24 text-center">
      <span
        className="enter-scale flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-muted"
        style={delay(0)}
      >
        <AlertTriangle className="h-6 w-6 text-foreground" aria-hidden="true" />
      </span>
      <h1
        className="enter mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        style={delay(90)}
      >
        Something went wrong
      </h1>
      <p
        className="enter mt-4 max-w-md text-base leading-relaxed text-muted"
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
      <div className="enter mt-8 flex flex-wrap items-center justify-center gap-4" style={delay(230)}>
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
