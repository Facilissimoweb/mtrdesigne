export const pageRoutes: Record<string, string> = {
  'chi sono': '/chi-sono',
  servizi: '/servizi',
  progetti: '/progetti',
  contatti: '/contatti',
  blog: '/blog',
  'blog / news': '/blog',
  'blog & news': '/blog',
  'blog/news': '/blog',
  'blog &amp; news': '/blog',
  faq: '/faq',
  privacy: '/privacy-policy',
  'privacy policy': '/privacy-policy',
  cookie: '/cookie-policy',
  'cookie policy': '/cookie-policy',
  '/chi-sono': '/chi-sono',
  '/servizi': '/servizi',
  '/progetti': '/progetti',
  '/contatti': '/contatti',
  '/blog': '/blog',
  '/faq': '/faq',
  '/privacy-policy': '/privacy-policy',
  '/cookie-policy': '/cookie-policy',
};

/** Risolve un nome di pagina ("Servizi") o un percorso ("/servizi/"). */
export function resolvePageHref(pathOrName: string): string | null {
  const normalized = pathOrName.trim().replace(/\/+$/, '').toLowerCase();
  if (!normalized) return null;
  return pageRoutes[normalized] ?? pageRoutes[`/${normalized}`] ?? null;
}

/**
 * Risolve l'URL di un link markdown: accetta percorsi relativi, percorsi senza
 * slash iniziale, URL assoluti del sito, query string e ancore. Restituisce null
 * se non corrisponde a una pagina interna, così il chiamante mostra solo
 * l'etichetta invece di un link sbagliato.
 */
export function resolveLinkHref(url: string): string | null {
  let path = url.trim();
  if (!path) return null;

  if (path.startsWith('//')) {
    try {
      path = new URL(`https:${path}`).pathname;
    } catch {
      return null;
    }
  } else if (/^[a-z][a-z\d+.-]*:\/\//i.test(path)) {
    try {
      path = new URL(path).pathname;
    } catch {
      return null;
    }
  }

  return resolvePageHref(path.split(/[?#]/)[0]);
}
