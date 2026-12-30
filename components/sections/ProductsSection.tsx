import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AppIcon } from '@/components/ui/AppIcon';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, Stagger } from '@/components/motion/Reveal';

interface ProductItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  status: 'In Development' | 'Planned / In Development' | 'Planned';
  icon: string;
  modules: string[];
  ctaText: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    tagline: 'Bespoke solutions built to your specification',
    description:
      'We build custom software applications designed to solve your unique business problems, from enterprise platforms to niche tools.',
    status: 'In Development',
    icon: 'Code2',
    modules: ['Requirements', 'Design', 'Development', 'Testing', 'Deployment'],
    ctaText: 'Get a Quote',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    tagline: 'Modern, responsive websites and web applications',
    description:
      'We craft beautiful, fast, and secure websites and web applications that engage users and drive business growth.',
    status: 'Planned / In Development',
    icon: 'Globe',
    modules: ['Design', 'Frontend', 'Backend', 'CMS', 'SEO'],
    ctaText: 'Explore',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    tagline: 'Cross-platform apps for iOS and Android',
    description:
      'We build native and hybrid mobile applications for customers, field teams, and education portals.',
    status: 'Planned',
    icon: 'Smartphone',
    modules: ['Design', 'Development', 'Testing', 'Deployment', 'App Store'],
    ctaText: 'Learn More',
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions & Intelligent Applications',
    tagline: 'AI assistants, automation and document processing',
    description:
      'We develop AI-powered solutions including chatbots, document processors, semantic search and workflow automation.',
    status: 'In Development',
    icon: 'Sparkles',
    modules: ['Model Development', 'Integration', 'Testing', 'Monitoring'],
    ctaText: 'Discover',
  },
];

const BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
];

export function ProductsSection({
  headingLevel = 'h2',
  title,
}: {
  headingLevel?: 'h1' | 'h2';
  title?: string;
}) {
  return (
    <section id="products-section" className="section border-b border-border">
      <div className="shell">
        <SectionHeader
          eyebrow="Software Products Built for Recurring Challenges"
          title={title ?? 'Products Built for Real Challenges'}
          description="Thinkable Innovations is building a portfolio of technology products designed to solve recurring business and institutional challenges."
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-12 md:mb-16"
        />

        <Reveal
          variant="fadeInUp"
          delay={80}
          className="card card-elevated mb-8 grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-6 md:mb-12 lg:max-w-3xl"
        >
          <div>
            <label htmlFor="products-budget" className="label-field">
              Estimated Budget
            </label>
            <select id="products-budget" className="input-field" defaultValue="₹50,000 – ₹1 Lakh">
              <option>₹50,000 – ₹1 Lakh</option>
              <option>₹1 Lakh – ₹5 Lakh</option>
              <option>₹5 Lakh – ₹10 Lakh</option>
              <option>₹10 Lakh+</option>
            </select>
          </div>

          <div>
            <label htmlFor="products-timeline" className="label-field">
              Expected Timeline
            </label>
            <select id="products-timeline" className="input-field" defaultValue="Within 1 Month">
              <option>Within 1 Month</option>
              <option>1–3 Months</option>
              <option>3–6 Months</option>
              <option>6+ Months</option>
            </select>
          </div>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12" step={80}>
          {PRODUCTS.map((product, index) => (
            <Reveal
              key={product.id}
              as="article"
              className={`card card-hover flex h-full flex-col justify-between p-6 sm:p-8 ${BENTO_SPANS[index] ?? 'lg:col-span-6'}`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-border bg-surface-muted">
                    <AppIcon name={product.icon} className="h-5 w-5 text-foreground" />
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      product.status === 'In Development'
                        ? 'bg-primary text-primary-foreground'
                        : 'border border-border bg-background text-foreground'
                    }`}
                  >
                    {product.status}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-foreground">{product.title}</h3>
                <p className="mt-1 text-sm text-muted">{product.tagline}</p>
                <p className="mt-4 border-t border-border pt-4 text-sm leading-relaxed text-muted">
                  {product.description}
                </p>

                <div
                  id={`product-modules-${product.id}`}
                  className="mt-6 scroll-mt-28 border-t border-border pt-4"
                >
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    Modules
                  </span>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {product.modules.map((module) => (
                      <span
                        key={module}
                        className="rounded-lg border border-border bg-background px-2.5 py-1 font-mono text-xs text-foreground transition-colors duration-200 hover:border-border-strong"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                <Link
                  href={`/quote?service=${product.id}`}
                  className="btn-primary group text-xs"
                >
                  <span>{product.ctaText}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href={`#product-modules-${product.id}`}
                  className="btn-secondary text-xs"
                >
                  View Details
                </Link>
              </div>
            </Reveal>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
