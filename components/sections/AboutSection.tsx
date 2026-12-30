import React from 'react';
import Link from 'next/link';
import { Compass, Target } from 'lucide-react';
import { COMPANY_INFO } from '@/data/siteData';
import { Reveal, Stagger } from '@/components/motion/Reveal';

const APPROACH_PILLARS = [
  { step: 'Understand', desc: 'Understand the business before recommending technology.' },
  { step: 'Simplify', desc: 'Convert complex processes into simple digital workflows.' },
  { step: 'Build', desc: 'Develop scalable and maintainable solutions.' },
  { step: 'Support', desc: 'Remain available beyond the initial implementation.' },
  { step: 'Improve', desc: 'Continuously enhance solutions based on changing business requirements.' },
];

const FOCUS_TAGS = ['Software Products', 'ERP Solutions', 'Project Management', 'Digital Initiatives'];

const CLIENT_TYPES = [
  'Startups',
  'Small and Medium Businesses',
  'Educational Institutions',
  'Service Organisations',
  'Entrepreneurs',
  'Organisations Requiring Custom Technology',
];

export function AboutSection() {
  return (
    <section id="about-page-view" className="section">
      <div className="shell">
        <div className="enter mb-12 grid gap-6 border-b border-border pb-8 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <span className="eyebrow">Bangalore Proprietorship Firm</span>
            <h1 className="section-title text-balance text-foreground">
              About Thinkable Innovations
            </h1>
          </div>
          <p className="text-lead font-medium text-muted lg:col-span-5 lg:justify-self-end lg:pb-1">
            Think. Build. Innovate.
          </p>
        </div>

        <Reveal className="card card-elevated mb-12 space-y-6 p-8 sm:p-12 md:mb-16">
          <p className="max-w-4xl text-lg leading-relaxed text-foreground sm:text-xl">
            Thinkable Innovations is a Bangalore-based proprietorship firm focused on software
            development, technology solutions and digital services. We help businesses and
            educational institutions adopt technology that makes their operations simpler, more
            efficient and more scalable.
          </p>

          <div className="grid grid-cols-1 gap-8 border-t border-border pt-8 text-sm leading-relaxed text-muted md:grid-cols-2">
            <p>
              Our services cover the complete digital lifecycle — from understanding an idea and
              designing the solution to development, deployment, hosting, optimisation and ongoing
              support. We develop custom websites, web applications, mobile applications, business
              software, AI-powered applications and ERP platforms. We also provide hosting, SEO and
              digital marketing services to help businesses establish and grow their digital
              presence.
            </p>

            <p>
              Education technology is one of our important focus areas. We are working towards
              developing our own education ERP platform while also providing technology and
              institutional printing solutions to educational organisations. Our long-term
              objective is to build practical technology products that solve real-world problems and
              create measurable value for businesses and institutions.
            </p>
          </div>
        </Reveal>

        <Stagger className="mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-2 lg:gap-8">
          <Reveal variant="fadeInLeft" className="card card-hover space-y-4 p-8">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-muted">
              <Compass className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
            <p className="text-sm leading-relaxed text-muted">
              To build practical, accessible and innovative technology solutions that help
              businesses and institutions work smarter, grow faster and operate more efficiently.
            </p>
          </Reveal>

          <Reveal variant="fadeInRight" className="card card-hover space-y-4 p-8">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-surface-muted">
              <Target className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
            <p className="text-sm leading-relaxed text-muted">
              To combine technology, business understanding and innovation to create reliable
              digital solutions that solve real customer problems.
            </p>
          </Reveal>
        </Stagger>

        <Reveal className="card card-elevated mb-12 p-8 sm:p-12 md:mb-16">
          <div className="mb-10 max-w-2xl">
            <h2 className="mb-2 text-2xl font-bold text-foreground sm:text-3xl">Our Approach</h2>
            <p className="text-sm text-muted">How we approach every technology engagement:</p>
          </div>

          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5" step={80}>
            {APPROACH_PILLARS.map((approach, index) => (
              <Reveal
                key={approach.step}
                variant="fadeInUp"
                className="space-y-3 rounded-2xl border border-border bg-background p-6 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-border-strong hover:shadow-lift"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  Pillar 0{index + 1}
                </span>
                <h3 className="text-base font-bold text-foreground">{approach.step}</h3>
                <p className="text-sm leading-relaxed text-muted">{approach.desc}</p>
              </Reveal>
            ))}
          </Stagger>
        </Reveal>

        <Reveal className="card card-elevated mb-12 p-8 sm:p-12 md:mb-16">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="flex flex-col items-center space-y-4 text-center sm:items-start sm:text-left lg:col-span-4">
              <span className="flex h-24 w-24 items-center justify-center rounded-3xl bg-primary font-display text-3xl font-bold text-primary-foreground shadow-lift">
                PK
              </span>
              <div>
                <h3 className="text-2xl font-bold text-foreground">{COMPANY_INFO.proprietor}</h3>
                <p className="mt-1 text-xs font-semibold text-foreground">
                  Proprietor — Thinkable Innovations
                </p>
                <p className="mt-1 text-xs text-muted">Bangalore, Karnataka, India</p>
              </div>
            </div>

            <div className="space-y-4 border-t border-border pt-8 lg:col-span-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-muted">
                Leadership &amp; Philosophy
              </h4>
              <p className="text-sm leading-relaxed text-muted">{COMPANY_INFO.founderBio}</p>
              <div className="flex flex-wrap gap-2 pt-2 text-xs font-medium text-foreground">
                {FOCUS_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-border bg-surface-muted px-3 py-1.5 transition-colors duration-200 hover:border-border-strong"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal className="card card-elevated space-y-8 p-8 text-center sm:p-12">
          <div className="mx-auto max-w-2xl space-y-3">
            <h3 className="section-title text-foreground">
              A Technology Partner for Businesses &amp; Institutions
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              Projects can range from small websites and digital services to complex software
              platforms and long-term product development.
            </p>
          </div>

          <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2">
            {CLIENT_TYPES.map((client) => (
              <span
                key={client}
                className="rounded-xl border border-border bg-surface-muted px-4 py-2 text-xs font-semibold text-foreground transition-colors duration-200 hover:border-border-strong"
              >
                ✓ {client}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link href="/contact" className="btn-primary text-sm">
              Discuss Your Project
            </Link>
            <Link href="/services" className="btn-secondary text-sm">
              Explore Services
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
