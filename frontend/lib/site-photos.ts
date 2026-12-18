/**
 * Segnaposto foto sparsi nelle sezioni del sito (ovali, archi, forme morbide).
 *
 * Per caricare le tue immagini:
 * 1. Metti i file in `frontend/public/images/slots/`.
 * 2. Sostituisci `home-faq.png`, `faq-page.png`, `sito-codice.png` mantenendo lo stesso nome,
 *    oppure cambia qui il percorso `src` e il testo `alt`.
 *
 * Formato consigliato: immagini orizzontali o quadrate, almeno 1200 px sul lato lungo, JPG o PNG leggero.
 * Il riquadro ritaglia l'immagine nella forma prevista (ovale, arco, goccia).
 */
export type SitePhoto = {
  src: string;
  alt: string;
};

export const sitePhotos = {
  homeFaq: {
    src: '/images/slots/home-faq.png',
    alt: 'Segnaposto foto — sezione FAQ della home',
  },
  faqPage: {
    src: '/images/slots/faq-page.png',
    alt: 'Segnaposto foto — pagina FAQ',
  },
  sitoCodice: {
    src: '/images/slots/sito-codice.png',
    alt: 'Segnaposto foto — pagina Sito in codice',
  },
} satisfies Record<string, SitePhoto>;
