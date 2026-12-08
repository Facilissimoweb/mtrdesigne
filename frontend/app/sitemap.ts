import type { MetadataRoute } from 'next';

import { siteUpdatedAt } from '@/lib/ai';
import { articlePath, articles } from '@/lib/articles';
import { siteUrl } from '@/lib/seo';

type Route = { path: string; priority: number; changeFrequency: 'monthly' | 'weekly' };

const routes: Route[] = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/servizi', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/progetti', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/contatti', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/chi-sono', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  // Gli articoli arrivano dal registro: se ne aggiungi uno in lib/articles.ts
  // finisce in sitemap senza toccare questo file.
  ...articles.map((article) => ({
    path: articlePath(article),
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  })),
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.2, changeFrequency: 'monthly' },
  { path: '/cookie-policy', priority: 0.2, changeFrequency: 'monthly' },
];

/**
 * lastModified è un segnale di freschezza: gli assistenti AI lo usano per
 * capire se la pagina è ancora la fonte buona da citare.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${siteUrl}${path}`,
    lastModified: siteUpdatedAt,
    changeFrequency,
    priority,
  }));
}
