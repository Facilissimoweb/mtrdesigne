import { buildLlmsTxt } from '@/lib/ai';

export const dynamic = 'force-static';

/**
 * /llms.txt — mappa del sito in Markdown per gli assistenti AI (llmstxt.org).
 * Statistico: si rigenera a ogni build dalla stessa sorgente dei dati
 * strutturati, quindi non può divergere da quello che dice il sito.
 */
export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
