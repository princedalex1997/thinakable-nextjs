import type { MetadataRoute } from 'next';
import { SITE_LAST_MODIFIED, SITE_URL } from '@/lib/site';

const routes: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '/', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/services', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/products', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/industries', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/portfolio', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/insights', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/quote', changeFrequency: 'monthly', priority: 0.95 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: route.path === '/' ? SITE_URL : `${SITE_URL}${route.path}`,
    lastModified: SITE_LAST_MODIFIED,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
