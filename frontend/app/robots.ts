import type { MetadataRoute } from 'next';

import { siteUrl } from '@/lib/seo';

/**
 * Una sola regola per tutti: i crawler che hanno un gruppo dedicato (GPTBot,
 * OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended…) ricadono su "*"
 * quando il loro gruppo non c'è, quindi elencarli con le stesse regole non
 * cambiarebbe nulla. Se un giorno vorrai escludere un agente AI specifico,
 * basterà aggiungere qui il suo gruppo.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
