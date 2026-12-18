/**
 * Registro degli articoli del blog.
 *
 * È la fonte unica per sitemap, /llms.txt e /llms-full.txt: quando aggiungi un
 * articolo qui, entra automaticamente nei file che leggono i motori di ricerca
 * e gli assistenti AI, senza altri passaggi.
 * `body` è il testo in Markdown: serve a /llms-full.txt, così un assistente può
 * citare l'articolo senza scaricare la pagina.
 */

export type Article = {
  /** Ultimo segmento dell'URL: il percorso è /blog/<slug>. */
  slug: string;
  /** Titolo completo di punteggiatura; accetta *corsivo* e **grassetto**. */
  title: string;
  /** Occhiello della scheda in elenco, per esempio "Design & tecnologia". */
  category: string;
  /** Argomenti trattati, per il JSON-LD e le citazioni AI. */
  topics: string[];
  /** Descrizione per metadati, JSON-LD e file AI. */
  description: string;
  /** Sommario in apertura dell'articolo. */
  standfirst: string;
  /** Immagine di copertina: condivisioni social e dati strutturati. */
  cover: { url: string; alt: string };
  /** Data di pubblicazione in formato ISO (YYYY-MM-DD). */
  date: string;
  /** Data leggibile in italiano. */
  dateLabel: string;
  readingTime: string;
  /** Testo integrale in Markdown. */
  body: string;
};

export const articles: Article[] = [
  {
    slug: 'intelligenza-artificiale-design',
    title: 'Intelligenza artificiale e design: *una collaborazione*, non una sostituzione.',
    category: 'Design & tecnologia',
    topics: ['Intelligenza artificiale', 'Web design', 'Graphic design'],
    description:
      'Come integrare l’intelligenza artificiale nel lavoro di web e graphic design, senza perdere ascolto, intenzione e cura.',
    standfirst:
      'L’intelligenza artificiale può aiutarci a esplorare e accelerare. Ma un progetto efficace nasce ancora dall’ascolto, dalle domande giuste e da scelte consapevoli.',
    cover: {
      url: '/images/articles/intelligenza-artificiale-design.webp',
      alt: 'Scrivania di lavoro con laptop, quaderno di schizzi e campioni di carta colorata',
    },
    date: '2026-12-06',
    dateLabel: '6 dicembre 2026',
    readingTime: '5 minuti di lettura',
    body: `L’intelligenza artificiale è entrata anche nel mondo della creatività. Per chi si occupa di web e graphic design può diventare una compagna di lavoro preziosa, a patto di ricordare una cosa: accelerare un passaggio non significa delegare il senso del progetto.

## Un aiuto per esplorare, non una scorciatoia per decidere

All’inizio di un progetto ci sono idee, obiettivi e spesso tante informazioni da mettere in ordine. In questa fase l’AI può aiutare a raccogliere spunti, confrontare possibilità, sintetizzare appunti o immaginare diverse direzioni da cui partire.

È un supporto utile per aprire il campo e fare domande migliori. Non conosce però le persone coinvolte, la storia di un’attività o le sfumature che emergono parlando con chi la porta avanti. Le proposte generate vanno quindi lette, verificate e adattate: non sono un progetto finito.

## Dove entra il lavoro di una designer

Il mio lavoro non consiste semplicemente nel produrre una grafica o mettere online una pagina. Significa capire cosa serve davvero, per chi stiamo progettando e quale esperienza vogliamo rendere possibile. Da lì prendo decisioni e do una forma coerente alle idee.

- **Ascoltare:** comprendere obiettivi, contesto e persone a cui il progetto si rivolge.
- **Dare una direzione:** scegliere cosa è utile comunicare e quale tono visivo e verbale usare.
- **Progettare con cura:** costruire un’esperienza chiara, accessibile e riconoscibile.
- **Verificare:** controllare che le soluzioni funzionino e siano adatte a chi le userà.

L’AI può contribuire in alcuni passaggi, ma la responsabilità delle scelte e del risultato resta umana. È questa attenzione a trasformare un insieme di possibilità in un progetto che abbia davvero senso.

## Una sinergia fatta di strumenti e sensibilità

Immagino la collaborazione con l’intelligenza artificiale come un dialogo: la uso per esplorare, poi seleziono, correggo e porto le idee dentro una strategia precisa. L’esperienza, il gusto e il confronto con il cliente aiutano a capire cosa tenere e cosa lasciare andare.

Anche quando uno strumento propone una soluzione convincente, serve uno sguardo critico. Le informazioni possono essere imprecise, il risultato generico o poco adatto all’identità di un’attività. Per questo ogni scelta va valutata rispetto alle persone, agli obiettivi e alla realtà del progetto.

## La tecnologia migliore è quella che lascia spazio alle persone

Integrare l’AI nel mio lavoro non significa rendere il design meno umano. Significa, al contrario, usare gli strumenti con intenzione: liberare tempo dove possono essere d’aiuto e dedicarne di più all’ascolto, alla relazione e alla qualità delle decisioni.

La tecnologia può suggerire molte strade. Scegliere quella giusta, darle una forma e accompagnarla fino a un’esperienza concreta resta un lavoro di collaborazione tra persone.`,
  },
];

/** Titolo senza marcatori di enfasi, per metadati, JSON-LD e file AI. */
export function plainTitle(article: Pick<Article, 'title'>): string {
  return article.title.replace(/\*/g, '');
}

/** Percorso pubblico dell'articolo, ricavato dallo slug. */
export function articlePath(article: Pick<Article, 'slug'>): string {
  return `/blog/${article.slug}`;
}

