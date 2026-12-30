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
  align = 'center',
  className = '',
  priority = false,
}: SectionHeaderProps) {
  const Heading = headingLevel;
  const alignment =
    align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';
  const wrapperClass = `flex max-w-3xl flex-col gap-4 ${alignment} ${className}`.trim();

  const content = (
    <>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </Heading>
      {description && (
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </>
  );

  if (priority) {
    return <div className={`enter ${wrapperClass}`}>{content}</div>;
  }

  return (
    <Reveal variant="fadeInUp" className={wrapperClass}>
      {content}
    </Reveal>
  );
}
