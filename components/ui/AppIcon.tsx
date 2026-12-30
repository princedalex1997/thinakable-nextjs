import React from 'react';
import {
  Award,
  Bot,
  Boxes,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  IdCard,
  Layers,
  MessageSquare,
  Printer,
  QrCode,
  Rocket,
  School,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';

const ICONS = {
  Award,
  Bot,
  Boxes,
  Briefcase,
  Building2,
  Bus,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  FileText,
  Globe,
  GraduationCap,
  IdCard,
  Layers,
  MessageSquare,
  MessageSquareCheck: MessageSquare,
  Printer,
  QrCode,
  Rocket,
  School,
  ShieldCheck,
  ShoppingBag,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
} as const;

export type AppIconName = keyof typeof ICONS;

interface AppIconProps {
  name: string;
  className?: string;
  strokeWidth?: number;
}

/**
 * Central icon registry. Unknown names fall back to a neutral Layers icon
 * instead of duplicating switch statements across sections.
 */
export function AppIcon({ name, className = 'h-5 w-5', strokeWidth = 1.75 }: AppIconProps) {
  const Icon = ICONS[name as AppIconName] ?? Layers;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
