/**
 * Foto delle sezioni con riquadri ovali, ad arco o a goccia.
 *
 * Le immagini attuali sono foto di esempio generate nello stile del sito
 * (persone al lavoro in salone, laboratorio di ceramica e panificio).
 *
 * Per sostituirle con le tue immagini:
 * 1. Metti i file in `frontend/public/images/slots/`.
 * 2. Sostituisci `home-faq.webp`, `faq-page.webp`, `sito-codice.webp` mantenendo lo stesso nome,
 *    oppure cambia qui il percorso `src` e il testo `alt`.
 *
 * Formato consigliato: immagini orizzontali o quadrate, almeno 1200 px sul lato lungo, WebP, JPG o PNG leggero.
 * Il riquadro ritaglia l'immagine nella forma prevista (ovale, arco, goccia).
 */
export type SitePhoto = {
  src: string;
  alt: string;
};

export const sitePhotos = {
  homeFaq: {
    src: '/images/slots/home-faq.webp',
    alt: 'Parrucchiere sorridente con pettine e forbici nel suo salone',
  },
  faqPage: {
    src: '/images/slots/faq-page.webp',
    alt: 'Ceramista al tornio nel suo laboratorio artigiano',
  },
  sitoCodice: {
    src: '/images/slots/sito-codice.webp',
    alt: 'Panettiere sorridente con un cesto di pane nel suo panificio',
  },
} satisfies Record<string, SitePhoto>;
