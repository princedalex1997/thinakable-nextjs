import { buildPageMetadata, faqJsonLd } from '@/lib/site';
import { ContactAndQuoteSection } from '@/components/sections/ContactAndQuoteSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = buildPageMetadata({
  title: 'Contact Us — Bangalore Software Company',
  description:
    'Contact Thinkable Innovations for software development, AI, ERP, web development, mobile apps, hosting, SEO or digital marketing. Reach us at SNS Arcade, HAL Road, Bangalore or call +91 90357 44801.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <ContactAndQuoteSection
        initialService="Custom Software"
        isQuoteMode={false}
        headingLevel="h1"
        title="Contact Thinkable Innovations"
      />
      <FaqSection />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
