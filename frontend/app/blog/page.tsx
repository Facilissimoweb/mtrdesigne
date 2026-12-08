import Link from 'next/link';
import { articlePath, articles, plainTitle } from '@/lib/articles';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Blog & News',
  description:
    'Articoli e appunti su design, web e intelligenza artificiale, con uno sguardo umano al progetto digitale.',
  path: '/blog',
});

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
        {/* Ogni scheda viene dal registro: un articolo si scrive in un posto solo. */}
        {articles.map((article) => (
          <article className="blog-card" data-reveal key={article.slug}>
            <div className="blog-card__meta">
              <span className="eyebrow">{article.category}</span>
              <time dateTime={article.date}>{article.dateLabel}</time>
              <span>{article.readingTime}</span>
            </div>
            <div className="blog-card__content">
              <h2>{plainTitle(article)}</h2>
              <p>{article.standfirst}</p>
              <Link className="text-link" href={articlePath(article)}>
                Leggi l’articolo <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
