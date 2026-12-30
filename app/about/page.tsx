import { buildPageMetadata } from '@/lib/site';
import { AboutSection } from '@/components/sections/AboutSection';

export const metadata = buildPageMetadata({
  title: 'About Us — Bangalore Software Firm',
  description:
    'Learn about Thinkable Innovations — a Bangalore-based software development proprietorship led by Pradeep Kumar P. We build custom software, AI, ERP, web and mobile apps for businesses and institutions.',
  path: '/about',
});

export default function AboutPage() {
  return <AboutSection />;
}
