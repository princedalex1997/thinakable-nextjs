import React from 'react';
import { FAQS_LIST } from '@/data/siteData';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function FaqSection() {
  return (
    <section
      id="faq-section"
      className="border-y border-border bg-surface-muted py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Clear Answers"
          title="Frequently Asked Questions"
          description="Have questions about our engagement models, technical capabilities, or deliverables? Here is everything you need to know."
          className="mb-16"
        />

        <Accordion items={FAQS_LIST} defaultOpenIndex={0} />
      </div>
    </section>
  );
}
