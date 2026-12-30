import React from 'react';
import { FAQS_LIST } from '@/data/siteData';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeader } from '@/components/ui/SectionHeader';

export function FaqSection() {
  return (
    <section
      id="faq-section"
      className="section section-muted border-y border-border"
    >
      <div className="shell">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="Clear Answers"
            title="Frequently Asked Questions"
            description="Have questions about our engagement models, technical capabilities, or deliverables? Here is everything you need to know."
            className="mb-12 md:mb-16"
          />

          <Accordion items={FAQS_LIST} defaultOpenIndex={0} />
        </div>
      </div>
    </section>
  );
}
