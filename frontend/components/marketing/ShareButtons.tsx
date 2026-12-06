'use client';

import { useEffect, useState } from 'react';

type ShareButtonsProps = {
  title: string;
};

export default function ShareButtons({ title }: ShareButtonsProps) {
  const [pageUrl, setPageUrl] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  useEffect(() => {
    setPageUrl(`${window.location.origin}${window.location.pathname}`);
  }, []);

  const encodedUrl = encodeURIComponent(pageUrl);
  const encodedShareText = encodeURIComponent(`${title} ${pageUrl}`);

  async function copyLink() {
    if (!pageUrl) return;

    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopyStatus('Link copiato.');
    } catch {
      setCopyStatus('Copia non riuscita. Puoi copiare l’indirizzo dalla barra del browser.');
    }
  }

  return (
    <div aria-label="Condividi questo articolo" className="share-buttons" role="group">
      <span className="share-buttons__label">Condividi</span>
      <a
        aria-disabled={!pageUrl}
        href={pageUrl ? `https://wa.me/?text=${encodedShareText}` : undefined}
        rel="noopener noreferrer"
        target="_blank"
      >
        WhatsApp
      </a>
      <a
        aria-disabled={!pageUrl}
        href={pageUrl ? `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` : undefined}
        rel="noopener noreferrer"
        target="_blank"
      >
        LinkedIn
      </a>
      <a
        aria-disabled={!pageUrl}
        href={pageUrl ? `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` : undefined}
        rel="noopener noreferrer"
        target="_blank"
      >
        Facebook
      </a>
      <button disabled={!pageUrl} onClick={copyLink} type="button">
        Copia link
      </button>
      <span aria-live="polite" className="share-buttons__status">{copyStatus}</span>
    </div>
  );
}
