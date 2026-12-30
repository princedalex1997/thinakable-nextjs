import { buildPageMetadata } from '@/lib/site';
import { ProductsSection } from '@/components/sections/ProductsSection';
import { EducationAndPrintingSection } from '@/components/sections/EducationAndPrintingSection';

export const metadata = buildPageMetadata({
  title: 'Software Products & Platforms',
  description:
    'Education ERP, bus tracking system, business ERP and AI business solutions from Thinkable Innovations — software products designed for schools, colleges, SMEs and enterprises in India.',
  path: '/products',
});

export default function ProductsPage() {
  return (
    <>
      <ProductsSection headingLevel="h1" title="Software Products & Platforms" />
      <EducationAndPrintingSection />
    </>
  );
}
