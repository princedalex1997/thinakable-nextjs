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
  className = 'space-y-3',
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
            className={`overflow-hidden rounded-2xl border ${
              isOpen ? 'border-border-strong bg-surface' : 'border-border bg-surface'
            }`}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold text-foreground transition-colors duration-200 hover:bg-surface-muted sm:p-6"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-[transform,color] duration-300 ${
                    isOpen ? 'rotate-180 text-foreground' : 'text-muted'
                  }`}
                  aria-hidden="true"
                />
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
                <div className="accordion-content border-t border-border px-5 pb-6 pt-4 text-sm leading-relaxed text-muted sm:px-6">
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
