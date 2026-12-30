import type { CSSProperties } from 'react';
import { buildPageMetadata } from '@/lib/site';
import { COMPANY_INFO } from '@/data/siteData';
import { Reveal, Stagger } from '@/components/motion/Reveal';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy policy for Thinkable Innovations explaining how enquiry information is handled, including WhatsApp and email enquiry handoff.',
  path: '/privacy-policy',
});

const delay = (ms: number): CSSProperties => ({ '--enter-delay': `${ms}ms` }) as CSSProperties;

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
      <div className="mb-12 border-b border-border pb-8">
        <span className="eyebrow enter-fade">Legal</span>
        <h1 className="section-title enter mt-6 text-foreground" style={delay(70)}>
          Privacy Policy
        </h1>
      </div>

      <Stagger className="space-y-8 text-sm leading-relaxed text-muted sm:text-base" step={60}>
        <Reveal variant="fadeInUp">
          <p>
            Thinkable Innovations respects the privacy of visitors and customers who use our website.
          </p>
        </Reveal>

        <Reveal as="section" variant="fadeInUp" className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">Information we receive</h2>
          <p>
            Information submitted through enquiry, contact and quote forms may include your name,
            organisation, phone number, email address and project requirements.
          </p>
        </Reveal>

        <Reveal as="section" variant="fadeInUp" className="card card-elevated space-y-3 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">How the website form works</h2>
          <p className="text-foreground">
            This website does not transmit or store enquiry form data on a server. When you choose
            to continue, your details are placed into a pre-filled message that opens in WhatsApp
            or your email application. Nothing is sent until you confirm and press send inside that
            application.
          </p>
          <p>
            WhatsApp and email are operated by third parties and are governed by their own privacy
            policies. Please do not include sensitive information such as passwords or financial
            credentials in an enquiry message.
          </p>
        </Reveal>

        <Reveal as="section" variant="fadeInUp" className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">How we use information</h2>
          <p>When you contact us, we use the information you provide to:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Respond to enquiries</li>
            <li>Understand project requirements</li>
            <li>Prepare proposals</li>
            <li>Communicate regarding services</li>
            <li>Provide requested information</li>
            <li>Improve our services</li>
          </ul>
        </Reveal>

        <Reveal as="section" variant="fadeInUp" className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">Sharing and protection</h2>
          <p>
            We do not intentionally sell personal information submitted through our website to
            third parties. We take reasonable technical and organisational measures to protect
            information we receive through direct communication.
          </p>
        </Reveal>

        <Reveal as="section" variant="fadeInUp" className="card space-y-3 p-6">
          <p className="text-xs text-muted">For privacy-related questions, contact:</p>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="link-underline text-sm font-semibold text-foreground"
          >
            {COMPANY_INFO.email}
          </a>
        </Reveal>
      </Stagger>
    </article>
  );
}
