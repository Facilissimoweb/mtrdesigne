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
  /** Immagine della pagina; se manca si usa il logo del sito. */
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
  // Il logo quadrato del sito va con la card piccola; se la pagina sceglie
  // un'immagine propria è pensata per la condivisione, quindi card grande.
  const card = image ? 'summary_large_image' : 'summary';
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
