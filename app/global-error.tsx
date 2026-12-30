'use client';

import './globals.css';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen items-center justify-center bg-background px-4 font-sans text-foreground antialiased">
        <title>Application Error | Thinkable Innovations</title>
        <main className="enter w-full max-w-md text-center">
          <p className="font-display text-6xl font-bold tracking-tight">Error</p>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">Something went wrong</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            The application encountered an unexpected problem. Please try again.
          </p>
          {error.digest && (
            <p className="mt-2 font-mono text-xs text-muted">Reference: {error.digest}</p>
          )}
          <button type="button" onClick={reset} className="btn-primary mt-8 text-sm">
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
