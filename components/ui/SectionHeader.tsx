import React from 'react';
import { Reveal } from '@/components/motion/Reveal';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  headingLevel?: 'h1' | 'h2';
  align?: 'center' | 'left';
  className?: string;
  /** Use a CSS page-load entrance (no JS/observer) for the first heading on a page. */
  priority?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  headingLevel = 'h2',
  align = 'left',
  className = '',
  priority = false,
}: SectionHeaderProps) {
  const Heading = headingLevel;

  const content =
    align === 'center' ? (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <Heading className="section-title text-balance text-foreground">{title}</Heading>
        {description && (
          <p className="max-w-2xl text-pretty text-lead text-muted">{description}</p>
        )}
      </div>
    ) : (
      <div className="grid gap-6 border-b border-border pb-8 lg:grid-cols-12 lg:items-end lg:gap-8">
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <Heading className="section-title max-w-3xl text-balance text-foreground">
            {title}
          </Heading>
        </div>
        {description && (
          <p className="max-w-xl text-pretty text-lead text-muted lg:col-span-5 lg:justify-self-end lg:pb-1">
            {description}
          </p>
        )}
      </div>
    );

  const wrapperClass = className;

  if (priority) {
    return <div className={`enter ${wrapperClass}`.trim()}>{content}</div>;
  }

  return (
    <Reveal variant="fadeInUp" className={wrapperClass}>
      {content}
    </Reveal>
  );
}
