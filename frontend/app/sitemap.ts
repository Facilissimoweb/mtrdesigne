import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/seo';

const routes: { path: string; priority: number; changeFrequency: 'monthly' | 'weekly' }[] = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/servizi', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/progetti', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/contatti', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/chi-sono', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  { path: '/blog/intelligenza-artificiale-design', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.2, changeFrequency: 'monthly' },
  { path: '/cookie-policy', priority: 0.2, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency,
    priority,
  }));
}
