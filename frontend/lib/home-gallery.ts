/**
 * Foto della sezione "Per chi lavoro" in home.
 *
 * Le immagini attuali sono foto di esempio generate nello stile del sito
 * (persone al lavoro in gelateria, pizzeria, fioreria, salone, ceramica, panificio).
 *
 * Per sostituirle con le tue immagini:
 * 1. Metti i file in `frontend/public/images/home/`.
 * 2. Sostituisci `foto-1.png`, `foto-2.png`, `foto-3.png` mantenendo lo stesso nome,
 *    oppure cambia qui il percorso `src` e il testo `alt`.
 * La forma (`shape`) decide il ritaglio: ovale, arco o goccia.
 *
 * Formato consigliato: 1600 × 1200 circa, JPG o PNG leggero.
 * Per mostrare più o meno foto, aggiungi o togli voci da questo elenco.
 */
export type HomeGalleryPhoto = {
  src: string;
  alt: string;
  shape: 'oval' | 'arch' | 'blob';
};

export const homeGallery: HomeGalleryPhoto[] = [
  {
    src: '/images/home/foto-1.png',
    alt: 'Gelataia sorridente dietro il bancone della sua gelateria',
    shape: 'oval',
  },
  {
    src: '/images/home/foto-2.png',
    alt: 'Pizzaiolo sorridente con una pizza davanti al forno della sua pizzeria',
    shape: 'arch',
  },
  {
    src: '/images/home/foto-3.png',
    alt: 'Fioraia che prepara un mazzo di fiori nel suo negozio',
    shape: 'blob',
  },
];
