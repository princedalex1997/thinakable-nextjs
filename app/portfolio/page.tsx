import { buildPageMetadata } from '@/lib/site';
import { PortfolioSection } from '@/components/sections/PortfolioSection';
import { WhyChooseUsAndProcess } from '@/components/sections/WhyChooseUsAndProcess';

export const metadata = buildPageMetadata({
  title: 'Portfolio & Case Studies',
  description:
    'Illustrative software projects and case studies from Thinkable Innovations — education ERP, AI document processing, real-time GPS fleet tracking and custom business ERP from Bangalore.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <>
      <PortfolioSection headingLevel="h1" title="Portfolio & Case Studies" />
      <WhyChooseUsAndProcess />
    </>
  );
}
