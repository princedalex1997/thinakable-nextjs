'use client';

import React, { useState, useRef, MouseEvent } from 'react';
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
  ArrowUpRight,
  ImageOff,
  Zap,
} from 'lucide-react';
import { CORE_SERVICES } from '@/data/siteData';
import { ServiceItem } from '@/types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuoteForService: (serviceTitle: string) => void;
}

// Optional: map service ids to images if not stored on the ServiceItem itself.
const SERVICE_IMAGES: Record<string, string> = {
  // 'software-development': '/images/services/software.jpg',
};

// Per-service accent gradients (index-based fallback if not on the item)
const ACCENTS = [
  { from: 'from-blue-500', to: 'to-cyan-400', glow: 'shadow-blue-500/40', ring: 'ring-blue-400/30', text: 'text-blue-400' },
  { from: 'from-indigo-500', to: 'to-purple-500', glow: 'shadow-indigo-500/40', ring: 'ring-indigo-400/30', text: 'text-indigo-400' },
  { from: 'from-emerald-500', to: 'to-teal-400', glow: 'shadow-emerald-500/40', ring: 'ring-emerald-400/30', text: 'text-emerald-400' },
  { from: 'from-amber-500', to: 'to-orange-400', glow: 'shadow-amber-500/40', ring: 'ring-amber-400/30', text: 'text-amber-400' },
  { from: 'from-rose-500', to: 'to-pink-500', glow: 'shadow-rose-500/40', ring: 'ring-rose-400/30', text: 'text-rose-400' },
  { from: 'from-sky-500', to: 'to-blue-400', glow: 'shadow-sky-500/40', ring: 'ring-sky-400/30', text: 'text-sky-400' },
  { from: 'from-violet-500', to: 'to-fuchsia-500', glow: 'shadow-violet-500/40', ring: 'ring-violet-400/30', text: 'text-violet-400' },
  { from: 'from-teal-500', to: 'to-cyan-400', glow: 'shadow-teal-500/40', ring: 'ring-teal-400/30', text: 'text-teal-400' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onRequestQuoteForService,
}) => {
  const [filter, setFilter] = useState<'all' | 'core' | 'growth' | 'infrastructure' | 'specialized'>('all');

  const filteredServices =
    filter === 'all'
      ? CORE_SERVICES
      : CORE_SERVICES.filter((s) => s.category === filter);

  const getImage = (service: ServiceItem) =>
    (service as any).image ?? SERVICE_IMAGES[service.id] ?? null;

  const getIcon = (iconName: string, accentText: string) => {
    const cls = `w-5 h-5 ${accentText}`;
    switch (iconName) {
      case 'Code2': return <Code2 className={cls} />;
      case 'Globe': return <Globe className={cls} />;
      case 'Smartphone': return <Smartphone className={cls} />;
      case 'Sparkles': return <Sparkles className={cls} />;
      case 'Layers': return <Layers className={cls} />;
      case 'TrendingUp': return <TrendingUp className={cls} />;
      case 'Cloud': return <Cloud className={cls} />;
      case 'Printer': return <Printer className={cls} />;
      default: return <Code2 className={cls} />;
    }
  };

  return (
    <section
      id="services-section"
      className="relative py-24 sm:py-32 overflow-hidden bg-white dark:bg-[#05060a] text-slate-900 dark:text-slate-100 transition-colors"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-blue-500/10 dark:bg-blue-600/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] rounded-full bg-purple-500/10 dark:bg-fuchsia-600/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[28rem] h-[28rem] rounded-full bg-cyan-500/10 dark:bg-cyan-600/10 blur-[120px]" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black, transparent)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-5 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 backdrop-blur-md"
          >
            <Zap className="w-3.5 h-3.5 text-blue-500 dark:text-blue-400" />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Our Core Services
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]"
          >
            <span className="text-slate-900 dark:text-white">What We </span>
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 dark:from-blue-400 dark:via-cyan-400 dark:to-purple-400 bg-clip-text text-transparent">
              Do
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
          >
            From building your first digital presence to developing complex
            business applications, Thinkable Innovations provides end-to-end
            technology and digital solutions.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {[
            { id: 'all', label: 'All Services', count: CORE_SERVICES.length },
            { id: 'core', label: 'Software & Web' },
            { id: 'growth', label: 'SEO & Growth' },
            { id: 'infrastructure', label: 'Cloud & Hosting' },
            { id: 'specialized', label: 'Printing' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white/60 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg shadow-blue-500/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.label}
                  {tab.count != null && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-white/20' : 'bg-slate-200 dark:bg-white/10'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 auto-rows-auto gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const accent = ACCENTS[index % ACCENTS.length];
              const imageUrl = getImage(service);
              const isFeatured = index === 0 && filter === 'all';

              return (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className={`${isFeatured ? 'sm:col-span-2 sm:row-span-2' : ''}`}
                >
                  <ServiceCard
                    service={service}
                    imageUrl={imageUrl}
                    accent={accent}
                    featured={isFeatured}
                    icon={getIcon(service.icon, accent.text)}
                    onSelect={() => onSelectService(service)}
                    onQuote={() => onRequestQuoteForService(service.title)}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-16 rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-700 dark:via-indigo-700 dark:to-purple-800" />
          <div className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 30%, white 0, transparent 40%), radial-gradient(circle at 80% 70%, white 0, transparent 40%)',
            }}
          />
          <div className="relative p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
            <div className="max-w-xl">
              <h4 className="text-xl sm:text-2xl font-bold text-white">
                Have a custom software or automation requirement?
              </h4>
              <p className="text-sm text-blue-100/90 mt-1.5">
                We analyze your exact business problem and deliver end-to-end
                technology — from concept to deployment.
              </p>
            </div>
            <button
              onClick={() =>
                onRequestQuoteForService('Custom Software / Multi-Service')
              }
              className="shrink-0 group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-900 font-semibold text-sm shadow-xl shadow-black/10 hover:shadow-2xl hover:shadow-black/20 transition-all hover:scale-[1.03] active:scale-100"
            >
              Discuss Your Project
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ---------------- Individual Service Card ---------------- */
interface ServiceCardProps {
  service: ServiceItem;
  imageUrl: string | null;
  accent: (typeof ACCENTS)[number];
  featured: boolean;
  icon: React.ReactNode;
  onSelect: () => void;
  onQuote: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  imageUrl,
  accent,
  featured,
  icon,
  onSelect,
  onQuote,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => setSpot((s) => ({ ...s, active: false }));

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative h-full rounded-3xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-transparent hover:shadow-2xl ${accent.glow} flex ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"
        style={{
          background: spot.active
            ? `radial-gradient(600px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.12), transparent 40%)`
            : 'transparent',
        }}
      />

      {/* Gradient border on hover */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 p-[1px] bg-gradient-to-br ${accent.from} ${accent.to}`}
        style={{ maskImage: 'linear-gradient(#000, #000)', WebkitMaskComposite: 'xor', maskComposite: 'exclude' }}
      />

      {/* Image Section */}
      <div
        className={`relative overflow-hidden shrink-0 ${
          featured
            ? 'h-56 md:h-auto md:w-2/5'
            : 'h-44 w-full'
        }`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={service.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
          />
        ) : (
          <div className={`h-full w-full flex items-center justify-center bg-gradient-to-br ${accent.from}/20 ${accent.to}/20 dark:from-white/[0.04] dark:to-white/[0.01] relative`}>
            {/* Decorative gradient orb */}
            <div className={`absolute w-24 h-24 rounded-full bg-gradient-to-br ${accent.from} ${accent.to} blur-2xl opacity-40 group-hover:opacity-70 transition-opacity`} />
            <div className="relative z-10">
              <ImageOff className="w-7 h-7 text-slate-400/70 dark:text-slate-600" />
            </div>
          </div>
        )}

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Icon chip (floating) */}
        <div
          className={`absolute bottom-3 left-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-lg ${accent.ring} ring-1 group-hover:scale-110 transition-transform duration-300`}
        >
          {icon}
        </div>

        {/* Badge overlay */}
        {service.badge && (
          <div className="absolute top-3 right-3 z-10">
            <span
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${accent.from} ${accent.to} text-white shadow-lg`}
            >
              {service.badge}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`relative z-10 p-5 sm:p-6 flex flex-col flex-1 ${featured ? 'md:p-8' : ''}`}>
        <h3
          className={`font-bold text-slate-900 dark:text-white transition-colors leading-tight ${
            featured ? 'text-2xl sm:text-3xl mb-2' : 'text-lg mb-1.5'
          }`}
        >
          {service.title}
        </h3>

        <p className={`font-medium ${accent.text} mb-3 ${featured ? 'text-sm' : 'text-xs'}`}>
          {service.tagline}
        </p>

        <p
          className={`text-slate-600 dark:text-slate-400 leading-relaxed mb-4 ${
            featured ? 'text-sm line-clamp-4' : 'text-xs line-clamp-3'
          }`}
        >
          {service.description}
        </p>

        {/* Solution chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {service.solutions.slice(0, featured ? 6 : 3).map((sol, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-white/5"
            >
              <span className={`w-1 h-1 rounded-full bg-gradient-to-r ${accent.from} ${accent.to}`} />
              {sol}
            </span>
          ))}
          {service.solutions.length > (featured ? 6 : 3) && (
            <span className={`text-[10px] font-semibold ${accent.text} px-1`}>
              +{service.solutions.length - (featured ? 6 : 3)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-200/70 dark:border-white/5">
          <button
            onClick={onSelect}
            className={`text-xs font-semibold ${accent.text} flex items-center gap-1 group/btn transition-all`}
          >
            <span>Explore Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
          </button>

          <button
            onClick={onQuote}
            className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:bg-gradient-to-r hover:${accent.from} hover:${accent.to} hover:text-white hover:shadow-lg`}
          >
            Get Quote
          </button>
        </div>
      </div>
    </div>
  );
};