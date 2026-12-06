import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog & News',
};

export default function BlogPage() {
  return (
    <>
      <section className="shell page-intro">
        <span className="eyebrow">Blog & News</span>
        <h1 className="display-title">Idee, appunti e <em>novità.</em></h1>
        <p className="page-intro__copy">
          Uno spazio per parlare di design, esperienze digitali e progetti pensati intorno alle persone.
        </p>
      </section>
      <section className="shell blog-empty-state">
        <span className="eyebrow">Primi contenuti in preparazione</span>
        <h2>Ci vediamo qui, presto.</h2>
        <p>
          Sto lavorando ai primi articoli. Nel frattempo, se hai una domanda o un’idea da condividere, scrivimi.
        </p>
        <Link className="text-link" href="/contatti">
          Vai ai contatti <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  );
}
