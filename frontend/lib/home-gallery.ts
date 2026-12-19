/**
 * Foto della sezione "Per chi lavoro" in home.
 *
 * Le immagini attuali sono foto di esempio generate nello stile del sito
 * (persone al lavoro in gelateria, pizzeria, fioreria, salone, ceramica, panificio).
 *
 * Per sostituirle con le tue immagini:
 * 1. Metti i file in `frontend/public/images/home/`.
 * 2. Sostituisci `foto-1.webp`, `foto-2.webp`, `foto-3.webp` mantenendo lo stesso nome,
 *    oppure cambia qui il percorso `src` e il testo `alt`.
 * La forma (`shape`) decide il ritaglio: ovale, arco o goccia.
 *
 * Formato consigliato: 1600 × 1200 circa, WebP, JPG o PNG leggero.
 * Per mostrare più o meno foto, aggiungi o togli voci da questo elenco.
 */
export type HomeGalleryPhoto = {
  src: string;
  alt: string;
  shape: 'oval' | 'arch' | 'blob' | 'petal';
  label?: string;
};

export const homeGallery: HomeGalleryPhoto[] = [
  {
    src: '/images/home/foto-1.webp',
    alt: 'Fioraia che prepara un mazzo di fiori nel suo negozio',
    shape: 'oval',
    label: 'FIORERIA',
  },
  {
    src: '/images/home/foto-2.webp',
    alt: 'Gelataia sorridente dietro il bancone della sua gelateria',
    shape: 'arch',
    label: 'GELATERIA',
  },
  {
    src: '/images/home/foto-3.webp',
    alt: 'Pizzaiolo sorridente con una pizza davanti al forno della sua pizzeria',
    shape: 'petal',
    label: 'PIZZERIA',
  },
];
