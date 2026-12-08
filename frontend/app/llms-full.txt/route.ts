import { buildLlmsFullTxt } from '@/lib/ai';

export const dynamic = 'force-static';

/**
 * /llms-full.txt — testo integrale degli articoli per gli assistenti AI.
 * Come /llms.txt è statico e si rigenera a ogni build dal registro degli
 * articoli (lib/articles.ts), quindi i nuovi pezzi entrano da soli.
 */
export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
    },
  });
}
