'use client';

import React, { useCallback, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { INSIGHTS_POSTS } from '@/data/siteData';
import type { InsightItem } from '@/types';
import { Modal } from '@/components/ui/Modal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal, Stagger } from '@/components/motion/Reveal';

export function InsightsSection({
  headingLevel = 'h2',
  title,
  description,
}: {
  headingLevel?: 'h1' | 'h2';
  title?: string;
  description?: string;
}) {
  const [selectedArticle, setSelectedArticle] = useState<InsightItem | null>(null);
  const closeModal = useCallback(() => setSelectedArticle(null), []);

  return (
    <section id="insights-section" className="border-b border-border py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Knowledge & Research"
          title={title ?? 'Insights & Ideas'}
          description={
            description ??
            'Practical insights on software development, AI, ERP, education technology, SEO, digital marketing and business automation.'
          }
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-16"
        />

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3" step={90}>
          {INSIGHTS_POSTS.map((post) => (
            <Reveal
              key={post.id}
              as="article"
              className="card card-hover flex h-full flex-col justify-between p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted">
                  <span className="rounded-full border border-border bg-surface-muted px-2.5 py-0.5 font-semibold text-foreground">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="mb-3 line-clamp-2 text-base font-bold text-foreground">
                  {post.title}
                </h3>

                <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted">
                  {post.summary}
                </p>

                <div className="mb-5 space-y-1.5 border-t border-border pt-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Key Highlights:
                  </p>
                  {post.keyTakeaways.slice(0, 2).map((takeaway) => (
                    <div
                      key={takeaway}
                      className="flex items-start gap-1.5 text-xs text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
                      <span className="line-clamp-1">{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-3">
                <span className="text-xs text-muted">{post.date}</span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(post)}
                  className="link-underline inline-flex items-center gap-1 text-xs font-semibold text-foreground"
                >
                  <span>View Summary</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          ))}
        </Stagger>

        <Modal
          isOpen={selectedArticle !== null}
          onClose={closeModal}
          labelledBy="article-modal-title"
        >
          {selectedArticle && (
            <div key={selectedArticle.id} className="tab-panel-enter space-y-4">
              <div className="flex flex-wrap items-center gap-2 pr-10 text-xs text-muted">
                <span className="rounded-full border border-border bg-surface-muted px-2.5 py-1 font-semibold text-foreground">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedArticle.date}</span>
              </div>

              <h2 id="article-modal-title" className="text-2xl font-bold text-foreground">
                {selectedArticle.title}
              </h2>

              <div className="rounded-xl border border-border bg-surface-muted p-4 text-sm leading-relaxed text-foreground">
                {selectedArticle.summary}
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted">
                  Strategic Takeaways for Decision-Makers
                </h3>
                <div className="space-y-2.5">
                  {selectedArticle.keyTakeaways.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-border bg-background p-3 text-sm text-foreground"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                <div>
                  <p className="text-xs text-muted">Written by Engineering Team</p>
                  <p className="text-xs font-semibold text-foreground">
                    Thinkable Innovations · Bangalore
                  </p>
                </div>

                {/* <div>
                  <p className="text-xs text-muted">Read Full Article</p>
                  <a href="#" className="btn-primary text-xs">
                    View Article
                  </a>
                </div> */}
              </div>
            </div>
          )}
        </Modal>
      </div>
    </section>
  );
}
