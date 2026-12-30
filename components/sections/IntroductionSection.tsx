import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { Reveal, Stagger } from '@/components/motion/Reveal';

export function IntroductionSection() {
  return (
    <section id="introduction-section" className="border-b border-border bg-surface-muted py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-3xl space-y-4 text-center">
          <span className="eyebrow">Workflow-Centric Engineering</span>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Technology Built Around Your Business
          </h2>
          <p className="text-pretty text-lg font-medium leading-relaxed text-foreground">
            Every business is different. Your software should be too.
          </p>
          <p className="text-pretty text-sm leading-relaxed text-muted sm:text-base">
            At Thinkable Innovations, we don&apos;t believe in forcing businesses to change their
            processes just to fit generic software. We understand your requirements, map your
            workflows and develop solutions that fit the way your organisation actually works.
          </p>
        </Reveal>

        <Stagger className="mx-auto mb-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal variant="fadeInLeft" className="card card-hover space-y-4 p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-muted">
                <X className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-foreground">The Generic Software Dilemma</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Pre-built software forces your employees to change their habits, pay recurring monthly
              per-seat licensing penalties, and juggle multiple disconnected subscriptions.
            </p>
            <ul className="space-y-2.5 border-t border-border pt-4 text-sm text-muted">
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>Rigid workflows that don&apos;t match your team&apos;s daily routine</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>
                  Bloated features you never use, missing the 3 features you actually need
                </span>
              </li>
              <li className="flex items-start gap-2">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>Recurring per-user costs that skyrocket as your organization expands</span>
              </li>
            </ul>
          </Reveal>

          <Reveal
            variant="fadeInRight"
            className="card card-hover space-y-4 border-border-strong p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-foreground">The Thinkable Innovations Method</h3>
            </div>
            <p className="text-sm leading-relaxed text-foreground">
              We analyze your exact paper notes, spreadsheets, and operational steps—crafting
              custom platforms that feel like a natural extension of your team.
            </p>
            <ul className="space-y-2.5 border-t border-border pt-4 text-sm text-foreground">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Precision mapping: Software mirrors your exact daily operational steps</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Full asset ownership with zero restrictive per-seat penalties</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>End-to-end partner: Concept, UI/UX, coding, hosting, SEO, and printing</span>
              </li>
            </ul>
          </Reveal>
        </Stagger>

        <Reveal variant="fadeIn" className="text-center">
          <Link
            href="/quote?service=Custom%20Workflow%20Analysis"
            id="intro-tell-us-btn"
            className="btn-primary group px-6 py-3 text-sm"
          >
            <span>Tell Us What You Need</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
