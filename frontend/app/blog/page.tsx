import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog & News',
};

export default function BlogPage() {
  return (
    <>
      <section className="shell page-intro" data-reveal>
        <span className="eyebrow">Blog & News</span>
        <h1 className="display-title">Idee, appunti e <em>novità.</em></h1>
        <p className="page-intro__copy">
          Uno spazio per parlare di design, esperienze digitali e progetti pensati intorno alle persone.
        </p>
      </section>

      <section aria-label="Articoli" className="shell blog-list">
        <article className="blog-card" data-reveal>
          <div className="blog-card__meta">
            <span className="eyebrow">Design & tecnologia</span>
            <time dateTime="2026-12-06">6 dicembre 2026</time>
            <span>5 minuti di lettura</span>
          </div>
          <div className="blog-card__content">
            <h2>Intelligenza artificiale e design: una collaborazione, non una sostituzione</h2>
            <p>
              L’AI può aprire nuove possibilità e velocizzare alcune fasi. La direzione, l’ascolto e le scelte
              che rendono un progetto davvero umano restano responsabilità di chi lo progetta.
            </p>
            <Link className="text-link" href="/blog/intelligenza-artificiale-design">
              Leggi l’articolo <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </section>
    </>
  );
}
