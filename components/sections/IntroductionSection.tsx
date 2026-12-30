import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { Reveal, Stagger } from '@/components/motion/Reveal';

export function IntroductionSection() {
  return (
    <section
      id="introduction-section"
      className="section section-muted border-b border-border"
    >
      <div className="shell">
        <Reveal className="mx-auto mb-12 max-w-3xl space-y-6 text-center md:mb-16">
          <span className="eyebrow">Workflow-Centric Engineering</span>
          <h2 className="section-title text-balance text-foreground">
            Technology Built Around Your Business
          </h2>
          <p className="text-pretty text-lead font-medium text-foreground">
            Every business is different. Your software should be too.
          </p>
          <p className="text-pretty text-base leading-relaxed text-muted">
            At Thinkable Innovations, we don&apos;t believe in forcing businesses to change their
            processes just to fit generic software. We understand your requirements, map your
            workflows and develop solutions that fit the way your organisation actually works.
          </p>
        </Reveal>

        <Stagger className="mx-auto mb-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          <Reveal
            variant="fadeInLeft"
            className="card card-hover space-y-6 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-muted">
                <X className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="card-title text-foreground">The Generic Software Dilemma</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Pre-built software forces your employees to change their habits, pay recurring monthly
              per-seat licensing penalties, and juggle multiple disconnected subscriptions.
            </p>
            <ul className="space-y-4 border-t border-border pt-6 text-sm text-muted">
              <li className="flex items-start gap-3">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>Rigid workflows that don&apos;t match your team&apos;s daily routine</span>
              </li>
              <li className="flex items-start gap-3">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>
                  Bloated features you never use, missing the 3 features you actually need
                </span>
              </li>
              <li className="flex items-start gap-3">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                <span>Recurring per-user costs that skyrocket as your organization expands</span>
              </li>
            </ul>
          </Reveal>

          <Reveal
            variant="fadeInRight"
            className="card card-accent card-hover space-y-6 p-6 sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary-foreground/20 bg-primary-foreground text-primary">
                <Check className="h-4 w-4" aria-hidden="true" />
              </span>
              <h3 className="card-title on-accent">The Thinkable Innovations Method</h3>
            </div>
            <p className="on-accent text-sm leading-relaxed">
              We analyze your exact paper notes, spreadsheets, and operational steps—crafting
              custom platforms that feel like a natural extension of your team.
            </p>
            <ul className="space-y-4 border-t border-primary-foreground/20 pt-6 text-sm">
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Precision mapping: Software mirrors your exact daily operational steps</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Full asset ownership with zero restrictive per-seat penalties</span>
              </li>
              <li className="flex items-start gap-3">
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
            className="btn-primary group px-6 py-4 text-sm"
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
