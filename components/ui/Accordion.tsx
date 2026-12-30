'use client';

import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import type { FaqItem } from '@/types';

interface AccordionProps {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
  className?: string;
}

/**
 * Shared animated accordion used by the FAQ and services answer sections.
 * Panels are always in the DOM for accessibility/SEO and expand smoothly
 * using opacity + grid-row interpolation; collapsed panels are aria-hidden.
 */
export function Accordion({
  items,
  defaultOpenIndex = null,
  className = 'space-y-4',
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const idPrefix = useId().replace(/:/g, '');

  return (
    <div className={`stagger ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${idPrefix}-trigger-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;

        return (
          <Reveal
            key={item.question}
            variant="fadeInUp"
            className={`overflow-hidden rounded-card border shadow-soft transition-[border-color,box-shadow] duration-200 ${
              isOpen
                ? 'border-border-strong bg-surface shadow-lift'
                : 'border-border bg-surface hover:border-border-strong'
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left text-base font-semibold text-foreground transition-colors duration-200 hover:bg-surface-muted"
              >
                <span>{item.question}</span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-[background-color,color,border-color] duration-300 ${
                    isOpen
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-muted'
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`accordion-panel ${isOpen ? 'is-open' : ''}`}
            >
              <div className="accordion-panel-inner">
                <div className="accordion-content border-t border-border px-6 pb-6 pt-5 text-sm leading-relaxed text-muted">
                  {item.answer}
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
