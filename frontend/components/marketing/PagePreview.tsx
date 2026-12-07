'use client';

import { useEffect, useRef, useState } from 'react';

type PagePreviewProps = {
  src: string;
  title: string;
  /** Larghezza del viewport virtuale in cui viene renderizzata la pagina. */
  virtualWidth?: number;
  /** Altezza del viewport virtuale: quanta pagina si carica. */
  virtualHeight?: number;
  sandbox?: string;
  /** Permette di scorrere la pagina ridotta (serve nella finestra di dettaglio). */
  scrollable?: boolean;
  /** Carica subito l'iframe senza attendere l'ingresso nel viewport. */
  eager?: boolean;
  /** Limite superiore allo zoom: 1 lascia la pagina alla sua dimensione reale. */
  maxScale?: number;
  className?: string;
};

const DEFAULT_SANDBOX = 'allow-scripts allow-forms';

/**
 * Anteprima di una pagina intera rimpicciolita per rientrare nel contenitore.
 * L'iframe usa un viewport virtuale largo (desktop) e viene scalato via CSS:
 * così anche su telefono si legge l'impianto completo della pagina, non solo
 * la prima schermata.
 */
export default function PagePreview({
  src,
  title,
  virtualWidth = 1280,
  virtualHeight = 3000,
  sandbox = DEFAULT_SANDBOX,
  scrollable = false,
  eager = false,
  maxScale = Number.POSITIVE_INFINITY,
  className,
}: PagePreviewProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [shouldLoad, setShouldLoad] = useState(eager);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    function updateScale() {
      const width = frame?.clientWidth ?? 0;
      if (width > 0) setScale(Math.min(width / virtualWidth, maxScale));
    }

    updateScale();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', updateScale);
      return () => window.removeEventListener('resize', updateScale);
    }

    const observer = new ResizeObserver(updateScale);
    observer.observe(frame);
    return () => observer.disconnect();
  }, [virtualWidth, maxScale]);

  useEffect(() => {
    if (shouldLoad) return;
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '320px' },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div
      className={`page-preview${scrollable ? ' page-preview--scroll' : ''}${loaded ? ' is-loaded' : ''}${
        className ? ` ${className}` : ''
      }`}
      ref={frameRef}
    >
      <span aria-hidden="true" className="page-preview__skeleton" />
      {shouldLoad && scale !== null && (
        <div
          className="page-preview__page"
          style={{
            width: virtualWidth,
            height: virtualHeight,
            transform: `scale(${scale})`,
          }}
        >
          <iframe
            allow="fullscreen"
            allowFullScreen
            loading="lazy"
            onLoad={() => setLoaded(true)}
            sandbox={sandbox}
            src={src}
            tabIndex={-1}
            title={title}
          />
        </div>
      )}
    </div>
  );
}
