import Link from 'next/link';
import { ReactNode } from 'react';

export type Service = {
  number: string;
  title: string;
  description: ReactNode;
  summary: string;
  tag: string;
  audience: string;
  focus: { title: string; text: ReactNode }[];
  outcome: ReactNode;
  price: string;
};

export const services: Service[] = [
  {
    number: '01',
    title: 'Consulenza strategica & UX/UI',
    description: <>Mettiamo ordine nelle idee, definiamo le priorità e progettiamo percorsi digitali che siano <strong>intuitivi per le persone</strong> e utili per la tua attività.</>,
    summary: 'Messa a fuoco, architettura delle pagine e prototipo verificato.',
    tag: 'Direzione e progettazione',
    audience: 'Per chi parte da un’idea o da un sito che non racconta più il proprio valore.',
    focus: [
      {
        title: 'Messa a fuoco',
        text: 'Obiettivi, persone e priorità: capiamo cosa deve ottenere il sito prima ancora di disegnarlo.',
      },
      {
        title: 'Architettura e percorsi',
        text: 'Mappa delle pagine, dei contenuti e dei passaggi che accompagnano chi arriva fino al contatto.',
      },
      {
        title: 'Prototipo e verifica',
        text: 'Wireframe navigabile, controllato su mobile e sui contrasti, prima di scrivere una riga di codice.',
      },
    ],
    outcome: 'Direzione chiara, mappa del sito e prototipo.',
    price: 'da 150 €',
  },
  {
    number: '02',
    title: 'Landing page',
    description: <>Una pagina singola, <strong>chiara e orientata all’azione</strong>, per presentare un servizio o un’offerta e portare al contatto.</>,
    summary: 'Una pagina con un solo obiettivo e modulo di contatto.',
    tag: 'Pagina singola',
    audience: 'Per chi vende un servizio preciso e vuole una pagina dove chi arriva chiede subito un preventivo.',
    focus: [
      {
        title: 'Un solo obiettivo',
        text: 'Messaggio, prova e invito all’azione in una pagina sola, senza dispersioni.',
      },
      {
        title: 'Testi e struttura',
        text: 'Contenuti scritti dopo il brief, pensati per Google e per le persone.',
      },
      {
        title: 'Modulo di contatto',
        text: 'Richieste tracciate, pronte da gestire.',
      },
    ],
    outcome: 'Landing page online, pronta a raccogliere richieste.',
    price: 'da 500 €',
  },
  {
    number: '03',
    title: 'Siti web & web app su misura',
    description: <>Realizzo siti e applicazioni web <strong>responsive, veloci e accessibili</strong>. Ogni dettaglio, dai contenuti alla navigazione, lavora per raccontarti meglio.</>,
    summary: 'Design su misura, responsive, veloce e accessibile.',
    tag: 'Progetto personalizzato',
    audience: 'Per chi vuole un sito costruito sulla propria identità, non su un template.',
    focus: [
      {
        title: 'Design su misura',
        text: 'Layout, tipografia e componenti costruiti sull’identità del progetto, non su uno schema preconfezionato.',
      },
      {
        title: 'Velocità e accessibilità',
        text: 'Pagine reattive, tempi di caricamento curati, navigazione da tastiera e lettura facilitata.',
      },
      {
        title: 'Contenuti e dettagli',
        text: 'Testi, immagini, micro-interazioni e basi di SEO, perché il sito si faccia trovare e capire.',
      },
    ],
    outcome: 'Sito online e una formazione breve per gestirlo.',
    price: 'da 1.500 €',
  },
  {
    number: '04',
    title: 'Formula “Sito Gestito”',
    description: <>Una formula in abbonamento: il sito viene <strong>progettato e costruito su misura</strong>, poi hosting, dominio, aggiornamenti, backup, modifiche periodiche e monitoraggio restano a me, con un referente unico.</>,
    summary: 'Progetto su misura più gestione mensile: hosting, aggiornamenti, backup e modifiche.',
    tag: 'WaaS · Senza pensieri tecnici',
    audience: 'Per chi preferisce dedicarsi al proprio lavoro e lasciare a me la parte tecnica.',
    focus: [
      {
        title: 'La parte tecnica resta a me',
        text: 'Hosting, dominio, aggiornamenti e backup seguiti direttamente, senza pannelli da imparare.',
      },
      {
        title: 'Modifiche periodiche',
        text: 'Testi, foto e progetti aggiornati dentro un monte ore concordato insieme.',
      },
      {
        title: 'Monitoraggio e assistenza',
        text: 'Controlli su prestazioni e link, con un referente unico e un canale diretto.',
      },
    ],
    outcome: 'Sito sempre in ordine, con attività e ore definite insieme.',
    price: 'da 1.500 € + 59 €/mese',
  },
  {
    number: '05',
    title: 'Identità visiva & grafica',
    description: <>Costruiamo un <strong>linguaggio visivo coerente e riconoscibile</strong>: identità, materiali digitali e strumenti per comunicare con continuità.</>,
    summary: 'Logo, palette, tipografia e materiali digitali.',
    tag: 'Identità e comunicazione',
    audience: 'Per chi vuole essere riconoscibile su ogni supporto, dal biglietto al sito.',
    focus: [
      {
        title: 'Segni e sistema',
        text: 'Logo, palette, tipografia e regole d’uso che tengono insieme tutti i materiali.',
      },
      {
        title: 'Materiali',
        text: 'Biglietti, presentazioni, template per i social e firma email, pronti all’uso.',
      },
      {
        title: 'Applicazione digitale',
        text: 'L’identità portata su sito e interfacce, senza incoerenze tra un supporto e l’altro.',
      },
    ],
    outcome: 'Un piccolo manuale d’uso e i file pronti.',
    price: 'da 600 €',
  },
  {
    number: '06',
    title: 'Gestione di siti e account CMS esistenti',
    description: <>Mi prendo cura di siti e shop già online su <strong>WordPress, Shopify, Wix, Squarespace e altri CMS</strong>: aggiornamenti, backup, sicurezza e piccole modifiche, così tu pensi solo ai contenuti.</>,
    summary: 'WordPress, Shopify, Wix, Squarespace e altri CMS.',
    tag: 'Manutenzione & gestione',
    audience: 'Per chi ha già un sito o uno shop e vuole qualcuno che lo tenga in ordine e aggiornato.',
    focus: [
      {
        title: 'Aggiornamenti e sicurezza',
        text: 'Core, temi, plugin e dipendenze aggiornati, con backup prima di ogni intervento.',
      },
      {
        title: 'Contenuti e modifiche',
        text: 'Testi, foto, prodotti e pagine aggiornati dentro un monte ore concordato.',
      },
      {
        title: 'Monitoraggio',
        text: 'Controlli su link, prestazioni e uptime, con un referente unico per ogni richiesta.',
      },
    ],
    outcome: 'Sito o shop sempre in ordine, senza pensieri tecnici.',
    price: 'da 79 €/mese',
  },
];

export default function ServiceList() {
  return (
    <div className="service-list">
      {services.map((service) => (
        <details className="service-card" data-reveal key={service.number}>
          <summary className="service-card__head">
            <span aria-hidden="true" className="service-card__number">{service.number}</span>
            <span className="service-card__intro">
              <h2>{service.title}</h2>
              <span className="service-card__summary">{service.description}</span>
              <span className="service-card__meta">
                <span className="service-card__tag">{service.tag}</span>
                <span className="service-card__audience">{service.audience}</span>
              </span>
            </span>
            <span className="service-card__toggle">
              <span className="service-card__toggle-text">Cosa comprende</span>
              <span aria-hidden="true" className="service-card__icon" />
            </span>
          </summary>

          <div className="service-card__panel">
            <ul className="service-focus">
              {service.focus.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
            <div className="service-card__footer">
              <p className="service-card__price">
                <strong>{service.price}</strong>
              </p>
              <p className="service-card__outcome">
                <span>In uscita</span>
                {service.outcome}
              </p>
              <Link className="text-link service-card__cta" href="/contatti">
                Parliamone di questo <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
