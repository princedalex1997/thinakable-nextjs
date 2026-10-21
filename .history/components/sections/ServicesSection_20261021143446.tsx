'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Globe,
  Smartphone,
  Sparkles,
  Layers,
  TrendingUp,
  Cloud,
  Printer,
  ArrowRight,
  ImageOff,
  ChevronDown,
  Check,
  X,
} from 'lucide-react';
import { CORE_SERVICES } from '@/data/siteData';
import { ServiceItem } from '@/types';
import Image from 'next/image';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuoteForService: (serviceTitle: string) => void;
}

const SERVICE_IMAGES: Record<string, string> = {
  // 'software-development': '/images/services/software.jpg',
  // ...
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onRequestQuoteForService,
}) => {
  const [filter, setFilter] = useState<
    'all' | 'core' | 'growth' | 'infrastructure' | 'specialized'
  >('all');

  // Track which card is expanded (only one at a time)
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredServices =
    filter === 'all'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((s) => s.category === filter);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-5 h-5 text-blue-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-indigo-400" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-emerald-400" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-amber-400" />;
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-sky-400" />;
      case 'Printer':
        return <Printer className="w-5 h-5 text-rose-400" />;
      default:
        return <Code2 className="w-5 h-5 text-blue-400" />;
    }
  };

  const getImage = (service: ServiceItem) =>
    (service as any).image ?? SERVICE_IMAGES[service.id] ?? null;

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services-section"
      className="py-24 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-xs font-semibold text-blue-600 dark:text-blue-400">
            <span>Our Core Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            What We Do
          </h2>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300">
            From building your first digital presence to developing complex
            business applications, Thinkable Innovations provides end-to-end
            technology and digital solutions.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All 8 Services' },
            { id: 'core', label: 'Software, Web & Mobile' },
            { id: 'growth', label: 'SEO & Marketing' },
            { id: 'infrastructure', label: 'Hosting & Cloud' },
            { id: 'specialized', label: 'Institutional Printing' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id as any);
                setExpandedId(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                filter === tab.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 shadow-xs'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid — items use `items-start` so expansion pushes siblings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {filteredServices.map((service, index) => {
            const imageUrl = getImage(service);
            const isExpanded = expandedId === service.id;

            return (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  layout: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
                  opacity: { duration: 0.4, delay: index * 0.05 },
                  y: { duration: 0.4, delay: index * 0.05 },
                }}
                className={`group relative rounded-2xl bg-white/80 dark:bg-slate-900/70 border transition-all duration-300 backdrop-blur-sm overflow-hidden flex flex-col ${
                  isExpanded
                    ? 'border-blue-400/60 dark:border-blue-500/40 shadow-xl shadow-blue-500/10 dark:shadow-blue-950/40'
                    : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700 shadow-sm hover:shadow-lg hover:shadow-blue-500/5 hover:-translate-y-0.5'
                } ${isExpanded ? 'lg:col-span-2 md:col-span-2' : ''}`}
              >
                {/* ───────── Image ───────── */}
                <button
                  onClick={() => toggleExpand(service.id)}
                  aria-expanded={isExpanded}
                  className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  {imageUrl ? (
                    <Image
                      src={imageUrl}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                      <ImageOff className="w-8 h-8 text-slate-400 dark:text-slate-600" />
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                  {/* Badge */}
                  {service.badge && !isExpanded && (
                    <div className="absolute top-3 right-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-600/90 text-white border border-white/20 backdrop-blur-sm">
                        {service.badge}
                      </span>
                    </div>
                  )}

                  {/* Expand indicator (top-left) */}
                  <div
                    className={`absolute top-3 left-3 w-7 h-7 rounded-full flex items-center justify-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-md transition-all duration-300 ${
                      isExpanded ? 'rotate-180 bg-blue-600 dark:bg-blue-600 border-blue-500' : ''
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-colors ${
                        isExpanded ? 'text-white' : 'text-slate-700 dark:text-slate-200'
                      }`}
                    />
                  </div>
                </button>

                {/* ───────── Content ───────── */}
                <div className="p-5 flex flex-col flex-1">
                  {/* Clickable header row (title + tagline) */}
                  <button
                    onClick={() => toggleExpand(service.id)}
                    aria-expanded={isExpanded}
                    className="text-left w-full focus:outline-none"
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <div
                        className={`w-9 h-9 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center shrink-0 transition-colors ${
                          isExpanded ? 'bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20' : ''
                        }`}
                      >
                        {getIcon(service.icon)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3
                          className={`text-base font-bold leading-tight transition-colors ${
                            isExpanded
                              ? 'text-blue-600 dark:text-blue-400'
                              : 'text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'
                          }`}
                        >
                          {service.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {service.tagline}
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Collapsed: 3 chip solutions */}
                  {!isExpanded && (
                    <div className="space-y-1.5 pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/80">
                      {service.solutions.slice(0, 3).map((sol, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-1.5 text-[11px] text-slate-700 dark:text-slate-300"
                        >
                          <span className="w-1 h-1 rounded-full bg-blue-500 shrink-0" />
                          <span className="truncate">{sol}</span>
                        </div>
                      ))}
                      {service.solutions.length > 3 && (
                        <div className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold pt-0.5">
                          +{service.solutions.length - 3} more — click to expand
                        </div>
                      )}
                    </div>
                  )}

                  {/* Expanded: full details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="expanded"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-3 mt-3 border-t border-slate-100 dark:border-slate-800/80">
                          {/* Full description */}
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                            {service.description}
                          </p>

                          {/* All solutions in 2-col grid on wider cards */}
                          <div className="mb-4">
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                              What's included
                            </div>
                            <div
                              className={`grid gap-x-4 gap-y-1.5 ${
                                isExpanded && window?.innerWidth >= 768
                                  ? 'grid-cols-2'
                                  : 'grid-cols-1'
                              }`}
                            >
                              {service.solutions.map((sol, i) => (
                                <div
                                  key={i}
                                  className="flex items-start gap-1.5 text-[11px] text-slate-700 dark:text-slate-300"
                                >
                                  <Check className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                                  <span className="leading-snug">{sol}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Full action row */}
                          <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                            {/* <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectService(service);
                              }}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-sm"
                            >
                              {service.ctaText}
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button> */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                onRequestQuoteForService(service.title);
                              }}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
                            >
                              Get Quote
                            </button>
                              <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpandedId(null);
                            }}
                            className="mt-2 w-full inline-flex items-center justify-center gap-1 text-[10px] font-medium text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
                          >
                            <X className="w-3 h-3" />
                            Collapse
                          </button>
                          </div>

                          {/* Collapse button */}
                        
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Collapsed footer: quick actions */}
                  {!isExpanded && (
                    <div className="mt-4 pt-3 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-slate-800/60">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleExpand(service.id);
                        }}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 group/btn"
                      >
                        <span>View Details</span>
                        <ChevronDown className="w-3.5 h-3.5 group-hover/btn:translate-y-0.5 transition-transform" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRequestQuoteForService(service.title);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 dark:hover:bg-blue-600 text-slate-700 dark:text-slate-300 hover:text-white dark:hover:text-white text-[11px] font-semibold transition-colors"
                      >
                        Quote
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50/50 to-blue-50 dark:from-blue-950/40 dark:via-slate-900 dark:to-indigo-950/40 border border-blue-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-sm">
          <div>
            <h4 className="text-lg font-bold text-slate-900 dark:text-white">
              Have a custom software or business automation requirement?
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              We begin by analyzing your exact business problem and deliver
              end-to-end technology from concept to deployment.
            </p>
          </div>
          <button
            onClick={() =>
              onRequestQuoteForService('Custom Software / Multi-Service')
            }
            className="shrink-0 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs sm:text-sm shadow-md transition-all hover:scale-105"
          >
            Discuss Your Project
          </button>
        </div>
      </div>
    </section>
  );
};