'use client';

import React, { useId, useRef, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '@/data/siteData';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Reveal } from '@/components/motion/Reveal';
import {
  BUDGET_OPTIONS,
  REQUIREMENT_OPTIONS,
  TIMELINE_OPTIONS,
  buildEmailEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  hasErrors,
  normalizeRequirementType,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryFormData,
} from '@/lib/enquiry';

interface ContactAndQuoteSectionProps {
  initialService?: string;
  isQuoteMode?: boolean;
  headingLevel?: 'h1' | 'h2';
  title?: string;
  description?: string;
}

const FIELD_ORDER: Array<keyof EnquiryFormData> = [
  'fullName',
  'phone',
  'email',
  'requirementType',
  'description',
  'referenceUrl',
];

export function ContactAndQuoteSection({
  initialService = 'Custom Software',
  isQuoteMode = false,
  headingLevel = 'h2',
  title,
  description = 'Have a software idea, business automation requirement, website project, AI concept or digital growth requirement? Tell us what you are looking to build.',
}: ContactAndQuoteSectionProps) {
  const idPrefix = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const normalizedInitial = normalizeRequirementType(initialService);
  const initialServiceContext =
    initialService && initialService !== normalizedInitial ? initialService : '';

  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    company: '',
    phone: '',
    email: '',
    requirementType: normalizedInitial,
    description: '',
    budget: BUDGET_OPTIONS[2],
    timeline: TIMELINE_OPTIONS[1],
    referenceUrl: '',
    serviceContext: initialServiceContext,
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [prepared, setPrepared] = useState(false);

  const fieldId = (field: keyof EnquiryFormData) => `${idPrefix}-${field}`;
  const errorId = (field: keyof EnquiryFormData) => `${idPrefix}-${field}-error`;

  const updateField = <K extends keyof EnquiryFormData>(field: K, value: EnquiryFormData[K]) => {
    setFormData((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
    if (prepared) setPrepared(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAttempted(true);

    const nextErrors = validateEnquiry(formData);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setPrepared(false);
      window.requestAnimationFrame(() => {
        const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
        errorSummaryRef.current?.focus();
        if (firstInvalid) {
          const element = document.getElementById(fieldId(firstInvalid));
          element?.focus();
        }
      });
      return;
    }

    // No backend is connected in this project. We prepare the enquiry and hand
    // off to WhatsApp or the user's email client; we never claim it was sent.
    setPrepared(true);
  };

  const errorEntries = FIELD_ORDER.flatMap((field) =>
    errors[field] ? [{ field, message: errors[field] as string }] : [],
  );

  const fieldClass = 'input-field';

  return (
    <section id="contact-section" className="section">
      <div className="shell">
        <SectionHeader
          eyebrow={isQuoteMode ? 'Request a Quote' : 'Direct Proprietor Access'}
          title={
            title ?? (isQuoteMode ? 'Tell Us What You Want to Build' : "Let's Build Something Thinkable")
          }
          description={description}
          headingLevel={headingLevel}
          priority={headingLevel === 'h1'}
          className="mb-12 md:mb-16"
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-5">
            <Reveal className="card card-elevated space-y-6 p-6 sm:p-8">
              <div>
                <span className="eyebrow">Master Company Reference</span>
                <h3 className="mt-4 text-2xl font-bold text-foreground">{COMPANY_INFO.name}</h3>
                <p className="mt-2 text-xs font-medium text-muted">
                  {COMPANY_INFO.businessType} • Bangalore
                </p>
              </div>

              <dl className="space-y-6 border-t border-border pt-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-muted text-xs font-bold text-foreground">
                    PK
                  </span>
                  <div>
                    <dt className="text-xs text-muted">Proprietor &amp; Lead</dt>
                    <dd className="text-sm font-semibold text-foreground">
                      {COMPANY_INFO.proprietor}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-muted">
                    <Phone className="h-4 w-4 text-foreground" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs text-muted">Direct Phone</dt>
                    <dd className="text-sm font-semibold text-foreground">
                      <a
                        href={`tel:${COMPANY_INFO.phoneClean}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {COMPANY_INFO.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-muted">
                    <Mail className="h-4 w-4 text-foreground" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs text-muted">Official Email</dt>
                    <dd className="break-all text-sm font-semibold text-foreground">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-muted">
                    <MapPin className="h-4 w-4 text-foreground" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs text-muted">Office Location</dt>
                    <dd className="text-sm font-semibold text-foreground">
                      {COMPANY_INFO.location}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="border-t border-border pt-6">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneClean.replace('+', '')}?text=${encodeURIComponent('Hello Thinkable Innovations, I would like to discuss a requirement.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary w-full text-xs"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp ({COMPANY_INFO.phone})</span>
                </a>
              </div>
            </Reveal>

            <Reveal
              variant="fadeInUp"
              delay={120}
              className="card card-accent space-y-2 p-6 text-xs"
            >
              <p className="font-semibold on-accent">Fast Turnaround Promise</p>
              <p className="leading-relaxed on-accent-muted">
                We review every proposal directly within 24 hours with transparent scoping and clear
                initial architectural feedback.
              </p>
            </Reveal>
          </div>

          <Reveal
            variant="fadeInUp"
            delay={160}
            className="card card-elevated p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            {prepared ? (
              <div className="feedback-enter space-y-6">
                <div className="flex items-start gap-4 border-b border-border pb-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-muted">
                    <CheckCircle2 className="h-5 w-5 text-foreground" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">
                      Your enquiry is ready to send
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      This website does not store or transmit your details. Choose WhatsApp or
                      Email below to open a pre-filled draft — your enquiry is sent only when you
                      press send inside that app.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-border bg-surface-muted p-6 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted">Name</dt>
                    <dd className="font-medium text-foreground">{formData.fullName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Requirement</dt>
                    <dd className="font-medium text-foreground">{formData.requirementType}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Phone</dt>
                    <dd className="font-medium text-foreground">{formData.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Email</dt>
                    <dd className="break-all font-medium text-foreground">{formData.email}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted">Details</dt>
                    <dd className="whitespace-pre-wrap font-medium text-foreground">
                      {formData.description}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppEnquiryUrl(formData)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 text-sm"
                  >
                    <span>Continue on WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a href={buildEmailEnquiryUrl(formData)} className="btn-secondary flex-1 text-sm">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <p className="text-xs text-muted">
                    Nothing has been sent yet. Use either option above to complete your enquiry.
                  </p>
                  <button
                    type="button"
                    onClick={() => setPrepared(false)}
                    className="btn-ghost text-xs"
                  >
                    Edit details
                  </button>
                </div>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="feedback-enter space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                  <h3 className="text-lg font-bold text-foreground">
                    Tell Us About Your Requirement
                  </h3>
                  <span className="text-xs text-muted">* Required fields</span>
                </div>

                {attempted && errorEntries.length > 0 && (
                  <div
                    ref={errorSummaryRef}
                    tabIndex={-1}
                    role="alert"
                    className="feedback-enter rounded-xl border-2 border-foreground bg-surface-muted p-4 text-sm"
                  >
                    <p className="font-semibold text-foreground">
                      Please fix {errorEntries.length}{' '}
                      {errorEntries.length === 1 ? 'field' : 'fields'} before continuing:
                    </p>
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-foreground">
                      {errorEntries.map(({ field, message }) => (
                        <li key={field}>{message}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {formData.serviceContext && (
                  <p className="rounded-2xl border border-border bg-surface-muted p-4 text-xs text-muted">
                    Selected service context:{' '}
                    <span className="font-semibold text-foreground">
                      {formData.serviceContext}
                    </span>
                    . We will include this context in your enquiry message.
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={fieldId('fullName')} className="label-field">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={fieldId('fullName')}
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={errors.fullName ? 'true' : undefined}
                      aria-describedby={errors.fullName ? errorId('fullName') : undefined}
                      placeholder="e. g. Ramesh Sharma"
                      value={formData.fullName}
                      onChange={(event) => updateField('fullName', event.target.value)}
                      className={fieldClass}
                    />
                    {errors.fullName && (
                      <p
                        id={errorId('fullName')}
                        className="field-error-enter mt-2 text-xs font-medium text-foreground"
                      >
                        Error: {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={fieldId('company')} className="label-field">
                      Company / Institution
                    </label>
                    <input
                      id={fieldId('company')}
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="e.g. Apex High School / Tech Pvt Ltd"
                      value={formData.company}
                      onChange={(event) => updateField('company', event.target.value)}
                      className={fieldClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={fieldId('phone')} className="label-field">
                      Phone Number <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={fieldId('phone')}
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      aria-required="true"
                      aria-invalid={errors.phone ? 'true' : undefined}
                      aria-describedby={errors.phone ? errorId('phone') : undefined}
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                      className={fieldClass}
                    />
                    {errors.phone && (
                      <p
                        id={errorId('phone')}
                        className="field-error-enter mt-2 text-xs font-medium text-foreground"
                        >
                        Error: {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={fieldId('email')} className="label-field">
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id={fieldId('email')}
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={errors.email ? 'true' : undefined}
                      aria-describedby={errors.email ? errorId('email') : undefined}
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(event) => updateField('email', event.target.value)}
                      className={fieldClass}
                    />
                    {errors.email && (
                      <p
                        id={errorId('email')}
                        className="field-error-enter mt-2 text-xs font-medium text-foreground"
                        >
                        Error: {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor={fieldId('requirementType')} className="label-field">
                    What do you need? <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id={fieldId('requirementType')}
                    name="requirementType"
                    required
                    aria-required="true"
                    aria-invalid={errors.requirementType ? 'true' : undefined}
                    aria-describedby={errors.requirementType ? errorId('requirementType') : undefined}
                    value={formData.requirementType}
                    onChange={(event) => updateField('requirementType', event.target.value)}
                    className={fieldClass}
                  >
                    {REQUIREMENT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.requirementType && (
                    <p
                      id={errorId('requirementType')}
                      className="field-error-enter mt-2 text-xs font-medium text-foreground"
                    >
                      Error: {errors.requirementType}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor={fieldId('description')} className="label-field">
                    Tell us about your requirement <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id={fieldId('description')}
                    name="description"
                    rows={4}
                    required
                    aria-required="true"
                    aria-invalid={errors.description ? 'true' : undefined}
                    aria-describedby={errors.description ? errorId('description') : undefined}
                    placeholder="Describe the problem you are looking to solve, your current manual processes, or specific desired features..."
                    value={formData.description}
                    onChange={(event) => updateField('description', event.target.value)}
                    className={`${fieldClass} resize-y`}
                  />
                  {errors.description && (
                    <p
                      id={errorId('description')}
                      className="field-error-enter mt-2 text-xs font-medium text-foreground"
                    >
                      Error: {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={fieldId('budget')} className="label-field">
                      Estimated Budget
                    </label>
                    <select
                      id={fieldId('budget')}
                      name="budget"
                      value={formData.budget}
                      onChange={(event) => updateField('budget', event.target.value)}
                      className={fieldClass}
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor={fieldId('timeline')} className="label-field">
                      Expected Timeline
                    </label>
                    <select
                      id={fieldId('timeline')}
                      name="timeline"
                      value={formData.timeline}
                      onChange={(event) => updateField('timeline', event.target.value)}
                      className={fieldClass}
                    >
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={fieldId('referenceUrl')} className="label-field">
                    Reference URL <span className="font-normal text-muted">(optional)</span>
                  </label>
                  <input
                    id={fieldId('referenceUrl')}
                    name="referenceUrl"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    aria-invalid={errors.referenceUrl ? 'true' : undefined}
                    aria-describedby={errors.referenceUrl ? errorId('referenceUrl') : undefined}
                    placeholder="https://example.com"
                    value={formData.referenceUrl}
                    onChange={(event) => updateField('referenceUrl', event.target.value)}
                    className={fieldClass}
                  />
                  {errors.referenceUrl && (
                    <p
                      id={errorId('referenceUrl')}
                      className="field-error-enter mt-2 text-xs font-medium text-foreground"
                    >
                      Error: {errors.referenceUrl}
                    </p>
                  )}
                </div>

                <div className="border-t border-border pt-6">
                  <button type="submit" className="btn-primary w-full text-sm">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Enquiry</span>
                  </button>
                  <p className="mt-3 text-center text-xs text-muted">
                    We will show WhatsApp and Email options with your message pre-filled. Nothing
                    is sent until you confirm in WhatsApp or your email app.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}