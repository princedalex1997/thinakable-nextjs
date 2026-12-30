'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { AppIcon } from '@/components/ui/AppIcon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';

interface FocusArea {
  title: string;
  short: string;
  icon: string;
  tagline: string;
  description: string;
  stack: string[];
  deliverables: string[];
}

const FOCUS_AREAS: FocusArea[] = [
  {
    title: 'Web Technologies',
    short: 'Web',
    icon: 'Globe',
    tagline: 'High-Performance Web Applications & Portals',
    description:
      'Websites, portals, dashboards, SaaS platforms and enterprise web applications built with modern architectures for speed and resilience.',
    stack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'GraphQL / REST'],
    deliverables: ['Custom Portals', 'Executive Dashboards', 'SaaS Architectures', 'E-Commerce Engines'],
  },
  {
    title: 'Mobile Applications',
    short: 'Mobile',
    icon: 'Smartphone',
    tagline: 'Cross-Platform Android & iOS Engineering',
    description:
      'Native and hybrid mobile applications designed for customers, employee field teams, education portals, and live GPS transport tracking.',
    stack: ['React Native', 'Flutter', 'TypeScript', 'Offline SQLite', 'Geofencing SDKs', 'Push Notifications'],
    deliverables: ['Parent & Student Apps', 'Field Staff Tools', 'Transport GPS Apps', 'On-Demand Service Portals'],
  },
  {
    title: 'Artificial Intelligence',
    short: 'AI',
    icon: 'Sparkles',
    tagline: 'Applied Intelligence & Workflow Automation',
    description:
      'AI assistants, automation, intelligent search, document processing and AI-powered business applications that eliminate manual toil.',
    stack: ['LLM Pipelines', 'Gemini AI API', 'RAG Vector Embeddings', 'OCR Document Parsing', 'FastAPI', 'Python'],
    deliverables: [
      'Document Processing / OCR',
      'Customer Support Assistants',
      'Semantic Search Systems',
      'Automated Summarizers',
    ],
  },
  {
    title: 'Cloud & Infrastructure',
    short: 'Cloud',
    icon: 'Cloud',
    tagline: 'High-Availability Hosting & DevOps',
    description:
      'Hosting, deployment, databases, automated backups, 24/7 monitoring and hardened application infrastructure with zero downtime.',
    stack: ['AWS', 'Google Cloud', 'Docker', 'PostgreSQL / MySQL', 'SSL Automation', 'CI/CD Pipelines'],
    deliverables: ['Domain & DNS Setup', 'Daily Automated Backups', 'Server Hardening', '99.9% Uptime SLA'],
  },
  {
    title: 'Business Systems & ERP',
    short: 'Business Systems',
    icon: 'Layers',
    tagline: 'Modular Enterprise Resource Platforms',
    description:
      'ERP, CRM, HR, finance, inventory, workflow and operational management systems connecting multiple departments seamlessly.',
    stack: [
      'Modular ERP Frameworks',
      'Multi-Tenant Databases',
      'Role-Based Access Control',
      'Automated PDF Invoicing',
    ],
    deliverables: [
      'Education ERP',
      'Inventory & Sales Hubs',
      'HR & Payroll Engines',
      'Custom Workflow Triggers',
    ],
  },
];

const delay = (ms: number): React.CSSProperties =>
  ({ '--enter-delay': `${ms}ms` }) as React.CSSProperties;

export function TechFocusSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeArea = FOCUS_AREAS[activeIndex];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const nextIndex =
      event.key === 'ArrowRight'
        ? (activeIndex + 1) % FOCUS_AREAS.length
        : (activeIndex - 1 + FOCUS_AREAS.length) % FOCUS_AREAS.length;
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="tech-focus-section"
      className="border-y border-border bg-surface-muted py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Technology Focus"
          title="Technology That Solves Real Problems"
          description="We master modern frameworks to deliver reliable, scalable software that delivers immediate operational results."
          className="mb-12"
        />

        <Reveal
          variant="fadeInUp"
          delay={80}
          className="mx-auto mb-8 grid max-w-4xl grid-cols-2 gap-2 sm:grid-cols-5"
          role="tablist"
          aria-label="Technology focus areas"
          onKeyDown={handleKeyDown}
        >
          {FOCUS_AREAS.map((area, index) => {
            const selected = activeIndex === index;
            return (
              <button
                key={area.short}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`tech-tab-${index}`}
                aria-selected={selected}
                aria-controls="tech-focus-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`flex items-center gap-2 rounded-xl border p-3 text-left text-xs font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] ${
                  selected
                    ? 'border-border-strong bg-surface text-foreground'
                    : 'border-border bg-surface/60 text-muted hover:bg-surface hover:text-foreground'
                }`}
              >
                <AppIcon name={area.icon} className="h-4 w-4 shrink-0 text-foreground" />
                <span className="truncate">{area.short}</span>
              </button>
            );
          })}
        </Reveal>

        <Reveal
          variant="fadeInUp"
          delay={140}
          id="tech-focus-panel"
          role="tabpanel"
          aria-labelledby={`tech-tab-${activeIndex}`}
          className="card mx-auto max-w-4xl p-6 sm:p-8"
        >
          <div key={activeIndex} className="tab-panel-enter">
            <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 md:flex-row md:items-center">
              <div>
                <div className="mb-1 flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-muted">
                    <AppIcon name={activeArea.icon} className="h-4 w-4 text-foreground" />
                  </span>
                  <h3 className="text-xl font-bold text-foreground">{activeArea.title}</h3>
                </div>
                <p className="text-xs font-medium text-muted">{activeArea.tagline}</p>
              </div>

              <Link
                href={`/quote?service=${encodeURIComponent(activeArea.title)}`}
                className="btn-primary group shrink-0 text-xs"
              >
                <span>Get {activeArea.short} Quote</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="mt-6 space-y-4 rounded-xl border border-border bg-surface-muted p-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
                Capabilities &amp; Scope
              </h4>
              <p className="text-sm leading-relaxed text-muted">{activeArea.description}</p>
              <div className="space-y-2 pt-2">
                {activeArea.deliverables.map((item, index) => (
                  <div
                    key={item}
                    className="enter flex items-center gap-2 text-xs text-foreground"
                    style={delay(120 + index * 55)}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 text-xs text-muted">
                Production-grade architectures, strictly avoiding bloated dependencies.
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
