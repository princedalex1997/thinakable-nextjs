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
        className="border-b border-border bg-surface-muted py-20 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="The Thinkable Advantage"
            title="Why Choose Thinkable Innovations?"
            description="We combine business understanding with solid technical craftsmanship to deliver practical systems you actually enjoy using."
            className="mb-16"
          />

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" step={80}>
            {WHY_CHOOSE_US.map((item) => (
              <Reveal key={item.title} as="article" className="card card-hover p-6">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-muted">
                  <AppIcon name={item.icon} className="h-5 w-5 text-foreground" />
                </span>
                <h3 className="mb-2 text-lg font-bold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.desc}</p>
              </Reveal>
            ))}
          </Stagger>

          <Reveal
            variant="fadeInUp"
            delay={100}
            className="card mx-auto mt-12 flex max-w-4xl flex-col items-center justify-between gap-4 p-6 sm:flex-row"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">
                PK
              </span>
              <div>
                <p className="text-sm font-bold text-foreground">{COMPANY_INFO.proprietor}</p>
                <p className="text-xs text-muted">
                  Proprietor &amp; Technology Lead — Thinkable Innovations
                </p>
              </div>
            </div>
            <p className="max-w-md text-sm text-muted sm:text-right">
              &ldquo;We treat your business with the care of a trusted in-house team. No junior sales
              reps, no hidden handoffs.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      <section id="process-section" className="border-b border-border py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Structured Execution"
            title="From Idea to Implementation"
            description="A transparent, battle-tested 7-step engineering methodology that eliminates uncertainty and ensures predictable milestones."
            className="mb-16"
          />

          <Stagger as="ol" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" step={70}>
            {PROCESS_STEPS.map((step, index) => (
              <Reveal
                key={step.step}
                as="li"
                className={`card card-hover p-5 ${
                  index === PROCESS_STEPS.length - 1 ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase text-muted">
                    Step {step.step}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-foreground">{step.title}</h3>
                <p className="mt-0.5 text-xs font-semibold text-muted">{step.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
              </Reveal>
            ))}
          </Stagger>

          <Reveal
            variant="fadeIn"
            className="mt-12 flex flex-col items-center justify-between gap-4 rounded-card border border-border bg-surface-muted p-6 sm:flex-row"
          >
            <div>
              <p className="text-sm font-bold text-foreground">
                Verified deliverables, weekly progress sync and zero guesswork.
              </p>
              <p className="mt-1 text-xs text-muted">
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
