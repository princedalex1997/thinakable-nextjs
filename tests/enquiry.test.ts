import { describe, expect, it } from 'vitest';
import {
  buildEmailEnquiryUrl,
  buildEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  normalizeRequirementType,
  validateEnquiry,
  type EnquiryFormData,
} from '@/lib/enquiry';

const validData: EnquiryFormData = {
  fullName: 'Asha Rao',
  company: 'Example School',
  phone: '+91 98765 43210',
  email: 'asha@example.com',
  requirementType: 'Education Technology',
  description: 'We need an education ERP for admissions and attendance.',
  budget: '₹50,000 – ₹1 Lakh',
  timeline: 'Within 1 Month',
  referenceUrl: 'https://example.com',
  serviceContext: 'Education ERP',
};

describe('normalizeRequirementType', () => {
  it('keeps exact option values', () => {
    expect(normalizeRequirementType('Custom Software')).toBe('Custom Software');
    expect(normalizeRequirementType('AI Application')).toBe('AI Application');
  });

  it('maps CTA and query labels onto valid options', () => {
    expect(normalizeRequirementType('Education ERP')).toBe('Education Technology');
    expect(normalizeRequirementType('Institutional Printing Solutions')).toBe('Printing');
    expect(normalizeRequirementType('Hosting & Cloud Solutions')).toBe('Hosting');
    expect(normalizeRequirementType('AI')).toBe('AI Application');
    expect(normalizeRequirementType('Custom Software Development')).toBe('Custom Software');
    expect(normalizeRequirementType('')).toBe('Custom Software');
  });

  it('falls back to Other for unknown labels', () => {
    expect(normalizeRequirementType('Something unusual')).toBe('Other');
  });
});

describe('validateEnquiry', () => {
  it('accepts a valid enquiry', () => {
    expect(validateEnquiry(validData)).toEqual({});
  });

  it('reports invalid required fields and invalid URLs', () => {
    const errors = validateEnquiry({
      ...validData,
      fullName: 'A',
      phone: '123',
      email: 'not-an-email',
      requirementType: 'Not an option',
      description: 'short',
      referenceUrl: 'ftp://example.com',
    });

    expect(errors.fullName).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.requirementType).toBeTruthy();
    expect(errors.description).toBeTruthy();
    expect(errors.referenceUrl).toBeTruthy();
  });
});

describe('enquiry message builders', () => {
  it('includes the submitted context in the outgoing message', () => {
    const message = buildEnquiryMessage(validData);
    expect(message).toContain('Name: Asha Rao');
    expect(message).toContain('Requirement: Education Technology');
    expect(message).toContain('Selected service context: Education ERP');
    expect(message).toContain('Reference URL: https://example.com');
  });

  it('builds WhatsApp and email handoff URLs', () => {
    const whatsapp = buildWhatsAppEnquiryUrl(validData);
    expect(whatsapp.startsWith('https://wa.me/919035744801?text=')).toBe(true);
    expect(decodeURIComponent(whatsapp)).toContain('Asha Rao');

    const email = buildEmailEnquiryUrl(validData);
    expect(email.startsWith('mailto:thinkableinnovations@gmail.com?subject=')).toBe(true);
    expect(decodeURIComponent(email)).toContain('Requirement: Education Technology');
  });
});
