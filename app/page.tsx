import { buildPageMetadata, faqJsonLd } from '@/lib/site';
import { HeroSection } from '@/components/sections/HeroSection';
import { IntroductionSection } from '@/components/sections/IntroductionSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { TechFocusSection } from '@/components/sections/TechFocusSection';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { EducationAndPrintingSection } from '@/components/sections/EducationAndPrintingSection';
import { WhyChooseUsAndProcess } from '@/components/sections/WhyChooseUsAndProcess';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { ContactAndQuoteSection } from '@/components/sections/ContactAndQuoteSection';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = buildPageMetadata({
  title: 'Software Development Company in Bangalore',
  absoluteTitle: 'Software Development Company in Bangalore | Thinkable Innovations',
  description:
    'Thinkable Innovations — Bangalore software development company. Custom software, web & mobile apps, AI solutions, ERP, cloud hosting, SEO & digital marketing. We turn ideas into digital solutions.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IntroductionSection />
      <ServicesSection />
      <TechFocusSection />
      <ProductsSection />
      <IndustriesSection />
      <EducationAndPrintingSection />
      <WhyChooseUsAndProcess />
      <PortfolioSection />
      <InsightsSection />
      <FaqSection />
      <ContactAndQuoteSection initialService="Custom Software" />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
