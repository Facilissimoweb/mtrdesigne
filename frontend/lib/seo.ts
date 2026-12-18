import type { Metadata } from 'next';

export const siteUrl = 'https://www.mtrdesign.me';
export const siteName = 'M. Teresa Rogani';
export const siteTitle = 'M. Teresa Rogani — Web Designer & AI Developer';
export const siteDescription =
  'Progetto esperienze digitali, siti web e identità visive per brand che vogliono comunicare con chiarezza.';

export const socialImage = {
  url: '/images/mtr-hero.webp',
  width: 1200,
  height: 896,
  alt: 'Scrivania di lavoro con laptop, appunti e bozzetti di progettazione',
};

/**
 * Immagine di condivisione. Le dimensioni sono facoltative: le sa il file, non
 * serve ripeterle per ogni pagina e riscriverle quando l'immagine cambia.
 */
type SocialImage = { url: string; alt: string; width?: number; height?: number };

type PageSeo = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  /** Immagine della pagina; se manca si usa l'immagine di condivisione del sito. */
  image?: SocialImage;
};

/**
 * Metadati di pagina allineati tra loro: canonical, Open Graph e Twitter
 * derivano dagli stessi valori, così non restano disallineati.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  image,
}: PageSeo): Metadata {
  // Il punto finale appartiene al testo della pagina, non al tag <title>:
  // prima del nome del sito non aggiunge nulla e si legge come un refuso.
  const titleTag = title.replace(/\.$/, '');
  const fullTitle = `${titleTag} | ${siteName}`;
  // Le immagini di condivisione sono orizzontali, quindi card grande.
  const card = 'summary_large_image';
  const shareImage = image ?? socialImage;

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
      images: [shareImage],
    },
    twitter: {
      card,
      title: fullTitle,
      description,
      images: [shareImage.url],
    },
  };
}
