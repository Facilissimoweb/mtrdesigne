import Image from 'next/image';
import type { ReactNode } from 'react';

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  copy: ReactNode;
  /** Immagine decorativa mostrata a destra nel pannello della testata. */
  image?: {
    src: string;
    priority?: boolean;
    position?: string;
  };
  /** Rende la section full-width (sfondo a tutta larghezza) e centra il contenuto con il wrapper shell. */
  fullBleed?: boolean;
};

/**
 * Testata delle pagine interne: stesso clima della hero della home (aloni
 * indaco e giallo, cornice inclinata, sfera e anello) ma più semplice, senza
 * targhette né firma. Se non c'è una foto, il riquadro diventa una trama astratta.
 */
export default function PageHero({ eyebrow, title, copy, image, fullBleed = false }: PageHeroProps) {
  const variantClass = image ? 'page-intro--with-art' : 'page-intro--pattern';

  const shapes = (
    <div aria-hidden="true" className="page-intro__shapes">
      <span className="page-intro__orb" />
      <span className="page-intro__ring" />
      <span className="page-intro__plus page-intro__plus--a" />
      <span className="page-intro__plus page-intro__plus--b" />
    </div>
  );

  const art = image ? (
    <>
      <span className="page-intro__art-sphere" />
      <span className="page-intro__art-ring" />
      <div className="page-intro__art">
        <Image
          alt=""
          className="page-intro__image"
          fill
          priority={image.priority}
          sizes="(min-width: 900px) 38vw, 100vw"
          src={image.src}
          style={image.position ? { objectPosition: image.position } : undefined}
        />
        <span className="page-intro__sheen" />
      </div>
    </>
  ) : (
    <div className="page-intro__art page-intro__art--pattern">
      <span className="page-intro__mesh" />
    </div>
  );

  const content = (
    <>
      <div className="page-intro__body">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display-title">{title}</h1>
        <p className="page-intro__copy">{copy}</p>
      </div>
      <div aria-hidden="true" className="page-intro__art-wrap">
        <span className="page-intro__frame" />
        {art}
      </div>
    </>
  );

  if (fullBleed) {
    return (
      <section className="page-intro w-full overflow-x-clip" data-reveal>
        {shapes}
        <div className={`shell ${variantClass}`}>{content}</div>
      </section>
    );
  }

  return (
    <section className={`shell page-intro ${variantClass}`} data-reveal>
      {shapes}
      {content}
    </section>
  );
}