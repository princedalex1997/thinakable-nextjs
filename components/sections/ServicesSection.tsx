import React from 'react';
import { FAQS_LIST } from '@/data/siteData';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function ServicesSection({
  headingLevel = 'h2',
  title,
}: {
  headingLevel?: 'h1' | 'h2';
  title?: string;
}) {
  return (
    <section
      id="services-section"
      className="border-y border-border bg-surface-muted py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Clear Answers"
          title={title ?? 'Our Core Services'}
          description="From building your first digital presence to developing complex business applications, Thinkable Innovations provides end-to-end technology and digital solutions."
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-16"
        />

        <Accordion items={FAQS_LIST} />
      </div>
    </section>
  );
}
