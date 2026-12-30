import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, PROCESS_STEPS, WHY_CHOOSE_US } from '@/data/siteData';
import { AppIcon } from '@/components/ui/AppIcon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, Stagger } from '@/components/motion/Reveal';

export function WhyChooseUsAndProcess() {
  return (
    <div id="why-and-process-wrapper">
      <section
        id="why-choose-us-section"
        className="section section-muted border-b border-border"
      >
        <div className="shell">
          <SectionHeader
            eyebrow="The Thinkable Advantage"
            title="Why Choose Thinkable Innovations?"
            description="We combine business understanding with solid technical craftsmanship to deliver practical systems you actually enjoy using."
            className="mb-12 md:mb-16"
          />

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8" step={80}>
            {WHY_CHOOSE_US.map((item) => (
              <Reveal key={item.title} as="article" className="card card-hover p-6 sm:p-8">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface-muted">
                  <AppIcon name={item.icon} className="h-5 w-5 text-foreground" />
                </span>
                <h3 className="mb-2 text-xl font-bold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
              </Reveal>
            ))}
          </Stagger>

          <Reveal
            variant="fadeInUp"
            delay={100}
            className="card card-accent mx-auto mt-12 flex max-w-5xl flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-foreground font-display text-sm font-bold text-primary">
                PK
              </span>
              <div>
                <p className="text-base font-bold on-accent">{COMPANY_INFO.proprietor}</p>
                <p className="text-xs on-accent-muted">
                  Proprietor &amp; Technology Lead — Thinkable Innovations
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed on-accent-muted md:text-right">
              &ldquo;We treat your business with the care of a trusted in-house team. No junior sales
              reps, no hidden handoffs.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <section id="process-section" className="section border-b border-border">
        <div className="shell">
          <SectionHeader
            eyebrow="Structured Execution"
            title="From Idea to Implementation"
            description="A transparent, battle-tested 7-step engineering methodology that eliminates uncertainty and ensures predictable milestones."
            className="mb-12 md:mb-16"
          />

          <Stagger as="ol" className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4" step={70}>
            {PROCESS_STEPS.map((step, index) => (
              <Reveal
                key={step.step}
                as="li"
                className={`card card-hover relative overflow-hidden p-6 ${
                  index === PROCESS_STEPS.length - 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <span
                  className="pointer-events-none absolute right-4 top-2 select-none font-display text-7xl font-bold leading-none text-foreground opacity-[0.06]"
                  aria-hidden="true"
                >
                  {String(step.step).padStart(2, '0')}
                </span>
                <div className="relative z-10">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                      Step {step.step}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-muted">{step.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </Stagger>

          <Reveal
            variant="fadeIn"
            className="card card-elevated mt-12 flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center"
          >
            <div>
              <p className="text-base font-bold text-foreground">
                Verified deliverables, weekly progress sync and zero guesswork.
              </p>
              <p className="mt-2 text-sm text-muted">
                No commitment required for an initial discovery call.
              </p>
            </div>
            <Link
              href="/quote?service=Custom%20Software"
              className="btn-primary group shrink-0 text-sm"
            >
              <span>Initiate Step 01</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
