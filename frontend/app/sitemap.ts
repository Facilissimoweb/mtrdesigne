import type { MetadataRoute } from 'next';

import { articlePath, articles } from '@/lib/articles';
import { siteUrl } from '@/lib/seo';

/**
 * `lastModified` compare solo dove esiste una data vera: gli articoli portano
 * la propria data di pubblicazione, presa dal registro. Le pagine statiche non
 * ne dichiarano una, perché un lastmod inventato o costante viene ignorato dai
 * crawler: meglio nessuna data che una data che mente.
 */
type Route = {
  path: string;
  priority: number;
  changeFrequency: 'monthly' | 'weekly';
  lastModified?: string;
};

const routes: Route[] = [
  { path: '', priority: 1, changeFrequency: 'monthly' },
  { path: '/servizi', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/sito-in-codice', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/progetti', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/contatti', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/chi-sono', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
  // Gli articoli arrivano dal registro: se ne aggiungi uno in lib/articles.ts
  // finisce in sitemap con la sua data, senza toccare questo file.
  ...articles.map((article) => ({
    path: articlePath(article),
    priority: 0.7,
    changeFrequency: 'monthly' as const,
    lastModified: article.date,
  })),
  { path: '/faq', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/privacy-policy', priority: 0.2, changeFrequency: 'monthly' },
  { path: '/cookie-policy', priority: 0.2, changeFrequency: 'monthly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority, changeFrequency, lastModified }) => ({
    url: `${siteUrl}${path}`,
    ...(lastModified ? { lastModified } : {}),
    changeFrequency,
    priority,
  }));
}
