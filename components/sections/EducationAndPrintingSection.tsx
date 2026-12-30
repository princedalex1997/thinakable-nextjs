import React from 'react';
import { IndustryItem } from '@/types';
import { AppIcon } from '@/components/ui/AppIcon';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, Stagger } from '@/components/motion/Reveal';

const EDUCATION_SERVICES: IndustryItem[] = [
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
    id: 'printing',
    name: 'Institutional Printing',
    tagline: 'Secure and sustainable printing solutions',
    description:
      'We provide secure, sustainable institutional printing solutions including student ID cards, report cards and branded materials for schools and universities.',
    icon: 'Printer',
    solutions: ['Student ID Cards', 'Report Cards', 'Branded Materials'],
  },
];

export function EducationAndPrintingSection({
  headingLevel = 'h2',
  title,
}: {
  headingLevel?: 'h1' | 'h2';
  title?: string;
}) {
  return (
    <section id="education-printing-section" className="py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Educational Technology & Printing"
          title={title ?? 'Education and Institutional Printing'}
          description="We engineer systems tailored to educational campuses and institutional printing requirements."
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-16"
        />

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" step={80}>
          {EDUCATION_SERVICES.map((industry) => (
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
