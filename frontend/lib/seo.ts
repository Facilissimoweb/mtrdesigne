import type { Metadata } from 'next';

export const siteUrl = 'https://www.mtrdesign.me';
export const siteName = 'M. Teresa Rogani';
export const siteTitle = 'M. Teresa Rogani — Web & Graphic Designer';
export const siteDescription =
  'Progetto esperienze digitali, siti web e identità visive per brand che vogliono comunicare con chiarezza.';

export const socialImage = {
  url: '/maria-teresa-rogani-logo.png',
  width: 768,
  height: 768,
  alt: 'Logo M. Teresa Rogani, web e graphic designer',
};

type PageSeo = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
};

/**
 * Metadati di pagina allineati tra loro: canonical, Open Graph e Twitter
 * derivano dagli stessi valori, così non restano disallineati.
 */
export function pageMetadata({ title, description, path, type = 'website' }: PageSeo): Metadata {
  // Il punto finale appartiene al testo della pagina, non al tag <title>:
  // prima del nome del sito non aggiunge nulla e si legge come un refuso.
  const titleTag = title.replace(/\.$/, '');
  const fullTitle = `${titleTag} | ${siteName}`;

  return {
    title: titleTag,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'it_IT',
      url: path,
      siteName,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: 'summary',
      title: fullTitle,
      description,
      images: [socialImage.url],
    },
  };
}
