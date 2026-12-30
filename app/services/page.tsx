import { buildPageMetadata } from '@/lib/site';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TechFocusSection } from '@/components/sections/TechFocusSection';
import { ContactAndQuoteSection } from '@/components/sections/ContactAndQuoteSection';

export const metadata = buildPageMetadata({
  title: 'Software Development Services in Bangalore',
  description:
    'Custom software development, web development, mobile apps, AI solutions, ERP systems, SEO, digital marketing and cloud hosting services in Bangalore, India.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <ServicesSection
        headingLevel="h1"
        title="Software Development Services in Bangalore"
      />
      <TechFocusSection />
      <ContactAndQuoteSection initialService="Custom Software Development" isQuoteMode />
    </>
  );
}
