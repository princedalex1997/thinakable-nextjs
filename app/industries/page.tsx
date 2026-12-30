import { buildPageMetadata } from '@/lib/site';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { EducationAndPrintingSection } from '@/components/sections/EducationAndPrintingSection';

export const metadata = buildPageMetadata({
  title: 'Industries We Serve',
  description:
    'Thinkable Innovations serves education institutions, startups, SMEs, transport & logistics, retail and service businesses in Bangalore with custom software, ERP and digital solutions.',
  path: '/industries',
});

export default function IndustriesPage() {
  return (
    <>
      <IndustriesSection headingLevel="h1" title="Industries We Serve" />
      <EducationAndPrintingSection />
    </>
  );
}
