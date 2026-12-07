'use client';

import Link from 'next/link';
import { ReactNode, useId, useState } from 'react';

type Service = {
  number: string;
  title: string;
  description: ReactNode;
  tag: string;
  audience: string;
  focus: { title: string; text: ReactNode }[];
  outcome: ReactNode;
};

const services: Service[] = [
  {
    number: '01',
    title: 'Consulenza strategica & UX/UI',
    description: <>Mettiamo ordine nelle idee, definiamo le priorità e progettiamo percorsi digitali che siano <strong>intuitivi per le persone</strong> e utili per la tua attività.</>,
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
  },
  {
    number: '02',
    title: 'Siti web & web app su misura',
    description: <>Realizzo siti e applicazioni web <strong>responsive, veloci e accessibili</strong>. Ogni dettaglio, dai contenuti alla navigazione, lavora per raccontarti meglio.</>,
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
  },
  {
    number: '03',
    title: 'Formula “Sito Gestito”',
    description: <>Una formula in abbonamento (WaaS) per avere il tuo sito online <strong>senza preoccuparti degli aspetti tecnici ricorrenti</strong>. La soluzione e le attività incluse si definiscono insieme.</>,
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
  },
  {
    number: '04',
    title: 'Identità visiva & grafica',
    description: <>Costruiamo un <strong>linguaggio visivo coerente e riconoscibile</strong>: identità, materiali digitali e strumenti per comunicare con continuità.</>,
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
  },
];

export default function ServiceList() {
  const [openService, setOpenService] = useState<string | null>(null);
  const baseId = useId();

  return (
    <div className="service-list">
      {services.map((service) => {
        const isOpen = openService === service.number;
        const panelId = `${baseId}-panel-${service.number}`;
        const triggerId = `${baseId}-trigger-${service.number}`;

        return (
          <article
            className={`service-card${isOpen ? ' is-open' : ''}`}
            data-reveal
            key={service.number}
          >
            <div className="service-card__head">
              <span aria-hidden="true" className="service-card__number">{service.number}</span>
              <div className="service-card__intro">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <div className="service-card__meta">
                  <span className="service-card__tag">{service.tag}</span>
                  <span className="service-card__audience">{service.audience}</span>
                </div>
              </div>
              <button
                aria-controls={panelId}
                aria-expanded={isOpen}
                aria-label={`${isOpen ? 'Chiudi' : 'Cosa comprende'}: ${service.title}`}
                className="service-card__toggle"
                id={triggerId}
                onClick={() => setOpenService(isOpen ? null : service.number)}
                type="button"
              >
                <span className="service-card__toggle-text">{isOpen ? 'Chiudi' : 'Cosa comprende'}</span>
                <span aria-hidden="true" className="service-card__icon" />
              </button>
            </div>

            <div
              aria-labelledby={triggerId}
              className="service-card__panel"
              hidden={!isOpen}
              id={panelId}
              role="region"
            >
              <ul className="service-focus">
                {service.focus.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
              <div className="service-card__footer">
                <p className="service-card__outcome">
                  <span>In uscita</span>
                  {service.outcome}
                </p>
                <Link className="text-link service-card__cta" href="/contatti">
                  Parliamone di questo <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
