import type { Metadata } from 'next';
import { COMPANY_INFO, FAQS_LIST } from '@/data/siteData';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://thinkableinnovations.com'
).replace(/\/$/, '');

export const SITE_NAME = COMPANY_INFO.name;
export const SITE_LAST_MODIFIED = new Date('2026-12-29T00:00:00.000Z');
export const SITE_OG_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Thinkable Innovations — Software, AI, ERP & Digital Solutions',
};

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  absoluteTitle?: string;
}

/**
 * Builds consistent per-page metadata: canonical URL, Open Graph image,
 * Twitter card and unique title/description. Child titles omit the brand
 * suffix so the root template appends it exactly once.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  absoluteTitle,
}: PageMetadataOptions): Metadata {
  const socialTitle = absoluteTitle ?? `${title} | ${SITE_NAME}`;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      url: path,
      siteName: SITE_NAME,
      title: socialTitle,
      description,
      images: [SITE_OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [SITE_OG_IMAGE.url],
    },
  };
}

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_NAME,
  description:
    'Bangalore-based software development and digital solutions firm delivering custom web applications, mobile apps, AI-powered solutions, ERP platforms, hosting, SEO, digital marketing and institutional printing.',
  url: SITE_URL,
  telephone: COMPANY_INFO.phoneClean,
  email: COMPANY_INFO.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'SNS Arcade, HAL Road',
    addressLocality: 'Bangalore',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: ['Bangalore', 'Karnataka', 'India'],
  knowsAbout: [
    'Software Development',
    'Web Development',
    'Mobile App Development',
    'AI Solutions',
    'ERP Development',
    'Digital Marketing',
    'SEO',
    'Cloud Hosting',
    'Institutional Printing',
  ],
  priceRange: '₹₹',
  openingHours: 'Mo-Sa 09:00-18:00',
  founder: {
    '@type': 'Person',
    name: COMPANY_INFO.proprietor,
    jobTitle: 'Proprietor & Lead',
  },
  sameAs: [],
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS_LIST.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};
