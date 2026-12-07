'use client';

import { useState } from 'react';
import PagePreview from './PagePreview';

type ShowcaseProject = {
  id: string;
  step: string;
  label: string;
  name: string;
  kicker: string;
  summary: string;
  page: string;
  ctaLabel: string;
  highlights: string[];
};

const showcaseProjects: ShowcaseProject[] = [
  {
    id: 'identita',
    step: '01',
    label: 'Identità',
    name: 'Terra Forma · Identità visiva',
    kicker: 'Brand system',
    summary:
      'Il punto di partenza: dal segno geometrico al sistema visivo completo, con palette materica, tipografia e applicazioni.',
    page: '/terra-forma-identita.html',
    ctaLabel: 'Apri il canvas di identità',
    highlights: [
      'Costruzione geometrica del marchio e varianti del logotipo',
      'Palette cromatica materica e sistema tipografico',
      'Applicazioni digitali, line art e packaging',
    ],
  },
  {
    id: 'shop',
    step: '02',
    label: 'Shop',
    name: 'Terra Forma · Shop online',
    kicker: 'E-commerce',
    summary:
      'L’identità diventa esperienza d’acquisto: catalogo filtrabile, schede prodotto curate, carrello e checkout dimostrativo.',
    page: '/terra-forma-shop.html',
    ctaLabel: 'Apri lo shop',
    highlights: [
      'Ricerca rapida e filtri per categoria e smalto',
      'Aggiunta rapida al carrello e lista dei preferiti',
      'Schede prodotto con varianti e dettagli della ceramica',
    ],
  },
  {
    id: 'landing',
    step: '03',
    label: 'Landing',
    name: 'Terra Forma · Landing page',
    kicker: 'Narrazione',
    summary:
      'La storia del brand in una sola pagina: collezione interattiva, filosofia dei materiali e cura del packaging.',
    page: '/terra-forma-ceramica.html',
    ctaLabel: 'Apri la landing page',
    highlights: [
      'Collezione interattiva di ceramiche artigianali',
      'Filosofia del brand e materiali raccontati per immagini',
      'Dettagli di prodotto e sezione dedicata al packaging',
    ],
  },
];

export default function ProjectShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = showcaseProjects[activeIndex];

  return (
    <div className="showcase">
      <div
        aria-label="Scegli la tappa del progetto Terra Forma"
        className="showcase__steps"
        role="group"
      >
        {showcaseProjects.map((project, index) => (
          <button
            aria-pressed={index === activeIndex}
            className="showcase__step"
            key={project.id}
            onClick={() => setActiveIndex(index)}
            type="button"
          >
            <span className="showcase__step-number">{project.step}</span>
            <span className="showcase__step-copy">
              <span className="showcase__step-label">{project.label}</span>
              <span className="showcase__step-name">{project.name}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="showcase__stage">
        <a
          aria-label={`Apri ${active.name} a dimensione piena`}
          className="showcase__device"
          href={active.page}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span aria-hidden="true" className="showcase__device-bar" />
          <span className="showcase__device-screen">
            <PagePreview
              key={active.id}
              src={active.page}
              title={`Anteprima ${active.name}`}
              virtualHeight={3000}
            />
          </span>
        </a>
        <p className="showcase__stage-note">
          <span aria-hidden="true">↗</span> Pagina reale, vista d’insieme: toccala per aprirla a
          dimensione piena.
        </p>
      </div>

      <div className="showcase__details">
        <span className="showcase__detail-eyebrow">
          {active.step} · {active.kicker} · Concept
        </span>
        <h3>{active.name}</h3>
        <p className="showcase__summary">{active.summary}</p>
        <ul className="showcase__highlights">
          {active.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
        <a
          className="button-link"
          href={active.page}
          rel="noopener noreferrer"
          target="_blank"
        >
          {active.ctaLabel} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
