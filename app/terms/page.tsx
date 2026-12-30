import type { CSSProperties } from 'react';
import { buildPageMetadata } from '@/lib/site';
import { COMPANY_INFO } from '@/data/siteData';
import { Reveal, Stagger } from '@/components/motion/Reveal';

export const metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Terms and conditions for using the Thinkable Innovations website and information about services and products in development.',
  path: '/terms',
});

const delay = (ms: number): CSSProperties => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
      <div className="mb-12 border-b border-border pb-8">
        <span className="eyebrow enter-fade">Legal</span>
        <h1 className="section-title enter mt-6 text-foreground" style={delay(70)}>
          Terms &amp; Conditions
        </h1>
      </div>

      <Stagger className="space-y-8 text-sm leading-relaxed text-muted sm:text-base" step={50}>
        <Reveal variant="fadeInUp">
          <p>
            The content on this website is provided for general information about Thinkable
            Innovations and its services.
          </p>
        </Reveal>
        <Reveal variant="fadeInUp">
          <p>
            Project scope, pricing, timelines, deliverables, payment terms, intellectual property,
            support and other commercial conditions will be defined separately in the applicable
            proposal, quotation, work order or agreement.
          </p>
        </Reveal>
        <Reveal variant="fadeInUp">
          <p>
            Information about products marked as &quot;Planned&quot;, &quot;Coming Soon&quot; or
            &quot;In Development&quot; represents future or ongoing product initiatives and should
            not be interpreted as a currently available commercial product unless explicitly stated.
          </p>
        </Reveal>
        <Reveal variant="fadeInUp">
          <p>
            Thinkable Innovations reserves the right to update website content, services and product
            information from time to time.
          </p>
        </Reveal>
        <Reveal as="section" variant="fadeInUp" className="card space-y-3 p-6">
          <p className="text-xs text-muted">
            For project-specific terms or contract inquiries:
          </p>
          <p className="text-sm font-semibold text-foreground">
            Thinkable Innovations — SNS Arcade, HAL Road, Bangalore
          </p>
          <p className="text-sm font-semibold text-foreground">{COMPANY_INFO.phone}</p>
        </Reveal>
      </Stagger>
    </article>
  );
}
