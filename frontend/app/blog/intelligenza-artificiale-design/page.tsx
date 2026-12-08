import Link from 'next/link';
import ShareButtons from '@/components/marketing/ShareButtons';
import JsonLd from '@/components/seo/JsonLd';
import { personId, studioId } from '@/lib/ai';
import { articlePath, getArticle } from '@/lib/articles';
import { pageMetadata, siteUrl, socialImage } from '@/lib/seo';

// Titolo, descrizione e data arrivano dal registro degli articoli, così
// pagina, sitemap, /llms.txt e /llms-full.txt restano allineati.
const article = getArticle('intelligenza-artificiale-design');
const articleTitle = article.title;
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
          Intelligenza artificiale e design: <em>una collaborazione</em>, non una sostituzione.
        </h1>
        <p className="page-intro__copy">
          L’intelligenza artificiale può aiutarci a esplorare e accelerare. Ma un progetto efficace nasce ancora
          dall’ascolto, dalle domande giuste e da scelte consapevoli.
        </p>
        <div className="blog-article__meta">
          <time dateTime={articlePublishedAt}>{article.dateLabel}</time>
          <span aria-hidden="true">·</span>
          <span>{article.readingTime}</span>
        </div>
        <ShareButtons title={articleTitle} />
      </section>

      <article className="shell blog-article">
        <div className="blog-article__body" data-reveal>
          <p className="blog-article__lead">
            L’intelligenza artificiale è entrata anche nel mondo della creatività. Per chi si occupa di web e
            graphic design può diventare una compagna di lavoro preziosa, a patto di ricordare una cosa:
            accelerare un passaggio non significa delegare il senso del progetto.
          </p>

          <h2>Un aiuto per esplorare, non una scorciatoia per decidere</h2>
          <p>
            All’inizio di un progetto ci sono idee, obiettivi e spesso tante informazioni da mettere in ordine.
            In questa fase l’AI può aiutare a raccogliere spunti, confrontare possibilità, sintetizzare appunti
            o immaginare diverse direzioni da cui partire.
          </p>
          <p>
            È un supporto utile per aprire il campo e fare domande migliori. Non conosce però le persone coinvolte,
            la storia di un’attività o le sfumature che emergono parlando con chi la porta avanti. Le proposte
            generate vanno quindi lette, verificate e adattate: non sono un progetto finito.
          </p>

          <h2>Dove entra il lavoro di una designer</h2>
          <p>
            Il mio lavoro non consiste semplicemente nel produrre una grafica o mettere online una pagina. Significa
            capire cosa serve davvero, per chi stiamo progettando e quale esperienza vogliamo rendere possibile.
            Da lì prendo decisioni e do una forma coerente alle idee.
          </p>
          <ul>
            <li><strong>Ascoltare:</strong> comprendere obiettivi, contesto e persone a cui il progetto si rivolge.</li>
            <li><strong>Dare una direzione:</strong> scegliere cosa è utile comunicare e quale tono visivo e verbale usare.</li>
            <li><strong>Progettare con cura:</strong> costruire un’esperienza chiara, accessibile e riconoscibile.</li>
            <li><strong>Verificare:</strong> controllare che le soluzioni funzionino e siano adatte a chi le userà.</li>
          </ul>
          <p>
            L’AI può contribuire in alcuni passaggi, ma la responsabilità delle scelte e del risultato resta umana.
            È questa attenzione a trasformare un insieme di possibilità in un progetto che abbia davvero senso.
          </p>

          <h2>Una sinergia fatta di strumenti e sensibilità</h2>
          <p>
            Immagino la collaborazione con l’intelligenza artificiale come un dialogo: la uso per esplorare, poi
            seleziono, correggo e porto le idee dentro una strategia precisa. L’esperienza, il gusto e il confronto
            con il cliente aiutano a capire cosa tenere e cosa lasciare andare.
          </p>
          <p>
            Anche quando uno strumento propone una soluzione convincente, serve uno sguardo critico. Le informazioni
            possono essere imprecise, il risultato generico o poco adatto all’identità di un’attività. Per questo
            ogni scelta va valutata rispetto alle persone, agli obiettivi e alla realtà del progetto.
          </p>

          <h2>La tecnologia migliore è quella che lascia spazio alle persone</h2>
          <p>
            Integrare l’AI nel mio lavoro non significa rendere il design meno umano. Significa, al contrario,
            usare gli strumenti con intenzione: liberare tempo dove possono essere d’aiuto e dedicarne di più
            all’ascolto, alla relazione e alla qualità delle decisioni.
          </p>
          <p>
            La tecnologia può suggerire molte strade. Scegliere quella giusta, darle una forma e accompagnarla
            fino a un’esperienza concreta resta un lavoro di collaborazione tra persone.
          </p>
        </div>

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
