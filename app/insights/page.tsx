import { buildPageMetadata, faqJsonLd } from '@/lib/site';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { JsonLd } from '@/components/seo/JsonLd';

export const metadata = buildPageMetadata({
  title: 'Insights & Ideas — Software, AI, ERP',
  description:
    'Practical articles on software development costs in India, choosing a software company in Bangalore, custom vs off-the-shelf software, education ERP features, AI automation and GPS tracking.',
  path: '/insights',
});

export default function InsightsPage() {
  return (
    <>
      <InsightsSection headingLevel="h1" title="Insights & Ideas" />
      <FaqSection />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
