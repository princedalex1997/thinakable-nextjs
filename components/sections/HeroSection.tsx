'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bus,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

type PreviewTab = 'education' | 'ai' | 'transport';

const TABS: { id: PreviewTab; label: string; icon: typeof GraduationCap }[] = [
  { id: 'education', label: 'Education ERP', icon: GraduationCap },
  { id: 'ai', label: 'AI Agent', icon: Cpu },
  { id: 'transport', label: 'Bus Tracking', icon: Bus },
];

const delay = (ms: number): React.CSSProperties =>
  ({ '--enter-delay': `${ms}ms` }) as React.CSSProperties;

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<PreviewTab>('education');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const currentIndex = TABS.findIndex((tab) => tab.id === activeTab);
    const nextIndex =
      event.key === 'ArrowRight'
        ? (currentIndex + 1) % TABS.length
        : (currentIndex - 1 + TABS.length) % TABS.length;
    const nextTab = TABS[nextIndex];
    setActiveTab(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section
      id="hero-section"
      className="relative overflow-hidden border-b border-border py-12 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-7 text-left lg:col-span-7">
            <span className="eyebrow enter-fade" style={delay(0)}>
              <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden="true" />
              Bangalore · SNS Arcade, HAL Road
              <span className="text-muted/60" aria-hidden="true">|</span>
              Software · AI · ERP · Digital Solutions
            </span>

            <h1
              className="enter text-balance text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
              style={delay(80)}
            >
              We Turn Ideas Into{' '}
              <span className="underline decoration-border-strong decoration-4 underline-offset-8">
                Digital Solutions.
              </span>
            </h1>

            <p
              className="enter max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
              style={delay(170)}
            >
              Thinkable Innovations helps businesses and educational institutions transform ideas,
              processes and challenges into practical digital solutions. From custom software and
              web applications to mobile apps, AI solutions, ERP platforms, hosting, SEO and
              digital marketing — we build technology around your requirements.
            </p>

            <div className="enter flex flex-wrap items-center gap-4 pt-2" style={delay(260)}>
              <Link
                href="/quote?service=Custom%20Software"
                id="hero-start-project-btn"
                className="btn-primary group px-6 py-3.5 text-sm"
              >
                <span>Start Your Project</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#services-section"
                id="hero-explore-services-btn"
                className="btn-secondary px-6 py-3.5 text-sm"
              >
                Explore Our Services
              </a>
            </div>

            <div className="enter border-t border-border pt-5" style={delay(350)}>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">
                Core Domains
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-foreground">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 transition-colors duration-200 hover:border-border-strong">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Software Development
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 transition-colors duration-200 hover:border-border-strong">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  AI Solutions
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 transition-colors duration-200 hover:border-border-strong">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  ERP Systems
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 transition-colors duration-200 hover:border-border-strong">
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Digital Growth
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div
              className="enter-scale card p-5 shadow-lift"
              style={{ ...delay(300), '--enter-duration': '700ms' } as React.CSSProperties}
            >
              <div className="flex items-center justify-between border-b border-border pb-3.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground/70" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground/40" aria-hidden="true" />
                  <span className="h-2.5 w-2.5 rounded-full bg-foreground/20" aria-hidden="true" />
                  <span className="ml-2 font-mono text-[11px] text-muted">
                    thinkable.platform.preview
                  </span>
                </div>
                <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                  Illustrative preview
                </span>
              </div>

              <div
                className="flex flex-wrap items-center gap-1.5 pb-4 pt-3"
                role="tablist"
                aria-label="Product preview tabs"
                onKeyDown={handleTabKeyDown}
              >
                {TABS.map((tab, index) => {
                  const Icon = tab.icon;
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`hero-tab-${tab.id}`}
                      aria-selected={selected}
                      aria-controls={`hero-panel-${tab.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-[background-color,color,border-color,transform] duration-200 active:scale-[0.98] ${
                        selected
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-border bg-background text-muted hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {activeTab === 'education' && (
                <div
                  key="education"
                  id="hero-panel-education"
                  role="tabpanel"
                  aria-labelledby="hero-tab-education"
                  className="tab-panel-enter space-y-3"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-border bg-surface-muted p-3">
                      <p className="text-xs font-medium text-muted">Student Attendance</p>
                      <p className="mt-0.5 font-display text-xl font-bold text-foreground">97.4%</p>
                      <p className="mt-1 text-[11px] font-medium text-muted">
                        Sample: automated biometric sync
                      </p>
                    </div>
                    <div className="rounded-xl border border-border bg-surface-muted p-3">
                      <p className="text-xs font-medium text-muted">Fees Collected</p>
                      <p className="mt-0.5 font-display text-xl font-bold text-foreground">₹14.8 L</p>
                      <p className="mt-1 text-[11px] font-medium text-muted">
                        Sample: instant receipts issued
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 rounded-xl border border-border bg-surface-muted/60 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground">Active Campus Modules</span>
                      <span className="font-mono text-[11px] font-semibold text-muted">
                        15/15 Enabled
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-[11px] font-medium text-foreground">
                      <div className="rounded border border-border bg-background p-1.5 text-center">
                        Admissions
                      </div>
                      <div className="rounded border border-border bg-background p-1.5 text-center">
                        Exams &amp; TC
                      </div>
                      <div className="rounded border border-border bg-background p-1.5 text-center">
                        Parent App
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border bg-background p-2.5 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-foreground" aria-hidden="true" />
                      <span className="text-[11px] text-muted">
                        Printed ID Cards &amp; Reports Synced
                      </span>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-foreground">
                      Production Ready
                    </span>
                  </div>
                </div>
              )}

              {activeTab === 'ai' && (
                <div
                  key="ai"
                  id="hero-panel-ai"
                  role="tabpanel"
                  aria-labelledby="hero-tab-ai"
                  className="tab-panel-enter space-y-3"
                >
                  <div className="rounded-xl border border-border bg-surface-muted p-3 font-mono text-[11px]">
                    <div className="text-muted">{'// Practical Business Automation'}</div>
                    <div className="mt-1 text-foreground">
                      Prompt: &quot;Process 84 monthly supplier invoices&quot;
                    </div>
                    <div className="mt-2 space-y-1 rounded border border-border bg-background p-2 text-[11px]">
                      <div className="text-foreground">
                        ✓ 84/84 Invoices OCR Extracted (99.4% sample accuracy)
                      </div>
                      <div className="text-muted">✓ Tax &amp; GSTIN verified against portal</div>
                      <div className="text-foreground">
                        ✓ Ledger entries queued for approval
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2 rounded-xl border border-border bg-surface-muted p-3 text-xs">
                    <div className="flex justify-between font-semibold text-foreground">
                      <span>Manual Clerk Time Saved</span>
                      <span>~18 hrs / week</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-background">
                      <div className="h-full w-[82%] rounded-full bg-foreground" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'transport' && (
                <div
                  key="transport"
                  id="hero-panel-transport"
                  role="tabpanel"
                  aria-labelledby="hero-tab-transport"
                  className="tab-panel-enter space-y-3"
                >
                  <div className="space-y-2 rounded-xl border border-border bg-surface-muted p-3">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 font-semibold text-foreground">
                        <Bus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Route #12: HAL Road to Whitefield</span>
                      </div>
                      <span className="font-mono text-[11px] text-muted">Live GPS (1.2s sample)</span>
                    </div>
                    <div className="space-y-1 rounded border border-border bg-background p-2.5 text-[11px]">
                      <div className="flex justify-between gap-3 text-muted">
                        <span>Current Location:</span>
                        <span className="font-medium text-foreground">Near Marathahalli Bridge</span>
                      </div>
                      <div className="flex justify-between gap-3 text-muted">
                        <span>Speed &amp; Status:</span>
                        <span className="font-medium text-foreground">32 km/h · Normal Route</span>
                      </div>
                      <div className="flex justify-between gap-3 text-muted">
                        <span>ETA Next Stop:</span>
                        <span className="font-semibold text-foreground">
                          4 mins (Parents notified)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border bg-background p-2.5 text-xs">
                    <span className="text-[11px] text-muted">RFID Student Tap-in Boarding</span>
                    <span className="text-[11px] font-medium text-foreground">38/38 Verified</span>
                  </div>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-[11px] text-muted">
                <span>Thinkable Innovations Platform Architecture</span>
                <span className="font-medium text-foreground">Proprietor-Led · Bangalore</span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Interface illustrations and figures shown above are sample mock-ups for
                demonstration and are not live operational data.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
