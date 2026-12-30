import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found on Thinkable Innovations.',
  robots: { index: false, follow: true },
};

const delay = (ms: number): CSSProperties => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center px-4 py-20 text-center">
      <p
        className="enter-scale font-display text-7xl font-bold tracking-tight text-foreground sm:text-9xl"
        style={delay(0)}
      >
        404
      </p>
      <h1
        className="enter mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        style={delay(90)}
      >
        Page Not Found
      </h1>
      <p
        className="enter mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base"
        style={delay(160)}
      >
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or
        deleted.
      </p>
      <div className="enter mt-8 flex flex-wrap items-center justify-center gap-3" style={delay(230)}>
        <Link href="/" className="btn-primary text-sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link href="/contact" className="btn-secondary text-sm">
          Contact Us
        </Link>
      </div>
    </section>
  );
}
