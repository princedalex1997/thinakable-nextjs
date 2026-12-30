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
    <section className="scrim-hero section-grid flex min-h-[65vh] flex-col items-center justify-center px-5 py-24 text-center">
      <p
        className="enter-scale font-display text-8xl font-bold tracking-tighter text-foreground sm:text-9xl"
        style={delay(0)}
      >
        404
      </p>
      <h1
        className="enter mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
        style={delay(90)}
      >
        Page Not Found
      </h1>
      <p
        className="enter mt-4 max-w-md text-base leading-relaxed text-muted"
        style={delay(160)}
      >
        Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or
        deleted.
      </p>
      <div className="enter mt-8 flex flex-wrap items-center justify-center gap-4" style={delay(230)}>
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
