import { COMPANY_INFO } from '@/data/siteData';

export const REQUIREMENT_OPTIONS = [
  'Website',
  'Web Application',
  'Mobile Application',
  'Custom Software',
  'ERP',
  'CRM',
  'AI Application',
  'Hosting',
  'SEO',
  'Digital Marketing',
  'Printing',
  'Education Technology',
  'Other',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹25,000',
  '₹25,000 – ₹50,000',
  '₹50,000 – ₹1 Lakh',
  '₹1 Lakh – ₹5 Lakhs',
  '₹5 Lakhs+',
  'Not Sure',
] as const;

export const TIMELINE_OPTIONS = [
  'Immediate',
  'Within 1 Month',
  '1–3 Months',
  '3–6 Months',
  'Flexible',
] as const;

export interface EnquiryFormData {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  requirementType: string;
  description: string;
  budget: string;
  timeline: string;
  referenceUrl: string;
  serviceContext: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFormData, string>>;

/**
 * Maps arbitrary CTA/query-string service labels onto a valid <select> option
 * so the visible value and submitted value always match.
 */
export function normalizeRequirementType(value?: string | null): string {
  const raw = (value ?? '').trim();
  if (!raw) return 'Custom Software';

  const options = REQUIREMENT_OPTIONS as readonly string[];
  const exact = options.find((o) => o.toLowerCase() === raw.toLowerCase());
  if (exact) return exact;

  const lower = raw.toLowerCase();
  if (lower === 'ai') return 'AI Application';
  if (lower.includes('print')) return 'Printing';
  if (lower.includes('education')) return 'Education Technology';
  if (lower.includes('bus') || lower.includes('transport') || lower.includes('fleet'))
    return 'Custom Software';
  if (lower.includes('seo')) return 'SEO';
  if (lower.includes('marketing')) return 'Digital Marketing';
  if (lower.includes('host') || lower.includes('cloud')) return 'Hosting';
  if (lower.includes('mobile')) return 'Mobile Application';
  if (
    lower.includes('artificial intelligence') ||
    lower.includes('ai ') ||
    lower.includes(' ai') ||
    lower.includes('automation') ||
    lower.includes('llm') ||
    lower.includes('intelligence')
  )
    return 'AI Application';
  if (lower.includes('erp') || lower.includes('business system')) return 'ERP';
  if (lower.includes('crm')) return 'CRM';
  if (lower.includes('website') || lower.includes('landing')) return 'Website';
  if (lower.includes('web')) return 'Web Application';
  if (
    lower.includes('software') ||
    lower.includes('product') ||
    lower.includes('pilot') ||
    lower.includes('workflow') ||
    lower.includes('consult') ||
    lower.includes('technology')
  )
    return 'Custom Software';
  return 'Other';
}

export function validateEnquiry(data: EnquiryFormData): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phone = data.phone.replace(/[^\d+]/g, '');
  if (phone.length < 10 || phone.length > 15) {
    errors.phone = 'Please enter a valid phone number (10–15 digits).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!(REQUIREMENT_OPTIONS as readonly string[]).includes(data.requirementType)) {
    errors.requirementType = 'Please choose a requirement type.';
  }

  if (data.description.trim().length < 10) {
    errors.description = 'Please describe your requirement in at least 10 characters.';
  }

  if (data.referenceUrl.trim()) {
    try {
      const url = new URL(data.referenceUrl.trim());
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        errors.referenceUrl = 'Reference URL must start with http:// or https://.';
      }
    } catch {
      errors.referenceUrl = 'Please enter a valid reference URL.';
    }
  }

  return errors;
}

export function hasErrors(errors: EnquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildEnquiryMessage(data: EnquiryFormData): string {
  const lines = [
    'Hello Thinkable Innovations,',
    'I would like to discuss a project requirement:',
    '',
    `Name: ${data.fullName.trim()}`,
    `Company: ${data.company.trim() || 'Not specified'}`,
    `Phone: ${data.phone.trim()}`,
    `Email: ${data.email.trim()}`,
    `Requirement: ${data.requirementType}`,
    `Budget: ${data.budget}`,
    `Timeline: ${data.timeline}`,
    `Details: ${data.description.trim()}`,
  ];

  if (data.referenceUrl.trim()) {
    lines.push(`Reference URL: ${data.referenceUrl.trim()}`);
  }
  if (data.serviceContext.trim()) {
    lines.push(`Selected service context: ${data.serviceContext.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(data: EnquiryFormData): string {
  const phone = COMPANY_INFO.phoneClean.replace('+', '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(buildEnquiryMessage(data))}`;
}

export function buildEmailEnquiryUrl(data: EnquiryFormData): string {
  const subject = `Project enquiry — ${data.requirementType} — ${data.fullName.trim()}`;
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(buildEnquiryMessage(data))}`;
}
