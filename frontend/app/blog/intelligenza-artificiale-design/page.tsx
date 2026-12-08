import Link from 'next/link';
import ArticleBody from '@/components/marketing/ArticleBody';
import RichText from '@/components/marketing/RichText';
import ShareButtons from '@/components/marketing/ShareButtons';
import JsonLd from '@/components/seo/JsonLd';
import { personId, studioId } from '@/lib/ai';
import { articlePath, getArticle, plainTitle } from '@/lib/articles';
import { pageMetadata, siteUrl, socialImage } from '@/lib/seo';

// Titolo, sommario, data e testo arrivano dal registro degli articoli: la pagina
// mette solo l'impaginazione, così il contenuto si scrive in un posto solo.
const article = getArticle('intelligenza-artificiale-design');
const articleTitle = plainTitle(article);
const articleDescription = article.description;
const articleUrl = `${siteUrl}${articlePath(article)}`;
const articlePublishedAt = article.date;

/** Dati strutturati dell'articolo: autore, data e testata, per la citazione AI. */
const articleStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  '@id': `${articleUrl}#articolo`,
  headline: articleTitle,
  description: articleDescription,
  url: articleUrl,
  mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
  datePublished: articlePublishedAt,
  dateModified: articlePublishedAt,
  inLanguage: 'it',
  image: { '@type': 'ImageObject', url: `${siteUrl}${socialImage.url}` },
  author: { '@id': personId },
  publisher: { '@id': studioId },
  isPartOf: { '@type': 'Blog', '@id': `${siteUrl}/blog#blog`, name: 'Blog & News', url: `${siteUrl}/blog` },
  about: ['Intelligenza artificiale', 'Web design', 'Graphic design'],
};

export const metadata = pageMetadata({
  title: articleTitle,
  description: articleDescription,
  path: '/blog/intelligenza-artificiale-design',
  type: 'article',
});

export default function ArtificialIntelligenceDesignArticle() {
  return (
    <>
      <JsonLd data={articleStructuredData} />
      <section className="shell page-intro blog-article-intro" data-reveal>
        <Link className="text-link blog-article__back" href="/blog">
          Tutti gli articoli <span aria-hidden="true">↗</span>
        </Link>
        <span className="eyebrow">Design & tecnologia</span>
        <h1 className="display-title">
          <RichText text={article.title} />.
        </h1>
        <p className="page-intro__copy">{article.standfirst}</p>
        <div className="blog-article__meta">
          <time dateTime={articlePublishedAt}>{article.dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
        </div>
        <ShareButtons title={articleTitle} />
      </section>

      <article className="shell blog-article">
        <ArticleBody markdown={article.body} />

        <aside className="blog-article__cta" data-reveal>
          <span className="eyebrow">Hai un progetto in mente?</span>
          <h2>Parliamone, con o senza AI.</h2>
          <p>Raccontami la tua idea: troviamo insieme il modo più adatto per darle forma.</p>
          <Link className="button-link" href="/contatti">
            Parliamone <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      </article>
    </>
  );
}
