import { buildPageMetadata } from '@/lib/site';
import { normalizeRequirementType } from '@/lib/enquiry';
import { ContactAndQuoteSection } from '@/components/sections/ContactAndQuoteSection';
import { WhyChooseUsAndProcess } from '@/components/sections/WhyChooseUsAndProcess';

export const metadata = buildPageMetadata({
  title: 'Request a Custom Software Quote',
  description:
    'Request a custom software, web app, mobile app, ERP, AI or digital marketing quote from Thinkable Innovations in Bangalore. Prepare your enquiry and send it via WhatsApp or email.',
  path: '/quote',
});

interface QuotePageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function QuotePage({ searchParams }: QuotePageProps) {
  const params = await searchParams;
  const rawService = Array.isArray(params.service)
    ? (params.service[0] ?? 'Custom Software')
    : (params.service ?? 'Custom Software');
  const normalizedService = normalizeRequirementType(rawService);

  return (
    <>
      <ContactAndQuoteSection
        key={`${normalizedService}:${rawService}`}
        initialService={rawService}
        isQuoteMode
        headingLevel="h1"
        title="Request a Software Quote"
      />
      <WhyChooseUsAndProcess />
    </>
  );
}
