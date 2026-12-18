import Link from 'next/link';
import PageHero from '@/components/marketing/PageHero';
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
      <PageHero
        copy={<>Uno spazio per parlare di design, esperienze digitali e progetti pensati intorno alle persone.</>}
        eyebrow="Blog & News"
        image={{ src: '/images/articles/intelligenza-artificiale-design.jpg', priority: true }}
        title={<>Idee, appunti e <em>novità.</em></>}
      />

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
