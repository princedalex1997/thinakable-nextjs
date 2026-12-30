import React from 'react';
import { IndustryItem } from '@/types';
import { AppIcon } from '@/components/ui/AppIcon';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, Stagger } from '@/components/motion/Reveal';

const INDUSTRIES: IndustryItem[] = [
  {
    id: 'education',
    name: 'Education',
    tagline: 'Solutions for schools, colleges and universities',
    description:
      'We build ERP platforms, admissions management systems, and learning management tools tailored to educational institutions.',
    icon: 'GraduationCap',
    solutions: ['ERP Platforms', 'Admissions Management', 'Learning Management'],
  },
  {
    id: 'startups',
    name: 'Startups',
    tagline: 'Minimum viable products and rapid growth systems',
    description:
      'We help startups build their initial product, validate market fit, and scale technology operations.',
    icon: 'Smartphone',
    solutions: ['MVP Development', 'Market Validation', 'Scalable Infrastructure'],
  },
  {
    id: 'sme',
    name: 'SMEs',
    tagline: 'Digital transformation for growing businesses',
    description:
      'We help SMEs modernize operations with custom software, automation, and cloud solutions.',
    icon: 'Layers',
    solutions: ['Custom Software', 'Process Automation', 'Cloud Migration'],
  },
  {
    id: 'logistics',
    name: 'Logistics & Transportation',
    tagline: 'Fleet tracking and route optimization systems',
    description:
      'We engineer GPS tracking, driver management, and logistics optimization systems for transport businesses.',
    icon: 'Truck',
    solutions: ['Fleet GPS Tracking', 'Route Optimization', 'Driver Management'],
  },
  {
    id: 'retail',
    name: 'Retail',
    tagline: 'Point-of-sale and inventory management systems',
    description:
      'We build retail management systems, inventory tracking, and customer engagement platforms.',
    icon: 'ShoppingBag',
    solutions: ['POS Systems', 'Inventory Management', 'Customer Loyalty'],
  },
  {
    id: 'financial',
    name: 'Financial Services',
    tagline: 'Compliance and workflow automation',
    description:
      'We build secure fintech platforms, compliance systems, and workflow automation for financial institutions.',
    icon: 'Shield',
    solutions: ['Secure Platforms', 'Compliance Automation', 'Workflow Tools'],
  },
];

export function IndustriesSection({
  headingLevel = 'h2',
  title,
}: {
  headingLevel?: 'h1' | 'h2';
  title?: string;
}) {
  return (
    <section
      id="industries-section"
      className="border-b border-border bg-surface-muted py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Industries We Serve"
          title={title ?? 'Solutions for Different Industries'}
          description="Whether running an educational campus, a logistics fleet, or a growing service firm, we engineer systems tailored to your operational realities."
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-16"
        />

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" step={80}>
          {INDUSTRIES.map((industry) => (
            <Reveal
              key={industry.id}
              as="article"
              className="card card-hover flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface-muted">
                    <AppIcon name={industry.icon} className="h-6 w-6 text-foreground" />
                  </span>
                  <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-foreground">
                    {industry.name}
                  </span>
                </div>

                <h3 className="mb-1 text-lg font-bold text-foreground">{industry.name}</h3>
                <p className="mb-3 text-xs font-semibold text-muted">{industry.tagline}</p>
                <p className="text-sm leading-relaxed text-muted">{industry.description}</p>

                <div className="mb-5 mt-4 space-y-1.5 border-t border-border pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Solutions:</p>
                  {industry.solutions.map((solution) => (
                    <div
                      key={solution}
                      className="flex items-center gap-2 text-xs text-foreground"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="truncate">{solution}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-3">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground underline underline-offset-4">
                  View Details
                </span>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
