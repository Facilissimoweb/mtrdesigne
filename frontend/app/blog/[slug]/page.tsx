import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleBody from '@/components/marketing/ArticleBody';
import RichText from '@/components/marketing/RichText';
import ShareButtons from '@/components/marketing/ShareButtons';
import JsonLd from '@/components/seo/JsonLd';
import { personId, studioId } from '@/lib/ai';
import { articlePath, articles, plainTitle } from '@/lib/articles';
import { pageMetadata, siteUrl } from '@/lib/seo';

type PageProps = { params: { slug: string } };

/** Gli slug noti diventano pagine statiche a ogni build. */
export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

/** Uno slug che non sta nel registro risponde 404 invece di essere generato. */
export const dynamicParams = false;

export function generateMetadata({ params }: PageProps): Metadata {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) return {};

  return pageMetadata({
    title: plainTitle(article),
    description: article.description,
    path: articlePath(article),
    type: 'article',
    image: article.cover,
  });
}

export default function BlogArticlePage({ params }: PageProps) {
  const article = articles.find((item) => item.slug === params.slug);
  if (!article) notFound();

  const articleTitle = plainTitle(article);
  const articleUrl = `${siteUrl}${articlePath(article)}`;

  /** Dati strutturati dell'articolo: autore, data e testata, per la citazione AI. */
  const articleStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${articleUrl}#articolo`,
    headline: articleTitle,
    description: article.description,
    url: articleUrl,
    mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
    datePublished: article.date,
    dateModified: article.date,
    inLanguage: 'it',
    image: {
      '@type': 'ImageObject',
      url: `${siteUrl}${article.cover.url}`,
      caption: article.cover.alt,
    },
    author: { '@id': personId },
    publisher: { '@id': studioId },
    isPartOf: { '@type': 'Blog', '@id': `${siteUrl}/blog#blog`, name: 'Blog & News', url: `${siteUrl}/blog` },
    about: article.topics,
  };

  return (
    <>
      <JsonLd data={articleStructuredData} />
      <section className="shell page-intro blog-article-intro" data-reveal>
        <Link className="text-link blog-article__back" href="/blog">
          Tutti gli articoli <span aria-hidden="true">↗</span>
        </Link>
        <span className="eyebrow">{article.category}</span>
        <h1 className="display-title">
          <RichText text={article.title} />
        </h1>
        <p className="page-intro__copy">{article.standfirst}</p>
        <div className="blog-article__meta">
          <time dateTime={article.date}>{article.dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
        </div>
        <ShareButtons title={articleTitle} />
      </section>

      <article className="shell blog-article">
        <figure className="blog-article__cover" data-reveal>
          <Image
            alt={article.cover.alt}
            fill
            sizes="(min-width: 800px) 760px, 100vw"
            src={article.cover.url}
          />
        </figure>

        <ArticleBody markdown={article.body} />

        <aside className="blog-article__cta" data-reveal>
          <span className="eyebrow">Hai un progetto in mente?</span>
          <h2>Parliamone.</h2>
          <p>Raccontami la tua idea: troviamo insieme il modo più adatto per darle forma.</p>
          <Link className="button-link" href="/contatti">
            Parliamone <span aria-hidden="true">↗</span>
          </Link>
        </aside>
      </article>
    </>
  );
}
