'use client';

import React, { useState } from 'react';
import { AppIcon } from '@/components/ui/AppIcon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, Stagger } from '@/components/motion/Reveal';
import { CountUp } from '@/components/motion/CountUp';

interface PortfolioStatsItem {
  label: string;
  value: string;
}

interface PortfolioItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  requirement: string;
  challenge: string;
  solution: string;
  keyFeatures: string[];
  technologies: string[];
  outcome: string;
  stats?: PortfolioStatsItem[];
  icon: string;
}

const INDUSTRIES = [
  'All',
  'Education',
  'Startups',
  'SMEs',
  'Logistics',
  'Retail',
  'Financial',
];

const PROJECTS: PortfolioItem[] = [
  {
    id: 'education-erp',
    title: 'Education ERP Platform',
    client: 'Integrated Educational Academy',
    industry: 'Education',
    requirement: 'Manage admissions, attendance and fee collection digitally',
    challenge: 'Manual processes were error-prone and time-consuming for staff',
    solution: 'Built a comprehensive ERP with admissions module, attendance tracking, and fee management',
    keyFeatures: ['Automated fee calculations', 'Real-time attendance', 'Parent portal'],
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    outcome: '60% reduction in administrative overhead',
    stats: [
      { label: 'Students', value: '2,400+' },
      { label: 'Courses', value: '45+' },
    ],
    icon: 'GraduationCap',
  },
  {
    id: 'fleet-tracking',
    title: 'GPS Fleet Tracking System',
    client: 'Metro Logistics & School Fleet Consortium',
    industry: 'Logistics',
    requirement: 'Real-time vehicle tracking and route optimization',
    challenge: 'Drivers were taking inefficient routes and fuel costs were rising',
    solution: 'Developed a GPS tracking platform with route optimization and driver management',
    keyFeatures: ['Live GPS tracking', 'Route optimization', 'Fuel monitoring'],
    technologies: ['React Native', 'Go', 'MongoDB'],
    outcome: '25% fuel cost reduction',
    stats: [
      { label: 'Vehicles', value: '85+' },
      { label: 'Drivers', value: '120+' },
    ],
    icon: 'Bus',
  },
  {
    id: 'ai-doc-processing',
    title: 'AI Document Processing',
    client: 'Industrial Components Manufacturer',
    industry: 'Financial',
    requirement: 'Automated processing of invoices and contracts',
    challenge: 'Staff spent excessive time manually reviewing documents',
    solution: 'Implemented AI-powered OCR and document classification',
    keyFeatures: ['Smart OCR', 'Automated classification', 'Workflow integration'],
    technologies: ['TensorFlow', 'FastAPI', 'Python'],
    outcome: '70% faster document processing',
    stats: [
      { label: 'Documents/hour', value: '50+' },
      { label: 'Accuracy', value: '98%' },
    ],
    icon: 'Bot',
  },
  {
    id: 'custom-business',
    title: 'Custom Business ERP',
    client: 'Commercial Services & Financial Firm',
    industry: 'Financial',
    requirement: 'Integrated management of inventory, HR and finance',
    challenge: 'Disconnected systems created data silos and reporting delays',
    solution: 'Built a modular ERP integrating inventory, HR and finance functions',
    keyFeatures: ['Modular architecture', 'Real-time reporting', 'Role-based access'],
    technologies: ['Next.js', 'Python', 'PostgreSQL'],
    outcome: '35% faster reporting cycles',
    stats: [
      { label: 'Departments', value: '5+' },
      { label: 'Users', value: '120+' },
    ],
    icon: 'Briefcase',
  },
];

export function PortfolioSection({
  headingLevel = 'h2',
  title,
}: {
  headingLevel?: 'h1' | 'h2';
  title?: string;
}) {
  const [activeIndustry, setActiveIndustry] = useState('All');
  const visibleProjects =
    activeIndustry === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.industry === activeIndustry);

  return (
    <section id="portfolio-section" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title={title ?? 'Portfolio & Case Studies'}
          description="Every project starts with a problem. We work with businesses and organisations to understand their requirements and convert them into practical digital solutions."
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-10"
        />

        <Reveal
          variant="fadeInUp"
          delay={80}
          className="mb-12 flex flex-wrap items-center justify-center gap-2"
        >
          <div
            role="group"
            aria-label="Filter portfolio by industry"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {INDUSTRIES.map((industry) => {
              const active = activeIndustry === industry;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setActiveIndustry(industry)}
                  aria-pressed={active}
                  className={`rounded-xl border px-4 py-2 text-xs font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.97] ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-surface text-muted hover:border-border-strong hover:text-foreground'
                  }`}
                >
                  {industry}
                </button>
              );
            })}
          </div>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-8 lg:grid-cols-2" step={90}>
          {visibleProjects.map((project) => (
            <Reveal
              key={project.id}
              as="article"
              className="card card-hover flex h-full flex-col justify-between p-6 sm:p-8"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold text-foreground">
                    {project.client}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background">
                    <AppIcon name={project.icon} className="h-4 w-4 text-foreground" />
                  </span>
                </div>

                <h3 className="mb-1 text-xl font-bold text-foreground">{project.title}</h3>
                <p className="text-sm text-muted">{project.industry}</p>

                <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Challenge
                    </dt>
                    <dd className="text-muted">{project.challenge}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Requirement
                    </dt>
                    <dd className="text-muted">{project.requirement}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Solution
                    </dt>
                    <dd className="text-foreground">{project.solution}</dd>
                  </div>
                </dl>

                {project.stats && (
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {project.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl border border-border bg-surface-muted p-3"
                      >
                        <p className="font-display text-xl font-bold text-foreground">
                          <CountUp value={stat.value} />
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-muted">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <p className="mt-4 text-sm font-semibold text-foreground">{project.outcome}</p>
              </div>

              <div className="mt-5 space-y-3 border-t border-border pt-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Key Features
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {project.keyFeatures.map((feature) => (
                      <span
                        key={feature}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-xs text-foreground"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Technologies
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
