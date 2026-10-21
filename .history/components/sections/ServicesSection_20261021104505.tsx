'use client';

import React, { useState, useRef, MouseEvent, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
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
  Star,
  ArrowRight,
} from 'lucide-react';
import { CORE_SERVICES } from '@/data/siteData';
import { ServiceItem } from '@/types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onRequestQuoteForService: (serviceTitle: string) => void;
}

const SERVICE_IMAGES: Record<string, string> = {
  // 'software-development': '/images/services/software.jpg',
};

interface Accent {
  from: string;
  to: string;
  via: string;
  glow: string;
  text: string;
  ring: string;
  chip: string;
  gradText: string;
}

const ACCENTS: Accent[] = [
  { from: 'from-blue-500',    to: 'to-cyan-400',    via: 'via-sky-400',    glow: 'shadow-blue-500/30',    text: 'text-blue-400',    ring: 'ring-blue-400/30',    chip: 'bg-blue-500/10 text-blue-600 dark:text-blue-300 border-blue-500/20',       gradText: 'from-blue-400 to-cyan-300' },
  { from: 'from-violet-500',  to: 'to-fuchsia-400', via: 'via-purple-400', glow: 'shadow-violet-500/30',  text: 'text-violet-400',  ring: 'ring-violet-400/30',  chip: 'bg-violet-500/10 text-violet-600 dark:text-violet-300 border-violet-500/20', gradText: 'from-violet-400 to-fuchsia-300' },
  { from: 'from-emerald-500', to: 'to-teal-400',    via: 'via-green-400',  glow: 'shadow-emerald-500/30', text: 'text-emerald-400', ring: 'ring-emerald-400/30', chip: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border-emerald-500/20', gradText: 'from-emerald-400 to-teal-300' },
  { from: 'from-amber-500',   to: 'to-orange-400',  via: 'via-yellow-400', glow: 'shadow-amber-500/30',   text: 'text-amber-400',   ring: 'ring-amber-400/30',   chip: 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border-amber-500/20',     gradText: 'from-amber-400 to-orange-300' },
  { from: 'from-rose-500',    to: 'to-pink-400',    via: 'via-red-400',    glow: 'shadow-rose-500/30',    text: 'text-rose-400',    ring: 'ring-rose-400/30',    chip: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border-rose-500/20',         gradText: 'from-rose-400 to-pink-300' },
  { from: 'from-sky-500',     to: 'to-blue-400',    via: 'via-cyan-400',   glow: 'shadow-sky-500/30',     text: 'text-sky-400',     ring: 'ring-sky-400/30',     chip: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border-sky-500/20',             gradText: 'from-sky-400 to-blue-300' },
  { from: 'from-fuchsia-500', to: 'to-purple-500',  via: 'via-pink-400',   glow: 'shadow-fuchsia-500/30', text: 'text-fuchsia-400', ring: 'ring-fuchsia-400/30', chip: 'bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-300 border-fuchsia-500/20', gradText: 'from-fuchsia-400 to-purple-300' },
  { from: 'from-teal-500',    to: 'to-cyan-400',    via: 'via-emerald-400',glow: 'shadow-teal-500/30',    text: 'text-teal-400',    ring: 'ring-teal-400/30',    chip: 'bg-teal-500/10 text-teal-600 dark:text-teal-300 border-teal-500/20',         gradText: 'from-teal-400 to-cyan-300' },
];

const STATS = [
  { value: '8+', label: 'Core Services' },
  { value: '120+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Retention' },
  { value: '24/7', label: 'Support' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onRequestQuoteForService,
}) => {
  const [filter, setFilter] = useState<'all' | 'core' | 'growth' | 'infrastructure' | 'specialized'>('all');

  const filteredServices = useMemo(
    () => (filter === 'all' ? CORE_SERVICES : CORE_SERVICES.filter((s) => s.category === filter)),
    [filter]
  );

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
      className="relative py-24 sm:py-32 overflow-hidden bg-[#fafbff] dark:bg-[#04050a] text-slate-900 dark:text-slate-100 transition-colors"
    >
      {/* ===== Aurora Background ===== */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-56 -left-40 w-[40rem] h-[40rem] rounded-full bg-blue-400/20 dark:bg-blue-600/20 blur-[140px] animate-[float_18s_ease-in-out_infinite]" />
        <div className="absolute top-1/3 -right-56 w-[42rem] h-[42rem] rounded-full bg-purple-400/20 dark:bg-fuchsia-600/15 blur-[140px] animate-[float_22s_ease-in-out_infinite_reverse]" />
        <div className="absolute -bottom-40 left-1/3 w-[36rem] h-[36rem] rounded-full bg-cyan-400/20 dark:bg-cyan-600/10 blur-[140px] animate-[float_20s_ease-in-out_infinite]" />
        <div className="absolute top-10 left-1/2 w-[24rem] h-[24rem] rounded-full bg-indigo-400/15 dark:bg-indigo-600/10 blur-[100px]" />
        {/* Fine grid */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06] text-slate-900 dark:text-white"
          style={{
            backgroundImage:
              'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent)',
          }}
        />
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.05); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ===== Header ===== */}
        <div className="max-w-3xl mx-auto text-center space-y-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-slate-300 backdrop-blur-xl shadow-lg shadow-blue-500/5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
            </span>
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-cyan-400 dark:to-purple-400 bg-clip-text text-transparent">
              Our Core Services
            </span>
            <Zap className="w-3.5 h-3.5 text-amber-500" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.02]"
          >
            <span className="text-slate-900 dark:text-white">Digital </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 dark:from-blue-400 dark:via-cyan-400 dark:to-purple-400 bg-clip-text text-transparent">
                Excellence
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-blue-500/40 dark:text-blue-400/50"
                viewBox="0 0 200 12"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 10C40 4 80 2 100 2s60 2 98 8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="text-slate-900 dark:text-white">, Delivered</span>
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

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 max-w-2xl mx-auto"
          >
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl px-3 py-3 bg-white/60 dark:bg-white/[0.03] border border-slate-200/70 dark:border-white/[0.06] backdrop-blur-md"
              >
                <div className="text-xl sm:text-2xl font-extrabold bg-gradient-to-br from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ===== Filter Pills ===== */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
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
                className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  active
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-white/70 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 hover:bg-white dark:hover:bg-white/[0.06]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-filter-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-lg shadow-blue-500/30"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.label}
                  {tab.count != null && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-white/25' : 'bg-slate-200 dark:bg-white/10'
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

        {/* ===== Bento Grid ===== */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-fr">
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
                  className={isFeatured ? 'sm:col-span-2 lg:col-span-2 lg:row-span-2' : ''}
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

        {/* ===== Marquee Ticker ===== */}
        <div className="relative mt-16 overflow-hidden rounded-2xl border border-slate-200/70 dark:border-white/[0.06] bg-white/50 dark:bg-white/[0.02] backdrop-blur-md py-3">
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#fafbff] dark:from-[#04050a] to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#fafbff] dark:from-[#04050a] to-transparent z-10" />
          <div className="flex animate-[marquee_35s_linear_infinite] whitespace-nowrap">
            {[...Array(2)].map((_, dup) => (
              <div key={dup} className="flex items-center gap-8 px-4 shrink-0">
                {[
                  'React', 'Next.js', 'TypeScript', 'Node.js', 'AWS', 'Docker',
                  'Kubernetes', 'PostgreSQL', 'MongoDB', 'Flutter', 'React Native',
                  'Tailwind CSS', 'GraphQL', 'Figma', 'Vercel',
                ].map((tech) => (
                  <span
                    key={`${dup}-${tech}`}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
                  >
                    <Star className="w-3 h-3 text-blue-500/60" />
                    {tech}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ===== Bottom CTA ===== */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-16 rounded-[2rem] overflow-hidden"
        >
          {/* Animated conic gradient border */}
          <div className="absolute inset-0 rounded-[2rem] bg-[conic-gradient(from_var(--angle),#3b82f6,#8b5cf6,#06b6d4,#ec4899,#3b82f6)] opacity-90" />
          <div className="absolute inset-[2px] rounded-[calc(2rem-2px)] bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950" />

          {/* Ambient orbs inside */}
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] overflow-hidden">
            <div className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-blue-500/30 blur-3xl" />
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-purple-500/30 blur-3xl" />
          </div>

          <div className="relative p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-semibold text-white/90 backdrop-blur-md mb-4">
                <Sparkles className="w-3 h-3 text-amber-300" />
                Free consultation · No obligation
              </div>
              <h4 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Have a custom software or automation requirement?
              </h4>
              <p className="text-sm text-blue-200/80 mt-2 leading-relaxed">
                We analyze your exact business problem and deliver end-to-end
                technology — from concept to deployment.
              </p>
            </div>
            <MagneticButton
              onClick={() =>
                onRequestQuoteForService('Custom Software / Multi-Service')
              }
            >
              Discuss Your Project
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

/* ===================== Magnetic Button ===================== */
const MagneticButton: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({
  onClick,
  children,
}) => {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 20 });
  const sy = useSpring(y, { stiffness: 300, damping: 20 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.25);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.96 }}
      className="group shrink-0 inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-white text-slate-900 font-bold text-sm shadow-2xl shadow-black/30 hover:shadow-blue-500/30 transition-shadow"
    >
      {children}
      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
    </motion.button>
  );
};

/* ===================== 3D Tilt Service Card ===================== */
interface ServiceCardProps {
  service: ServiceItem;
  imageUrl: string | null;
  accent: Accent;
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

  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const sRotX = useSpring(rotX, { stiffness: 200, damping: 20 });
  const sRotY = useSpring(rotY, { stiffness: 200, damping: 20 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setSpot({ x: px * 100, y: py * 100, active: true });
    rotY.set((px - 0.5) * 8);
    rotX.set((py - 0.5) * -8);
  };

  const handleMouseLeave = () => {
    setSpot((s) => ({ ...s, active: false }));
    rotX.set(0);
    rotY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: sRotX,
        rotateY: sRotY,
        transformPerspective: 1200,
      }}
      className={`group relative h-full rounded-[1.75rem] overflow-hidden isolate flex ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {/* Animated conic border */}
      <div className="absolute inset-0 rounded-[1.75rem] bg-[conic-gradient(from_var(--angle,0deg),#3b82f6,#8b5cf6,#06b6d4,#ec4899,#3b82f6)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0" />

      {/* Card body */}
      <div className="absolute inset-[1.5px] rounded-[calc(1.75rem-1.5px)] bg-white/95 dark:bg-[#0b0d14]/95 backdrop-blur-2xl z-[1]" />

      {/* Spotlight */}
      <div
        className="pointer-events-none absolute inset-[1.5px] rounded-[calc(1.75rem-1.5px)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-[2]"
        style={{
          background: spot.active
            ? `radial-gradient(600px circle at ${spot.x}% ${spot.y}%, ${accent.from.replace('from-', '')}15, transparent 40%)`
            : 'transparent',
        }}
      />

      {/* Content wrapper */}
      <div className={`relative z-[3] flex h-full ${featured ? 'flex-col md:flex-row' : 'flex-col'}`}>
        {/* Image */}
        <div
          className={`relative overflow-hidden shrink-0 ${
            featured ? 'h-56 md:h-auto md:w-[45%]' : 'h-44 w-full'
          }`}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={service.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[1000ms] ease-out group-hover:scale-110"
            />
          ) : (
            <div className={`h-full w-full relative flex items-center justify-center bg-gradient-to-br ${accent.from}/25 ${accent.to}/20 dark:from-white/[0.05] dark:to-white/[0.01] overflow-hidden`}>
              {/* Mesh orbs */}
              <div className={`absolute -top-10 -left-10 w-32 h-32 rounded-full bg-gradient-to-br ${accent.from} ${accent.to} blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500`} />
              <div className={`absolute -bottom-10 -right-10 w-28 h-28 rounded-full bg-gradient-to-br ${accent.to} ${accent.from} blur-3xl opacity-40`} />
              <ImageOff className="relative z-10 w-8 h-8 text-slate-500/60 dark:text-slate-500/70" />
            </div>
          )}

          {/* Dark gradient veil for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-black/0" />

          {/* Floating icon chip */}
          <div
            className={`absolute bottom-3 left-3 z-10 inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-white/50 dark:border-white/10 shadow-xl ${accent.ring} ring-1 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300`}
          >
            {icon}
          </div>

          {/* Badge */}
          {service.badge && (
            <div className="absolute top-3 right-3 z-10">
              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r ${accent.from} ${accent.to} text-white shadow-lg`}
              >
                {service.badge}
              </span>
            </div>
          )}

          {/* Featured badge */}
          {featured && (
            <div className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-slate-900 dark:text-white shadow-lg">
              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              Featured
            </div>
          )}
        </div>

        {/* Body */}
        <div className={`relative p-5 sm:p-6 flex flex-col flex-1 ${featured ? 'md:p-8 md:justify-center' : ''}`}>
          <h3
            className={`font-bold text-slate-900 dark:text-white leading-tight ${
              featured ? 'text-2xl sm:text-3xl lg:text-4xl mb-2 tracking-tight' : 'text-lg mb-1.5'
            }`}
          >
            {service.title}
          </h3>

          <p className={`font-semibold mb-3 ${accent.text} ${featured ? 'text-sm sm:text-base' : 'text-xs'}`}>
            {service.tagline}
          </p>

          <p
            className={`text-slate-600 dark:text-slate-400 leading-relaxed mb-4 ${
              featured ? 'text-sm sm:text-base line-clamp-4' : 'text-xs line-clamp-3'
            }`}
          >
            {service.description}
          </p>

          {/* Chips */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {service.solutions.slice(0, featured ? 6 : 3).map((sol, i) => (
              <span
                key={i}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium border ${accent.chip}`}
              >
                <span className={`w-1 h-1 rounded-full bg-gradient-to-r ${accent.from} ${accent.to}`} />
                {sol}
              </span>
            ))}
            {service.solutions.length > (featured ? 6 : 3) && (
              <span className={`text-[10px] font-bold ${accent.text} px-1 self-center`}>
                +{service.solutions.length - (featured ? 6 : 3)}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-auto pt-4 flex items-center justify-between gap-2 border-t border-slate-200/70 dark:border-white/5">
            <button
              onClick={onSelect}
              className={`text-xs font-bold ${accent.text} flex items-center gap-1 group/btn`}
            >
              <span>Explore Details</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={onQuote}
              className={`relative px-3 py-1.5 rounded-lg text-[11px] font-bold overflow-hidden transition-all bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:text-white group/q`}
            >
              <span
                className={`absolute inset-0 bg-gradient-to-r ${accent.from} ${accent.to} opacity-0 group-hover/q:opacity-100 transition-opacity`}
              />
              <span className="relative">Get Quote</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};